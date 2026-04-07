import type { BaseAgent } from "../data/agents";
import type { BaseDepartment } from "../data/departments";
import type { GameOperation, OperationOutcome } from "../data/operations";

export interface AgentState {
  id: string;
  level: number;
  xp: number;
  xpToNext: number;
  trustScore: number;
  unlocked: boolean;
  opCount: number;
  relationships: Record<string, number>;
}

export interface DepartmentState {
  slug: string;
  capacity: number;
  load: number;
  morale: number;
  upgradeLevel: number;
  opsCompleted: number;
}

export interface ActiveOperation {
  operationId: string;
  squadIds: string[];
  currentPhase: number;
  decisions: Array<{ nodeId: string; choiceId: string }>;
  startTime: number;
  status: "prep" | "active" | "resolving" | "complete";
}

export interface CompletedOp {
  operationId: string;
  outcomeId: string;
  squadIds: string[];
  timestamp: number;
  creditsEarned: number;
  xpEarned: number;
}

export interface PlayerState {
  name: string;
  rank: number;
  rankTitle: string;
  credits: number;
  totalOpsCompleted: number;
  storyFlags: Record<string, boolean>;
  purchasedUpgrades: string[];
  opHistory: CompletedOp[];
  onboardingComplete: boolean;
}

export interface GameState {
  agents: Record<string, AgentState>;
  departments: Record<string, DepartmentState>;
  player: PlayerState;
  activeOperation: ActiveOperation | null;
  pendingEvent: string | null;
  availableOperationIds: string[];
  initialized: boolean;
}

export const RANK_TITLES: string[] = [
  "Junior Recruit",
  "Field Operative",
  "Senior Operative",
  "Specialist",
  "Commander",
  "Director",
];

export function xpToNextLevel(level: number): number {
  return 100 * Math.pow(1.5, level - 1);
}

export function rankThresholds(): number[] {
  return [0, 500, 1200, 2500, 5000, 10000];
}

export function computeRank(totalXp: number): number {
  const thresholds = rankThresholds();
  for (let i = thresholds.length - 1; i >= 0; i--) {
    if (totalXp >= thresholds[i]) return i;
  }
  return 0;
}
