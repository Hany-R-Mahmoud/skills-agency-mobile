import { AGENTS } from "../data/agents";
import { DEPARTMENTS } from "../data/departments";
import { OPERATIONS } from "../data/operations";
import type { GameState } from "./types";
import { xpToNextLevel } from "./types";

export function buildInitialState(): GameState {
  const agents: GameState["agents"] = {};
  for (const agent of AGENTS) {
    agents[agent.id] = {
      id: agent.id,
      level: 1,
      xp: 0,
      xpToNext: xpToNextLevel(1),
      trustScore: 20,
      unlocked: true,
      opCount: 0,
      relationships: {},
    };
  }

  const departments: GameState["departments"] = {};
  for (const dept of DEPARTMENTS) {
    departments[dept.slug] = {
      slug: dept.slug,
      capacity: 100,
      load: Math.floor(Math.random() * 30) + 10,
      morale: 70 + Math.floor(Math.random() * 20),
      upgradeLevel: 0,
      opsCompleted: 0,
    };
  }

  const availableOperationIds = OPERATIONS.filter(
    (op) => !op.unlockRequirement,
  ).map((op) => op.id);

  return {
    agents,
    departments,
    player: {
      name: "Commander",
      rank: 0,
      rankTitle: "Junior Recruit",
      credits: 500,
      totalOpsCompleted: 0,
      storyFlags: {},
      purchasedUpgrades: [],
      opHistory: [],
      onboardingComplete: false,
    },
    activeOperation: null,
    pendingEvent: null,
    availableOperationIds,
    initialized: true,
  };
}
