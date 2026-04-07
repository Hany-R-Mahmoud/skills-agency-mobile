import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { GameState, AgentState, PlayerState, ActiveOperation, CompletedOp } from "./types";
import { buildInitialState } from "./initialState";
import { OPERATIONS } from "../data/operations";
import { GAME_EVENTS } from "../data/events";
import { HQ_UPGRADES } from "../data/upgrades";
import { resolveOperation } from "./engine";
import { computeRank, RANK_TITLES, xpToNextLevel, rankThresholds } from "./types";

export interface GameStore extends GameState {
  initializeGame: () => void;
  resetGame: () => void;

  startOperation: (operationId: string, squadIds: string[]) => void;
  makeDecision: (nodeId: string, choiceId: string) => void;
  advancePhase: () => void;
  resolveActiveOperation: () => CompletedOp | null;

  dismissEvent: (eventId: string, choiceId: string) => void;
  checkAndQueueEvents: () => void;

  purchaseUpgrade: (upgradeId: string) => boolean;

  setPlayerName: (name: string) => void;
  completeOnboarding: () => void;
}

const INITIAL_STATE = buildInitialState();

export const useGameStore = create<GameStore>()(
  persist(
    (set, get) => ({
      ...INITIAL_STATE,

      initializeGame: () => {
        const state = get();
        if (!state.initialized) {
          set(buildInitialState());
        }
      },

      resetGame: () => {
        set(buildInitialState());
      },

      startOperation: (operationId: string, squadIds: string[]) => {
        const op = OPERATIONS.find((o) => o.id === operationId);
        if (!op) return;

        const state = get();
        if (state.activeOperation) return;
        if (state.player.credits < op.creditCost) return;

        const activeOperation: ActiveOperation = {
          operationId,
          squadIds,
          currentPhase: 0,
          decisions: [],
          startTime: Date.now(),
          status: "active",
        };

        set((s) => ({
          activeOperation,
          player: {
            ...s.player,
            credits: s.player.credits - op.creditCost,
          },
        }));
      },

      makeDecision: (nodeId: string, choiceId: string) => {
        set((s) => {
          if (!s.activeOperation) return {};
          const existing = s.activeOperation.decisions.findIndex((d) => d.nodeId === nodeId);
          let decisions = [...s.activeOperation.decisions];
          if (existing >= 0) {
            decisions[existing] = { nodeId, choiceId };
          } else {
            decisions = [...decisions, { nodeId, choiceId }];
          }
          return {
            activeOperation: {
              ...s.activeOperation,
              decisions,
            },
          };
        });
      },

      advancePhase: () => {
        set((s) => {
          if (!s.activeOperation) return {};
          const op = OPERATIONS.find((o) => o.id === s.activeOperation!.operationId);
          if (!op) return {};
          const nextPhase = s.activeOperation.currentPhase + 1;
          const isLastPhase = nextPhase >= op.decisions.length;
          return {
            activeOperation: {
              ...s.activeOperation,
              currentPhase: nextPhase,
              status: isLastPhase ? "resolving" : "active",
            },
          };
        });
      },

      resolveActiveOperation: () => {
        const state = get();
        if (!state.activeOperation) return null;

        const op = OPERATIONS.find((o) => o.id === state.activeOperation!.operationId);
        if (!op) return null;

        const activeSynergyBonus = state.player.purchasedUpgrades.reduce((acc, upId) => {
          const upg = HQ_UPGRADES.find((u) => u.id === upId);
          return acc + (upg?.effect.synergyBonusFlat ?? 0);
        }, 0);

        const trustGainBonus = state.player.purchasedUpgrades.reduce((acc, upId) => {
          const upg = HQ_UPGRADES.find((u) => u.id === upId);
          return acc + (upg?.effect.trustGainBonus ?? 0);
        }, 0);

        const xpMultiplier = state.player.purchasedUpgrades.reduce((acc, upId) => {
          const upg = HQ_UPGRADES.find((u) => u.id === upId);
          return acc * (upg?.effect.xpMultiplier ?? 1);
        }, 1);

        const bonusCreditsPerOp = state.player.purchasedUpgrades.reduce((acc, upId) => {
          const upg = HQ_UPGRADES.find((u) => u.id === upId);
          return acc + (upg?.effect.bonusCreditsPerOp ?? 0);
        }, 0);

        const moraleBonus = state.player.purchasedUpgrades.reduce((acc, upId) => {
          const upg = HQ_UPGRADES.find((u) => u.id === upId);
          return acc + (upg?.effect.moraleBonus ?? 0);
        }, 0);

        const result = resolveOperation({
          operation: op,
          squadIds: state.activeOperation.squadIds,
          decisions: state.activeOperation.decisions,
          agentStates: state.agents,
          departmentStates: state.departments,
          activeSynergyBonus,
        });

        const { outcome } = result;
        const rawXp = Math.round(outcome.xpReward * xpMultiplier);
        const rawCredits = outcome.creditReward + bonusCreditsPerOp;

        const completedOp: CompletedOp = {
          operationId: op.id,
          outcomeId: outcome.id,
          squadIds: state.activeOperation.squadIds,
          timestamp: Date.now(),
          creditsEarned: rawCredits,
          xpEarned: rawXp,
        };

        set((s) => {
          const newAgents = { ...s.agents };

          for (const agentId of s.activeOperation!.squadIds) {
            const agentState = { ...newAgents[agentId] };
            const trustDelta = outcome.trustDeltas[agentId] ?? 0;
            const adjustedTrust = Math.round(trustDelta * (1 + trustGainBonus));

            agentState.xp += Math.round(rawXp / s.activeOperation!.squadIds.length);
            agentState.trustScore = Math.min(100, Math.max(0, agentState.trustScore + adjustedTrust));
            agentState.opCount += 1;

            while (agentState.xp >= agentState.xpToNext) {
              agentState.xp -= agentState.xpToNext;
              agentState.level += 1;
              agentState.xpToNext = xpToNextLevel(agentState.level);
            }

            newAgents[agentId] = agentState;
          }

          const newDepts = { ...s.departments };
          for (const [deptSlug, delta] of Object.entries(outcome.departmentLoadDeltas)) {
            if (newDepts[deptSlug]) {
              newDepts[deptSlug] = {
                ...newDepts[deptSlug],
                load: Math.max(0, Math.min(100, newDepts[deptSlug].load + delta)),
                morale: Math.min(100, newDepts[deptSlug].morale + moraleBonus),
                opsCompleted: newDepts[deptSlug].opsCompleted + 1,
              };
            }
          }

          const newPlayer = { ...s.player };
          newPlayer.credits += rawCredits;
          newPlayer.totalOpsCompleted += 1;

          const opHistory = [...newPlayer.opHistory, completedOp];
          newPlayer.opHistory = opHistory.slice(-50);

          const totalXp = opHistory.reduce((acc, o) => acc + o.xpEarned, 0);
          const newRank = computeRank(totalXp);
          newPlayer.rank = newRank;
          newPlayer.rankTitle = RANK_TITLES[newRank] ?? RANK_TITLES[0];

          if (outcome.storyFlagSet) {
            newPlayer.storyFlags = { ...newPlayer.storyFlags, [outcome.storyFlagSet]: true };
          }

          const newAvailableOps = OPERATIONS.filter((op) => {
            if (s.availableOperationIds.includes(op.id)) return true;
            if (!op.unlockRequirement) return true;
            const { minRank, storyFlag } = op.unlockRequirement;
            if (minRank && newPlayer.rank < minRank) return false;
            if (storyFlag && !newPlayer.storyFlags[storyFlag]) return false;
            return true;
          }).map((op) => op.id);

          return {
            agents: newAgents,
            departments: newDepts,
            player: newPlayer,
            activeOperation: null,
            availableOperationIds: newAvailableOps,
          };
        });

        get().checkAndQueueEvents();

        return completedOp;
      },

      dismissEvent: (eventId: string, choiceId: string) => {
        const event = GAME_EVENTS.find((e) => e.id === eventId);
        if (!event) return;

        const choice = event.choices.find((c) => c.id === choiceId);
        if (!choice) return;

        set((s) => {
          const newAgents = { ...s.agents };
          if (choice.trustDeltas) {
            for (const [agentId, delta] of Object.entries(choice.trustDeltas)) {
              if (newAgents[agentId]) {
                newAgents[agentId] = {
                  ...newAgents[agentId],
                  trustScore: Math.min(100, Math.max(0, newAgents[agentId].trustScore + delta)),
                };
              }
            }
          }

          const newPlayer = { ...s.player };
          if (choice.creditDelta) {
            newPlayer.credits = Math.max(0, newPlayer.credits + choice.creditDelta);
          }
          if (choice.storyFlagSet) {
            newPlayer.storyFlags = { ...newPlayer.storyFlags, [choice.storyFlagSet]: true };
          }

          return {
            agents: newAgents,
            player: newPlayer,
            pendingEvent: null,
          };
        });
      },

      checkAndQueueEvents: () => {
        const state = get();
        if (state.pendingEvent) return;

        for (const event of GAME_EVENTS) {
          if (state.player.storyFlags[`evt_seen_${event.id}`]) continue;

          const { trigger } = event;
          let satisfied = true;

          if (trigger.storyFlag && !state.player.storyFlags[trigger.storyFlag]) satisfied = false;
          if (trigger.minOpsCompleted && state.player.totalOpsCompleted < trigger.minOpsCompleted) satisfied = false;
          if (trigger.minRank && state.player.rank < trigger.minRank) satisfied = false;
          if (trigger.agentTrustMin) {
            const agentState = state.agents[trigger.agentTrustMin.agentId];
            if (!agentState || agentState.trustScore < trigger.agentTrustMin.minTrust) satisfied = false;
          }
          if (trigger.departmentMoraleMin) {
            const deptState = state.departments[trigger.departmentMoraleMin.dept];
            if (!deptState || deptState.morale < trigger.departmentMoraleMin.minMorale) satisfied = false;
          }

          if (satisfied) {
            set((s) => ({
              pendingEvent: event.id,
              player: {
                ...s.player,
                storyFlags: { ...s.player.storyFlags, [`evt_seen_${event.id}`]: true },
              },
            }));
            break;
          }
        }
      },

      purchaseUpgrade: (upgradeId: string) => {
        const state = get();
        const upgrade = HQ_UPGRADES.find((u) => u.id === upgradeId);
        if (!upgrade) return false;
        if (state.player.purchasedUpgrades.includes(upgradeId)) return false;
        if (state.player.credits < upgrade.creditCost) return false;

        if (upgrade.unlockRequirement) {
          const { minRank, storyFlag } = upgrade.unlockRequirement;
          if (minRank && state.player.rank < minRank) return false;
          if (storyFlag && !state.player.storyFlags[storyFlag]) return false;
        }

        set((s) => ({
          player: {
            ...s.player,
            credits: s.player.credits - upgrade.creditCost,
            purchasedUpgrades: [...s.player.purchasedUpgrades, upgradeId],
          },
        }));
        return true;
      },

      setPlayerName: (name: string) => {
        set((s) => ({ player: { ...s.player, name } }));
      },

      completeOnboarding: () => {
        set((s) => ({
          player: {
            ...s.player,
            onboardingComplete: true,
            storyFlags: { ...s.player.storyFlags, onboarding_complete: true },
          },
        }));
      },
    }),
    {
      name: "agency-command-ops-v1",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        agents: state.agents,
        departments: state.departments,
        player: state.player,
        activeOperation: state.activeOperation,
        pendingEvent: state.pendingEvent,
        availableOperationIds: state.availableOperationIds,
        initialized: state.initialized,
      }),
    },
  ),
);
