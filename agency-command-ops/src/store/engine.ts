import type { GameOperation, OperationOutcome } from "../data/operations";
import { getRelationship } from "../data/relationships";
import type { AgentState, DepartmentState } from "./types";
import { AGENTS_BY_ID } from "../data/agents";

export interface ResolutionInput {
  operation: GameOperation;
  squadIds: string[];
  decisions: Array<{ nodeId: string; choiceId: string }>;
  agentStates: Record<string, AgentState>;
  departmentStates: Record<string, DepartmentState>;
  activeSynergyBonus: number;
}

export interface ResolutionResult {
  outcome: OperationOutcome;
  score: number;
  synergyBonus: number;
  rivalryPenalty: number;
  skillMatchBonus: number;
  detailedLog: string[];
}

function computeSynergyBonus(
  squadIds: string[],
  operation: GameOperation,
  agentStates: Record<string, AgentState>,
  activeSynergyBonus: number,
): { bonus: number; penalty: number; log: string[] } {
  let bonus = 0;
  let penalty = 0;
  const log: string[] = [];

  for (let i = 0; i < squadIds.length; i++) {
    for (let j = i + 1; j < squadIds.length; j++) {
      const rel = getRelationship(squadIds[i], squadIds[j]);
      if (rel) {
        if (rel.type === "synergy" || rel.type === "mentor") {
          const b = rel.synergyBonus + activeSynergyBonus;
          bonus += b;
          log.push(`+${b} synergy: ${rel.description}`);
        }
        if (rel.type === "rivalry") {
          penalty += rel.rivalryPenalty;
          log.push(`-${rel.rivalryPenalty} rivalry: ${rel.description}`);
        }
      }
    }
  }

  for (const pair of operation.synergies) {
    if (squadIds.includes(pair.agents[0]) && squadIds.includes(pair.agents[1])) {
      bonus += pair.bonus;
      log.push(`+${pair.bonus} op-synergy: ${pair.description}`);
    }
  }

  for (const pair of operation.rivalries) {
    if (squadIds.includes(pair.agents[0]) && squadIds.includes(pair.agents[1])) {
      penalty += pair.penalty;
      log.push(`-${pair.penalty} op-rivalry: ${pair.description}`);
    }
  }

  return { bonus, penalty, log };
}

function computeSkillMatch(
  squadIds: string[],
  operation: GameOperation,
): { bonus: number; log: string[] } {
  const squadSkills = new Set<string>();
  for (const agentId of squadIds) {
    const agent = AGENTS_BY_ID[agentId];
    if (agent) {
      for (const skill of agent.skills) {
        squadSkills.add(skill);
      }
    }
  }

  let matched = 0;
  const log: string[] = [];
  for (const required of operation.requiredSkillTags) {
    if (squadSkills.has(required)) {
      matched++;
      log.push(`✓ ${required}`);
    } else {
      log.push(`✗ ${required} (missing)`);
    }
  }

  const matchRatio = operation.requiredSkillTags.length > 0
    ? matched / operation.requiredSkillTags.length
    : 1;

  return { bonus: Math.round(matchRatio * 30), log };
}

export function resolveOperation(input: ResolutionInput): ResolutionResult {
  const { operation, squadIds, decisions, agentStates, departmentStates, activeSynergyBonus } = input;

  const { bonus: synergyBonus, penalty: rivalryPenalty, log: synergyLog } = computeSynergyBonus(
    squadIds,
    operation,
    agentStates,
    activeSynergyBonus,
  );

  const { bonus: skillMatchBonus, log: skillLog } = computeSkillMatch(squadIds, operation);

  let outcomeId = "";
  if (decisions.length > 0) {
    const lastDecision = decisions[decisions.length - 1];
    const lastPhase = operation.decisions.find((d) => d.id === lastDecision.nodeId);
    if (lastPhase) {
      const choice = lastPhase.options.find((o) => o.id === lastDecision.choiceId);
      if (choice) {
        outcomeId = choice.outcomeId;
      }
    }
  }

  if (!outcomeId && operation.outcomes.length > 0) {
    const score = synergyBonus - rivalryPenalty + skillMatchBonus;
    outcomeId = score > 40
      ? operation.outcomes[0].id
      : operation.outcomes[Math.min(1, operation.outcomes.length - 1)].id;
  }

  const outcome = operation.outcomes.find((o) => o.id === outcomeId) ?? operation.outcomes[0];

  const score = synergyBonus - rivalryPenalty + skillMatchBonus;

  return {
    outcome,
    score,
    synergyBonus,
    rivalryPenalty,
    skillMatchBonus,
    detailedLog: [...synergyLog, ...skillLog],
  };
}
