export interface EventTrigger {
  storyFlag?: string;
  minOpsCompleted?: number;
  agentTrustMin?: { agentId: string; minTrust: number };
  departmentMoraleMin?: { dept: string; minMorale: number };
  minRank?: number;
}

export interface EventChoice {
  id: string;
  text: string;
  consequence: string;
  creditDelta?: number;
  trustDeltas?: Record<string, number>;
  storyFlagSet?: string;
  unlockAgentId?: string;
}

export interface GameEvent {
  id: string;
  title: string;
  type: "story" | "relationship" | "department";
  trigger: EventTrigger;
  portrait?: string;
  speakerId?: string;
  speakerLabel: string;
  narrative: string;
  choices: EventChoice[];
  repeatable: boolean;
}

export const GAME_EVENTS: GameEvent[] = [
  {
    id: "evt-001",
    title: "The First Debrief",
    type: "story",
    trigger: { storyFlag: "first_client_secured" },
    portrait: "agent-pilot",
    speakerId: "agent-pilot",
    speakerLabel: "Pilot — APEX",
    narrative: "The first client is signed. You gather the squad for a debrief. Pilot pulls up the mission log, then turns to you. \"You made the right calls. But we need to talk about what comes next. There's a second client — bigger, more complex. I'm not sending this squad in without your read on their readiness.\"",
    choices: [
      {
        id: "evt-001-a",
        text: "\"The team is ready. We take the next mission.\"",
        consequence: "Pilot nods. Trust increases. The squad is energized.",
        trustDeltas: { "agent-pilot": 5, "agent-co-pilot": 3 },
        storyFlagSet: "ready_for_scale",
      },
      {
        id: "evt-001-b",
        text: "\"Give us 48 hours. I want to run a training op first.\"",
        consequence: "Pilot raises an eyebrow but agrees. The squad trains. Everyone is sharper for it.",
        trustDeltas: { "agent-pilot": 3, "agent-orchestrator": 5 },
        storyFlagSet: "ready_for_scale",
        creditDelta: -50,
      },
    ],
    repeatable: false,
  },
  {
    id: "evt-002",
    title: "The Security Ultimatum",
    type: "relationship",
    trigger: { storyFlag: "zero_day_contained", agentTrustMin: { agentId: "agent-security", minTrust: 40 } },
    portrait: "agent-security",
    speakerId: "agent-security",
    speakerLabel: "Security — CIPHER",
    narrative: "Security finds you in the briefing room after the zero-day response. They close the door. \"We got lucky. I need you to know that. The next zero-day — we won't have 4 hours. We'll have 90 minutes. I want a dedicated threat intelligence protocol. Standing resources. If you can give me that, I can give you guarantees I can't make today.\"",
    choices: [
      {
        id: "evt-002-a",
        text: "\"Done. You have standing resources for threat intel. No questions asked.\"",
        consequence: "Security's trust spikes. The department gains permanent early-warning capability.",
        trustDeltas: { "agent-security": 15, "agent-ops": 8 },
        storyFlagSet: "threat_intel_active",
        creditDelta: -100,
      },
      {
        id: "evt-002-b",
        text: "\"I hear you. Let's allocate 50% of what you need and review in 30 days.\"",
        consequence: "Security accepts it. Not enthusiastically. The partial investment shows results.",
        trustDeltas: { "agent-security": 7 },
        storyFlagSet: "threat_intel_partial",
        creditDelta: -50,
      },
      {
        id: "evt-002-c",
        text: "\"We're a reactive organization for now. We can't afford standing resources.\"",
        consequence: "Security's expression is flat. \"Noted.\" They walk out. Trust drops sharply.",
        trustDeltas: { "agent-security": -12, "agent-ops": -5 },
      },
    ],
    repeatable: false,
  },
  {
    id: "evt-003",
    title: "The Knowledge Crisis",
    type: "department",
    trigger: { minOpsCompleted: 5, departmentMoraleMin: { dept: "knowledge", minMorale: 30 } },
    portrait: "agent-researcher",
    speakerId: "agent-researcher",
    speakerLabel: "Researcher — SIGNAL",
    narrative: "Researcher flags you via secure channel. \"We have a problem. The Knowledge department is running at maximum capacity. Every department is pulling our resources simultaneously and we have no triage protocol. Historian is burning out. Docs hasn't slept properly in days. If this continues for two more weeks, we lose them. I need you to make a decision about how we allocate our capacity.\"",
    choices: [
      {
        id: "evt-003-a",
        text: "\"Prioritize: Engineering first, then Command, then everyone else. Triage protocol activated.\"",
        consequence: "Historian and Docs get breathing room. The queue is clearer. Department morale rises.",
        trustDeltas: { "agent-researcher": 10, "agent-history": 12, "agent-docs": 10 },
        storyFlagSet: "knowledge_triage_active",
        creditDelta: 0,
      },
      {
        id: "evt-003-b",
        text: "\"Hire a contract knowledge agent — temporary capacity relief.\"",
        consequence: "Costs credits but the team recovers fast. The contract agent is surprisingly capable.",
        trustDeltas: { "agent-researcher": 8, "agent-history": 8, "agent-docs": 8 },
        storyFlagSet: "knowledge_contract_hired",
        creditDelta: -150,
      },
      {
        id: "evt-003-c",
        text: "\"The team is tough. Push through for one more week. Then we reassess.\"",
        consequence: "They push through. Historian's output quality drops 40%. The research queue grows by 3 reports.",
        trustDeltas: { "agent-researcher": -5, "agent-history": -10, "agent-docs": -8 },
      },
    ],
    repeatable: false,
  },
  {
    id: "evt-004",
    title: "Pilot's Offer",
    type: "story",
    trigger: { minRank: 3, storyFlag: "ready_for_scale" },
    portrait: "agent-pilot",
    speakerId: "agent-pilot",
    speakerLabel: "Pilot — APEX",
    narrative: "Pilot requests a one-on-one. They sit across from you with the mission board pulled up — every operation the Agency has run since you took command. \"You've earned this room's respect. I've been running calculations. If you give me co-command authority on three upcoming operations, I can cut our error rate by 15% and our delivery time by 20%. The question is whether you trust me that much.\"",
    choices: [
      {
        id: "evt-004-a",
        text: "\"Co-command granted. You lead operations 2-4. I'll be in support.\"",
        consequence: "Pilot's trust soars. Their leadership brings measurable improvements to every mission.",
        trustDeltas: { "agent-pilot": 20, "agent-co-pilot": 10, "agent-orchestrator": 8 },
        storyFlagSet: "pilot_co_command",
        creditDelta: 200,
      },
      {
        id: "evt-004-b",
        text: "\"I trust you, but command stays unified. You'll have more autonomy within ops.\"",
        consequence: "Pilot respects the decision. Autonomy within ops is meaningful.",
        trustDeltas: { "agent-pilot": 12 },
        storyFlagSet: "pilot_autonomy",
      },
    ],
    repeatable: false,
  },
];
