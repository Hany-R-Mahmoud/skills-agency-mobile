export interface RelationshipPair {
  agentA: string;
  agentB: string;
  type: "synergy" | "rivalry" | "mentor";
  description: string;
  synergyBonus: number;
  rivalryPenalty: number;
  narrativeLine: string;
}

export const RELATIONSHIPS: RelationshipPair[] = [
  {
    agentA: "agent-pilot",
    agentB: "agent-co-pilot",
    type: "synergy",
    description: "Strategic lead + tactical support — the original command pair.",
    synergyBonus: 20,
    rivalryPenalty: 0,
    narrativeLine: "\"We've run 200 missions together. You read my next move before I make it.\" — Pilot",
  },
  {
    agentA: "agent-pilot",
    agentB: "agent-orchestrator",
    type: "synergy",
    description: "Strategy and execution in perfect alignment.",
    synergyBonus: 15,
    rivalryPenalty: 0,
    narrativeLine: "\"Orchestrator turns my plans into pipelines. That's not trivial.\" — Pilot",
  },
  {
    agentA: "agent-architect",
    agentB: "agent-implementer",
    type: "mentor",
    description: "The blueprint and the builder. Architect designs; Implementer executes with precision.",
    synergyBonus: 22,
    rivalryPenalty: 0,
    narrativeLine: "\"Architect shows me the vision. I make it real.\" — Implementer",
  },
  {
    agentA: "agent-security",
    agentB: "agent-ops",
    type: "synergy",
    description: "Defense and infrastructure — the backbone of every safe system.",
    synergyBonus: 25,
    rivalryPenalty: 0,
    narrativeLine: "\"Security keeps the perimeter. I keep the lights on.\" — Ops",
  },
  {
    agentA: "agent-debugging",
    agentB: "agent-tester",
    type: "synergy",
    description: "Find the bug, then prove it can't come back.",
    synergyBonus: 18,
    rivalryPenalty: 0,
    narrativeLine: "\"Tester breaks it so I can find what to fix. Perfect loop.\" — Debugger",
  },
  {
    agentA: "agent-researcher",
    agentB: "agent-history",
    type: "synergy",
    description: "Current intelligence + historical context = unbeatable analysis.",
    synergyBonus: 20,
    rivalryPenalty: 0,
    narrativeLine: "\"Historian gives me the context I can't get from a search engine.\" — Researcher",
  },
  {
    agentA: "agent-implementer",
    agentB: "agent-performance",
    type: "rivalry",
    description: "Implementer ships fast; Performance wants to measure first. A healthy tension.",
    synergyBonus: 0,
    rivalryPenalty: 8,
    narrativeLine: "\"Ship it.\" — Implementer. \"Measure it first.\" — Performance. Every time.",
  },
  {
    agentA: "agent-impeccable",
    agentB: "agent-docs",
    type: "synergy",
    description: "Beautiful systems need beautiful documentation.",
    synergyBonus: 18,
    rivalryPenalty: 0,
    narrativeLine: "\"A component without docs is half a component.\" — Impeccable",
  },
];

export function getRelationship(agentA: string, agentB: string): RelationshipPair | undefined {
  return RELATIONSHIPS.find(
    (r) =>
      (r.agentA === agentA && r.agentB === agentB) ||
      (r.agentA === agentB && r.agentB === agentA),
  );
}
