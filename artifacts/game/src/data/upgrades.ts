export type UpgradeCategory = "ops_tools" | "intelligence" | "infrastructure" | "archive" | "security";

export interface HQUpgrade {
  id: string;
  title: string;
  description: string;
  mechanicalBenefit: string;
  category: UpgradeCategory;
  creditCost: number;
  unlockRequirement?: { minRank?: number; storyFlag?: string };
  effect: {
    bonusCreditsPerOp?: number;
    xpMultiplier?: number;
    additionalOpSlots?: number;
    trustGainBonus?: number;
    moraleBonus?: number;
    synergyBonusFlat?: number;
  };
}

export const HQ_UPGRADES: HQUpgrade[] = [
  {
    id: "upg-001",
    title: "Mission Analytics Dashboard",
    description: "Real-time operational intelligence. Track operation outcomes, agent performance trends, and department load metrics.",
    mechanicalBenefit: "+10% XP from all completed operations.",
    category: "ops_tools",
    creditCost: 200,
    effect: { xpMultiplier: 1.1 },
  },
  {
    id: "upg-002",
    title: "Agent Wellness Protocol",
    description: "Structured recovery and morale maintenance for all agents between high-intensity operations.",
    mechanicalBenefit: "+5 morale to all departments after each operation.",
    category: "ops_tools",
    creditCost: 150,
    effect: { moraleBonus: 5 },
  },
  {
    id: "upg-003",
    title: "Tactical Intelligence Feed",
    description: "Pre-operation briefing enhancement. Agents receive better context before deployment.",
    mechanicalBenefit: "+15% trust gain from all operations.",
    category: "intelligence",
    creditCost: 300,
    unlockRequirement: { minRank: 2 },
    effect: { trustGainBonus: 0.15 },
  },
  {
    id: "upg-004",
    title: "Relationship Mapping Engine",
    description: "Deep profiling of agent synergies and rivalries. Surfaces optimal squad compositions automatically.",
    mechanicalBenefit: "+5 flat synergy bonus on all synergy pairs.",
    category: "intelligence",
    creditCost: 250,
    unlockRequirement: { minRank: 2 },
    effect: { synergyBonusFlat: 5 },
  },
  {
    id: "upg-005",
    title: "Parallel Operations Wing",
    description: "Additional infrastructure to support concurrent mission deployment without department load conflicts.",
    mechanicalBenefit: "Run 1 additional operation simultaneously.",
    category: "infrastructure",
    creditCost: 400,
    unlockRequirement: { minRank: 3 },
    effect: { additionalOpSlots: 1 },
  },
  {
    id: "upg-006",
    title: "Ops Credit Accelerator",
    description: "Revenue optimization protocols. Every completed operation yields higher credit returns.",
    mechanicalBenefit: "+50 bonus credits on every completed operation.",
    category: "infrastructure",
    creditCost: 350,
    unlockRequirement: { minRank: 2 },
    effect: { bonusCreditsPerOp: 50 },
  },
  {
    id: "upg-007",
    title: "Mission Archive System",
    description: "Full operation history with outcome analysis, decision tree retrospectives, and agent performance longitudinal tracking.",
    mechanicalBenefit: "Historical context gives +10% XP on repeat operation types.",
    category: "archive",
    creditCost: 200,
    effect: { xpMultiplier: 1.1 },
  },
  {
    id: "upg-008",
    title: "Threat Intelligence Network",
    description: "Proactive threat monitoring and early warning systems for security-adjacent operations.",
    mechanicalBenefit: "+20 synergy bonus on Security+Ops pairs in all operations.",
    category: "security",
    creditCost: 500,
    unlockRequirement: { minRank: 3, storyFlag: "threat_intel_active" },
    effect: { synergyBonusFlat: 20 },
  },
  {
    id: "upg-009",
    title: "Knowledge Continuity Engine",
    description: "Institutional memory preservation system. Every operation enriches a shared knowledge graph available to all agents.",
    mechanicalBenefit: "+8% XP on all knowledge-department operations.",
    category: "archive",
    creditCost: 280,
    unlockRequirement: { storyFlag: "knowledge_preserved" },
    effect: { xpMultiplier: 1.08 },
  },
  {
    id: "upg-010",
    title: "Executive Command Suite",
    description: "Top-floor command infrastructure. Enhanced communications, strategic displays, and decision support for commander-rank operations.",
    mechanicalBenefit: "Unlocks commander-difficulty operations. +10% credit reward on all ops.",
    category: "ops_tools",
    creditCost: 800,
    unlockRequirement: { minRank: 4 },
    effect: { bonusCreditsPerOp: 100 },
  },
];
