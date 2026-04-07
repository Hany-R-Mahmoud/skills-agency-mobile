export type OperationRisk = "low" | "medium" | "high" | "critical";
export type OperationDifficulty = "rookie" | "operative" | "specialist" | "commander";

export interface DecisionOption {
  id: string;
  text: string;
  consequence: string;
  outcomeId: string;
}

export interface DecisionNode {
  id: string;
  phase: number;
  prompt: string;
  context: string;
  options: DecisionOption[];
}

export interface OperationOutcome {
  id: string;
  title: string;
  description: string;
  creditReward: number;
  xpReward: number;
  trustDeltas: Record<string, number>;
  departmentLoadDeltas: Record<string, number>;
  storyFlagSet?: string;
  success: boolean;
}

export interface GameOperation {
  id: string;
  title: string;
  brief: string;
  urgency: "routine" | "priority" | "urgent" | "critical";
  difficulty: OperationDifficulty;
  risk: OperationRisk;
  department: string;
  requiredSkillTags: string[];
  suggestedAgentIds: string[];
  minSquadSize: number;
  maxSquadSize: number;
  creditCost: number;
  estimatedDuration: string;
  decisions: DecisionNode[];
  outcomes: OperationOutcome[];
  unlockRequirement?: { minRank?: number; storyFlag?: string };
  synergies: Array<{ agents: [string, string]; bonus: number; description: string }>;
  rivalries: Array<{ agents: [string, string]; penalty: number; description: string }>;
}

export const OPERATIONS: GameOperation[] = [
  {
    id: "op-001",
    title: "OPERATION: First Contact",
    brief: "A new enterprise client wants a rapid assessment of their existing codebase before committing to Agency services. Deploy a small squad to evaluate technical health, document findings, and deliver a briefing.",
    urgency: "routine",
    difficulty: "rookie",
    risk: "low",
    department: "command",
    requiredSkillTags: ["Strategic Planning", "Technical Documentation", "Code Review"],
    suggestedAgentIds: ["agent-pilot", "agent-reviewer", "agent-docs"],
    minSquadSize: 1,
    maxSquadSize: 3,
    creditCost: 0,
    estimatedDuration: "2 hours",
    decisions: [
      {
        id: "fc-d1",
        phase: 1,
        prompt: "The client's codebase is larger than anticipated — 400k lines across 12 repos. How do you scope the assessment?",
        context: "Time is fixed. A full audit would take weeks. The client expects results tomorrow.",
        options: [
          {
            id: "fc-d1-a",
            text: "Focus on the three highest-risk repos by traffic and modify scope accordingly.",
            consequence: "Targeted and credible. Might miss issues in lower-priority areas.",
            outcomeId: "fc-success-deep",
          },
          {
            id: "fc-d1-b",
            text: "Do a shallow pass across all repos — breadth over depth.",
            consequence: "Full coverage but surface-level findings.",
            outcomeId: "fc-success-broad",
          },
          {
            id: "fc-d1-c",
            text: "Ask the client for their top concern before committing.",
            consequence: "Takes 30 minutes to get a reply. Client appreciates the alignment.",
            outcomeId: "fc-success-aligned",
          },
        ],
      },
      {
        id: "fc-d2",
        phase: 2,
        prompt: "You find a critical auth vulnerability in their OAuth flow. It's not in your contract's scope. Do you report it?",
        context: "Reporting it is the right thing to do — but it will complicate the briefing and may delay sign-off.",
        options: [
          {
            id: "fc-d2-a",
            text: "Report it with full detail and recommend immediate remediation.",
            consequence: "Client is alarmed but grateful. Trust increases significantly.",
            outcomeId: "fc-success-deep",
          },
          {
            id: "fc-d2-b",
            text: "Flag it in a footnote — not the primary deliverable.",
            consequence: "The client finds it eventually. They're mildly disappointed.",
            outcomeId: "fc-success-broad",
          },
        ],
      },
    ],
    outcomes: [
      {
        id: "fc-success-deep",
        title: "Assessment: Exemplary",
        description: "The client received a thorough, actionable briefing. They immediately signed a retainer. The Agency earns a flagship client.",
        creditReward: 300,
        xpReward: 150,
        trustDeltas: { "agent-pilot": 8, "agent-reviewer": 10, "agent-docs": 8 },
        departmentLoadDeltas: { command: -5, quality: -5 },
        storyFlagSet: "first_client_secured",
        success: true,
      },
      {
        id: "fc-success-broad",
        title: "Assessment: Adequate",
        description: "The briefing was delivered. The client signed on with reservations. A solid start — not a great one.",
        creditReward: 180,
        xpReward: 90,
        trustDeltas: { "agent-pilot": 3, "agent-reviewer": 3 },
        departmentLoadDeltas: { command: -3 },
        success: true,
      },
      {
        id: "fc-success-aligned",
        title: "Assessment: Strategic",
        description: "By scoping to the client's actual concern, you delivered the highest-impact brief possible. Client is impressed.",
        creditReward: 250,
        xpReward: 120,
        trustDeltas: { "agent-pilot": 10, "agent-docs": 7 },
        departmentLoadDeltas: { command: -4, knowledge: -3 },
        success: true,
      },
    ],
    synergies: [
      { agents: ["agent-pilot", "agent-co-pilot"], bonus: 15, description: "Command duo — perfect situational awareness" },
    ],
    rivalries: [],
  },
  {
    id: "op-002",
    title: "OPERATION: Architecture Overhaul",
    brief: "A fintech client's monolith is buckling under scale. They need an architectural migration plan from their legacy Rails app to a modern microservices architecture — without downtime and within 6 months.",
    urgency: "priority",
    difficulty: "specialist",
    risk: "high",
    department: "engineering",
    requiredSkillTags: ["System Design", "Database Architecture", "Scalability", "Risk Assessment"],
    suggestedAgentIds: ["agent-architect", "agent-implementer", "agent-security", "agent-pilot"],
    minSquadSize: 2,
    maxSquadSize: 4,
    creditCost: 50,
    estimatedDuration: "6 hours",
    decisions: [
      {
        id: "ao-d1",
        phase: 1,
        prompt: "The client wants strangler fig pattern — gradual migration with no big-bang cutover. But their auth system is tightly coupled to everything.",
        context: "Extracting auth first is the safe move. Extracting the payment service first is what their CTO wants.",
        options: [
          {
            id: "ao-d1-a",
            text: "Extract auth service first. It's the foundation everything else depends on.",
            consequence: "Technically correct. CTO is skeptical but the engineers agree.",
            outcomeId: "ao-success-foundation",
          },
          {
            id: "ao-d1-b",
            text: "Extract the payment service per the CTO's directive. Build auth extraction into phase 2.",
            consequence: "Client relationship stays warm. Technical debt accumulates in phase 1.",
            outcomeId: "ao-partial",
          },
          {
            id: "ao-d1-c",
            text: "Propose a hybrid: extract a thin auth proxy that wraps the legacy system, enabling parallel migration.",
            consequence: "Elegant solution. Requires Architect and Security to collaborate tightly.",
            outcomeId: "ao-success-elegant",
          },
        ],
      },
      {
        id: "ao-d2",
        phase: 2,
        prompt: "Data migration is the critical path. The legacy DB has 8 years of inconsistent schema. Options?",
        context: "A dual-write strategy is safest but doubles operational complexity. A one-shot migration is risky.",
        options: [
          {
            id: "ao-d2-a",
            text: "Dual-write with shadow mode. Validate new system against old for 30 days.",
            consequence: "Safest path. Client ops team is stressed by the complexity.",
            outcomeId: "ao-success-foundation",
          },
          {
            id: "ao-d2-b",
            text: "One-shot migration with full rollback plan.",
            consequence: "Clean and fast. High risk of data loss if anything goes wrong.",
            outcomeId: "ao-partial",
          },
        ],
      },
    ],
    outcomes: [
      {
        id: "ao-success-foundation",
        title: "Migration: Architected",
        description: "The migration plan is airtight. The client's engineering team has full confidence. Phase 1 begins next sprint.",
        creditReward: 600,
        xpReward: 300,
        trustDeltas: { "agent-architect": 12, "agent-implementer": 8, "agent-security": 10, "agent-pilot": 6 },
        departmentLoadDeltas: { engineering: -10, security: -5 },
        storyFlagSet: "fintech_migration_secured",
        success: true,
      },
      {
        id: "ao-success-elegant",
        title: "Migration: Innovative",
        description: "The hybrid approach impressed everyone. It became a case study the Agency references in future pitches.",
        creditReward: 750,
        xpReward: 380,
        trustDeltas: { "agent-architect": 15, "agent-security": 12, "agent-implementer": 10 },
        departmentLoadDeltas: { engineering: -12, security: -7 },
        storyFlagSet: "fintech_migration_secured",
        success: true,
      },
      {
        id: "ao-partial",
        title: "Migration: Compromised",
        description: "The plan works but carries hidden risk. Technical debt has been deferred, not eliminated. The client will feel this later.",
        creditReward: 350,
        xpReward: 140,
        trustDeltas: { "agent-architect": 4, "agent-implementer": 2 },
        departmentLoadDeltas: { engineering: -5 },
        success: true,
      },
    ],
    synergies: [
      { agents: ["agent-architect", "agent-implementer"], bonus: 20, description: "Architecture-to-implementation handoff is seamless" },
      { agents: ["agent-architect", "agent-security"], bonus: 15, description: "Security-aware architecture from the ground up" },
    ],
    rivalries: [
      { agents: ["agent-implementer", "agent-performance"], penalty: 5, description: "Disagree on optimization priorities" },
    ],
  },
  {
    id: "op-003",
    title: "OPERATION: Zero-Day Response",
    brief: "A critical vulnerability has been disclosed in a library used across six of the Agency's active client deployments. Patch, assess blast radius, and communicate to all clients within 4 hours.",
    urgency: "critical",
    difficulty: "specialist",
    risk: "critical",
    department: "security",
    requiredSkillTags: ["Vulnerability Assessment", "Penetration Testing", "Incident Response", "Technical Writing"],
    suggestedAgentIds: ["agent-security", "agent-ops", "agent-debugging", "agent-docs"],
    minSquadSize: 2,
    maxSquadSize: 4,
    creditCost: 100,
    estimatedDuration: "4 hours",
    decisions: [
      {
        id: "zd-d1",
        phase: 1,
        prompt: "Security assessment shows 3 of 6 clients are at critical risk. 2 are moderate. 1 is unaffected. How do you prioritize?",
        context: "The 4-hour SLA is non-negotiable. You cannot patch all 6 to the same depth simultaneously.",
        options: [
          {
            id: "zd-d1-a",
            text: "Critical clients first — full patch. Moderate clients get partial mitigation. Unaffected gets a note.",
            consequence: "Correct triage. The two moderate clients feel slightly deprioritized.",
            outcomeId: "zd-success",
          },
          {
            id: "zd-d1-b",
            text: "Same treatment for all 6 — surface-level patch deployed everywhere simultaneously.",
            consequence: "Faster but shallower. The critical clients are not fully remediated.",
            outcomeId: "zd-partial",
          },
        ],
      },
      {
        id: "zd-d2",
        phase: 2,
        prompt: "One critical client's CTO is on the phone demanding a live call NOW. Do you interrupt the patching operation?",
        context: "Patching takes full focus. A call would split Security's attention at the worst moment.",
        options: [
          {
            id: "zd-d2-a",
            text: "Docs handles the call with a status brief. Security stays on the patch.",
            consequence: "Efficient. The CTO isn't thrilled with a surrogate but accepts it.",
            outcomeId: "zd-success",
          },
          {
            id: "zd-d2-b",
            text: "Security joins the call. Ops covers the patch solo.",
            consequence: "Client is reassured. Patch takes longer. One deployment has a minor regression.",
            outcomeId: "zd-partial",
          },
        ],
      },
    ],
    outcomes: [
      {
        id: "zd-success",
        title: "Incident: Contained",
        description: "All clients patched, notified, and reassured within the 4-hour window. Zero data loss. The Agency's reputation is enhanced.",
        creditReward: 800,
        xpReward: 400,
        trustDeltas: { "agent-security": 18, "agent-ops": 14, "agent-debugging": 10, "agent-docs": 8 },
        departmentLoadDeltas: { security: -15, quality: -8 },
        storyFlagSet: "zero_day_contained",
        success: true,
      },
      {
        id: "zd-partial",
        title: "Incident: Managed",
        description: "The incident was handled but imperfectly. One client experienced a brief service disruption. Post-mortem is mandatory.",
        creditReward: 400,
        xpReward: 180,
        trustDeltas: { "agent-security": 8, "agent-ops": 6 },
        departmentLoadDeltas: { security: -8 },
        success: true,
      },
      {
        id: "zd-fail",
        title: "Incident: Escalated",
        description: "The patch was deployed incorrectly to a critical system. One client's platform went down for 2 hours. Major trust loss.",
        creditReward: 0,
        xpReward: 50,
        trustDeltas: { "agent-security": -15, "agent-ops": -12 },
        departmentLoadDeltas: { security: 10 },
        success: false,
      },
    ],
    synergies: [
      { agents: ["agent-security", "agent-ops"], bonus: 25, description: "Security-Ops coordination is the gold standard of incident response" },
      { agents: ["agent-security", "agent-debugging"], bonus: 15, description: "Root cause analysis is much faster with Debugger on the team" },
    ],
    rivalries: [],
  },
  {
    id: "op-004",
    title: "OPERATION: Design System Genesis",
    brief: "A Series B startup needs a complete design system from scratch — tokens, components, documentation, and an Expo implementation — delivered in 5 days.",
    urgency: "priority",
    difficulty: "operative",
    risk: "medium",
    department: "design",
    requiredSkillTags: ["UI Design", "Component Systems", "Design Tokens", "Technical Writing"],
    suggestedAgentIds: ["agent-impeccable", "agent-stitch", "agent-diagrams", "agent-docs"],
    minSquadSize: 2,
    maxSquadSize: 4,
    creditCost: 30,
    estimatedDuration: "5 hours",
    decisions: [
      {
        id: "ds-d1",
        phase: 1,
        prompt: "The client wants to start with dark mode. Their audience is developers. But their investors want light mode for the pitch deck next week.",
        context: "Building both from day one doubles the token workload. Picking one and adapting is faster but riskier.",
        options: [
          {
            id: "ds-d1-a",
            text: "Build dark mode first. Wire light mode tokens as an inversion pass — 90% automation.",
            consequence: "Elegant and fast. Light mode looks slightly mechanical at launch.",
            outcomeId: "ds-success-dark",
          },
          {
            id: "ds-d1-b",
            text: "Build both modes simultaneously from shared semantic tokens.",
            consequence: "Slower but both modes are crafted. The pitch deck looks beautiful.",
            outcomeId: "ds-success-dual",
          },
        ],
      },
      {
        id: "ds-d2",
        phase: 2,
        prompt: "Impeccable wants to add 12 additional component variants. Client says they only need 6. Who's right?",
        context: "More variants now means less work later as the product grows. But it delays delivery by a day.",
        options: [
          {
            id: "ds-d2-a",
            text: "Defer to the client — ship 6 variants, document extension hooks clearly.",
            consequence: "On time. The client's devs extend the system well with good docs.",
            outcomeId: "ds-success-dark",
          },
          {
            id: "ds-d2-b",
            text: "Negotiate 9 variants — a compromise Impeccable and the client both accept.",
            consequence: "Slight delay but the system is more robust. Client is satisfied.",
            outcomeId: "ds-success-dual",
          },
        ],
      },
    ],
    outcomes: [
      {
        id: "ds-success-dark",
        title: "Design System: Shipped",
        description: "The system is live, documented, and in the client's hands on time. Their dev team rates it 9.1/10.",
        creditReward: 450,
        xpReward: 220,
        trustDeltas: { "agent-impeccable": 12, "agent-docs": 8, "agent-stitch": 7 },
        departmentLoadDeltas: { design: -10 },
        storyFlagSet: "design_system_delivered",
        success: true,
      },
      {
        id: "ds-success-dual",
        title: "Design System: Exceptional",
        description: "Both modes, 9 variants, and comprehensive documentation. The client used the system as a recruiting pitch. Industry recognition follows.",
        creditReward: 620,
        xpReward: 310,
        trustDeltas: { "agent-impeccable": 18, "agent-stitch": 12, "agent-diagrams": 8, "agent-docs": 10 },
        departmentLoadDeltas: { design: -14 },
        storyFlagSet: "design_system_delivered",
        success: true,
      },
    ],
    synergies: [
      { agents: ["agent-impeccable", "agent-docs"], bonus: 18, description: "Beautiful systems need beautiful documentation" },
      { agents: ["agent-stitch", "agent-diagrams"], bonus: 12, description: "Workflow and diagram pair makes the system explainable" },
    ],
    rivalries: [],
  },
  {
    id: "op-005",
    title: "OPERATION: The Regression Hunt",
    brief: "A production system has developed a subtle regression that only appears under load. 72 hours of logs implicate five possible root causes. The client needs a definitive answer and a fix within 24 hours.",
    urgency: "urgent",
    difficulty: "specialist",
    risk: "medium",
    department: "quality",
    requiredSkillTags: ["Root Cause Analysis", "Log Analysis", "Database Optimization", "Load Testing"],
    suggestedAgentIds: ["agent-debugging", "agent-performance", "agent-tester", "agent-reviewer"],
    minSquadSize: 1,
    maxSquadSize: 3,
    creditCost: 20,
    estimatedDuration: "8 hours",
    decisions: [
      {
        id: "rh-d1",
        phase: 1,
        prompt: "72 hours of logs. Five theories. Which do you investigate first?",
        context: "Theory 1: N+1 query under load. Theory 2: Race condition in the cache layer. Theory 3: Third-party API timeout cascade.",
        options: [
          {
            id: "rh-d1-a",
            text: "N+1 query — most common regression type, easiest to verify first.",
            consequence: "You find it in 90 minutes. It's definitely an N+1. The fix is clean.",
            outcomeId: "rh-success-fast",
          },
          {
            id: "rh-d1-b",
            text: "Race condition — hardest to reproduce but most dangerous if correct.",
            consequence: "Takes 4 hours to reproduce. It's a race condition AND an N+1. Full picture.",
            outcomeId: "rh-success-complete",
          },
          {
            id: "rh-d1-c",
            text: "Third-party API timeout — affects revenue if true.",
            consequence: "Not the root cause. 3 hours lost. You backtrack to N+1.",
            outcomeId: "rh-partial",
          },
        ],
      },
      {
        id: "rh-d2",
        phase: 2,
        prompt: "Root cause confirmed. The fix is ready. Do you deploy to production directly or run the test suite first?",
        context: "Running tests adds 45 minutes but gives a safety net. Client is pressuring for immediate deployment.",
        options: [
          {
            id: "rh-d2-a",
            text: "Run the full test suite. Every time. No exceptions.",
            consequence: "Discovers one additional failing test from the same issue. Clean deployment.",
            outcomeId: "rh-success-complete",
          },
          {
            id: "rh-d2-b",
            text: "Deploy with manual verification only.",
            consequence: "Fast. The regression is fixed. A related edge case appears two days later.",
            outcomeId: "rh-success-fast",
          },
        ],
      },
    ],
    outcomes: [
      {
        id: "rh-success-fast",
        title: "Regression: Resolved",
        description: "Root cause found and fixed. Client system is stable. Speed was prioritized over comprehensiveness.",
        creditReward: 350,
        xpReward: 175,
        trustDeltas: { "agent-debugging": 10, "agent-performance": 8 },
        departmentLoadDeltas: { quality: -8 },
        success: true,
      },
      {
        id: "rh-success-complete",
        title: "Regression: Eliminated",
        description: "Not just fixed — understood. The team documented the root cause pattern and added automated detection. This won't happen again.",
        creditReward: 480,
        xpReward: 240,
        trustDeltas: { "agent-debugging": 16, "agent-performance": 12, "agent-tester": 10 },
        departmentLoadDeltas: { quality: -12 },
        storyFlagSet: "regression_mastery",
        success: true,
      },
      {
        id: "rh-partial",
        title: "Regression: Fixed Eventually",
        description: "Time was wasted on a wrong hypothesis. The fix works but the client is frustrated by the timeline slip.",
        creditReward: 200,
        xpReward: 80,
        trustDeltas: { "agent-debugging": 2 },
        departmentLoadDeltas: { quality: -4 },
        success: true,
      },
    ],
    synergies: [
      { agents: ["agent-debugging", "agent-performance"], bonus: 22, description: "Debugging + Performance is the ultimate root cause team" },
      { agents: ["agent-debugging", "agent-tester"], bonus: 15, description: "Find it, then prove it can't come back" },
    ],
    rivalries: [],
  },
  {
    id: "op-006",
    title: "OPERATION: Intelligence Brief",
    brief: "A client is making a $2M platform investment decision. They need a comprehensive competitive and technical landscape analysis in 48 hours — covering five competitors, three architectural approaches, and emerging AI integration patterns.",
    urgency: "priority",
    difficulty: "operative",
    risk: "low",
    department: "knowledge",
    requiredSkillTags: ["Research Strategy", "Competitive Analysis", "Structured Reporting", "Data Synthesis"],
    suggestedAgentIds: ["agent-researcher", "agent-history", "agent-composer", "agent-docs"],
    minSquadSize: 1,
    maxSquadSize: 3,
    creditCost: 10,
    estimatedDuration: "3 hours",
    decisions: [
      {
        id: "ib-d1",
        phase: 1,
        prompt: "The client wants a recommendation, not just data. Should the brief take a position?",
        context: "Taking a position is more useful but exposes the Agency to accountability if they're wrong.",
        options: [
          {
            id: "ib-d1-a",
            text: "Take a clear position with full rationale. Own the recommendation.",
            consequence: "Client appreciates the directness. Makes a $2M decision with confidence.",
            outcomeId: "ib-success-decisive",
          },
          {
            id: "ib-d1-b",
            text: "Present three options with pros/cons. Let the client decide.",
            consequence: "Thorough and safe. Client makes the decision but asks two follow-up questions.",
            outcomeId: "ib-success-balanced",
          },
        ],
      },
    ],
    outcomes: [
      {
        id: "ib-success-decisive",
        title: "Brief: Decisive",
        description: "The recommendation was correct. The client's $2M investment is on the right path. They credit the Agency's guidance.",
        creditReward: 400,
        xpReward: 200,
        trustDeltas: { "agent-researcher": 14, "agent-composer": 10, "agent-docs": 8 },
        departmentLoadDeltas: { knowledge: -8 },
        storyFlagSet: "intelligence_brief_decisive",
        success: true,
      },
      {
        id: "ib-success-balanced",
        title: "Brief: Thorough",
        description: "The brief was comprehensive and well-structured. The client made a well-informed decision with Agency support.",
        creditReward: 280,
        xpReward: 140,
        trustDeltas: { "agent-researcher": 10, "agent-docs": 8 },
        departmentLoadDeltas: { knowledge: -6 },
        success: true,
      },
    ],
    synergies: [
      { agents: ["agent-researcher", "agent-history"], bonus: 20, description: "Current intelligence + historical context = unbeatable analysis" },
      { agents: ["agent-researcher", "agent-composer"], bonus: 15, description: "Research + narrative craft produces briefs that land" },
    ],
    rivalries: [],
  },
  {
    id: "op-007",
    title: "OPERATION: AI Feature Sprint",
    brief: "A healthcare client wants a RAG-powered clinical decision support tool integrated into their existing EHR system. Strict HIPAA compliance required. 10-day timeline.",
    urgency: "priority",
    difficulty: "commander",
    risk: "high",
    department: "engineering",
    requiredSkillTags: ["LLM Integration", "RAG Systems", "Vulnerability Assessment", "HIPAA"],
    suggestedAgentIds: ["agent-data-ai", "agent-architect", "agent-security", "agent-implementer"],
    minSquadSize: 2,
    maxSquadSize: 4,
    creditCost: 80,
    estimatedDuration: "10 hours",
    decisions: [
      {
        id: "ai-d1",
        phase: 1,
        prompt: "The client wants to use GPT-4 for inference. Security flags that PHI would leave their infrastructure. What's the architecture?",
        context: "Self-hosted models are HIPAA-safe but require 3x more infrastructure cost. Hybrid approach is possible.",
        options: [
          {
            id: "ai-d1-a",
            text: "Self-hosted open model (Llama-3) behind a private inference endpoint. Full PHI control.",
            consequence: "HIPAA-compliant. Inference is 30% slower. Client accepts the tradeoff.",
            outcomeId: "ai-success-secure",
          },
          {
            id: "ai-d1-b",
            text: "Hybrid: GPT-4 with PHI-stripped query proxy. Embeddings stay local.",
            consequence: "Clever solution. Security validates it. Passes HIPAA with a caveat.",
            outcomeId: "ai-success-hybrid",
          },
          {
            id: "ai-d1-c",
            text: "Proceed with GPT-4. HIPAA has a limited data rule exception.",
            consequence: "Legal reviews it. It barely qualifies. Client signs off with documented risk.",
            outcomeId: "ai-partial",
          },
        ],
      },
      {
        id: "ai-d2",
        phase: 2,
        prompt: "During testing, the model occasionally hallucinates drug dosages. This is a patient safety issue. How do you respond?",
        context: "You have 2 days left. Fixing hallucination robustly requires a grounding architecture change.",
        options: [
          {
            id: "ai-d2-a",
            text: "Add a deterministic drug dosage validator layer. All outputs verified against clinical database.",
            consequence: "Takes 1.5 days. The system is now clinically trustworthy.",
            outcomeId: "ai-success-secure",
          },
          {
            id: "ai-d2-b",
            text: "Add prominent UI warnings and lower confidence thresholds. Ship with clear limitations.",
            consequence: "Transparent. Doctors accept it as a decision support tool, not a decision maker.",
            outcomeId: "ai-success-hybrid",
          },
        ],
      },
    ],
    outcomes: [
      {
        id: "ai-success-secure",
        title: "AI System: Certified",
        description: "The system passed HIPAA compliance review and clinical validation. It's in active use across three hospital departments.",
        creditReward: 900,
        xpReward: 450,
        trustDeltas: { "agent-data-ai": 18, "agent-architect": 14, "agent-security": 16, "agent-implementer": 12 },
        departmentLoadDeltas: { engineering: -15, security: -10 },
        storyFlagSet: "hipaa_ai_certified",
        success: true,
      },
      {
        id: "ai-success-hybrid",
        title: "AI System: Launched",
        description: "The system is live and clinically useful. The hybrid architecture is a model for future healthcare AI work.",
        creditReward: 700,
        xpReward: 350,
        trustDeltas: { "agent-data-ai": 15, "agent-architect": 12, "agent-security": 12 },
        departmentLoadDeltas: { engineering: -12, security: -8 },
        success: true,
      },
      {
        id: "ai-partial",
        title: "AI System: Provisional",
        description: "The system is operational but carries documented compliance risk. The client proceeds with full awareness.",
        creditReward: 400,
        xpReward: 150,
        trustDeltas: { "agent-data-ai": 6, "agent-security": 3 },
        departmentLoadDeltas: { engineering: -6 },
        success: true,
      },
    ],
    synergies: [
      { agents: ["agent-data-ai", "agent-security"], bonus: 20, description: "AI safety requires security from day one" },
      { agents: ["agent-data-ai", "agent-architect"], bonus: 18, description: "Systems architecture + AI expertise is rare and valuable" },
    ],
    rivalries: [
      { agents: ["agent-implementer", "agent-data-ai"], penalty: 5, description: "Different approaches to AI-native code patterns" },
    ],
  },
  {
    id: "op-008",
    title: "OPERATION: Platform Launch",
    brief: "A client's platform goes live in 72 hours. The Ops team has flagged three infrastructure risks. The engineering team says they're fine. Security wants to delay. The clock is ticking.",
    urgency: "urgent",
    difficulty: "commander",
    risk: "critical",
    department: "security",
    requiredSkillTags: ["Cloud Infrastructure", "Incident Response", "Risk Assessment", "CI/CD"],
    suggestedAgentIds: ["agent-ops", "agent-security", "agent-pilot", "agent-performance"],
    minSquadSize: 2,
    maxSquadSize: 4,
    creditCost: 60,
    estimatedDuration: "6 hours",
    decisions: [
      {
        id: "pl-d1",
        phase: 1,
        prompt: "Three infrastructure risks: (1) Rate limiting not implemented on auth endpoints. (2) No circuit breaker on third-party payments API. (3) CDN misconfiguration could leak user data.",
        context: "Fixing all three takes 48 hours. The launch is in 72. Time is tight but doable.",
        options: [
          {
            id: "pl-d1-a",
            text: "Fix all three. Push hard for 48 hours. Launch on time with full confidence.",
            consequence: "Brutal sprint but the launch is clean. The team is exhausted but proud.",
            outcomeId: "pl-success",
          },
          {
            id: "pl-d1-b",
            text: "Fix CDN (data leak, critical) and rate limiting (auth, high). Accept circuit breaker risk with monitoring.",
            consequence: "Two issues resolved. Circuit breaker trips on launch day. Payments pause for 8 minutes.",
            outcomeId: "pl-partial",
          },
          {
            id: "pl-d1-c",
            text: "Recommend delay. These risks are not acceptable for a public launch.",
            consequence: "Client is furious. But they agree after Security presents the downside scenario.",
            outcomeId: "pl-success-delayed",
          },
        ],
      },
      {
        id: "pl-d2",
        phase: 2,
        prompt: "Launch day. Unexpected traffic is 3x the projected peak. Autoscaling is triggering but lagging. What do you do?",
        context: "Pre-warming additional capacity costs $4k but guarantees stability. Waiting is free but risky.",
        options: [
          {
            id: "pl-d2-a",
            text: "Pre-warm immediately. The $4k is trivial compared to a failed launch.",
            consequence: "Smooth launch. Client doesn't even notice the spike.",
            outcomeId: "pl-success",
          },
          {
            id: "pl-d2-b",
            text: "Monitor. Autoscaling usually catches up within 3-4 minutes.",
            consequence: "Autoscaling catches up. There's a 90-second latency spike. Most users don't notice.",
            outcomeId: "pl-partial",
          },
        ],
      },
    ],
    outcomes: [
      {
        id: "pl-success",
        title: "Launch: Perfect",
        description: "The platform launched flawlessly. Zero incidents. 3x traffic handled gracefully. The client is ecstatic.",
        creditReward: 1000,
        xpReward: 500,
        trustDeltas: { "agent-ops": 20, "agent-security": 18, "agent-pilot": 12, "agent-performance": 14 },
        departmentLoadDeltas: { security: -15, engineering: -10 },
        storyFlagSet: "flawless_launch",
        success: true,
      },
      {
        id: "pl-partial",
        title: "Launch: Survived",
        description: "The launch had minor incidents. The platform is live and recovering. Client is grateful but bruised.",
        creditReward: 600,
        xpReward: 250,
        trustDeltas: { "agent-ops": 10, "agent-security": 8 },
        departmentLoadDeltas: { security: -8 },
        success: true,
      },
      {
        id: "pl-success-delayed",
        title: "Launch: Deferred",
        description: "The delay was the right call. The extra week fixed three issues that would have caused a catastrophic failure. Client eventually thanks the Agency.",
        creditReward: 700,
        xpReward: 300,
        trustDeltas: { "agent-security": 20, "agent-pilot": 10, "agent-ops": 12 },
        departmentLoadDeltas: { security: -12 },
        storyFlagSet: "risk_averted",
        success: true,
      },
    ],
    synergies: [
      { agents: ["agent-ops", "agent-security"], bonus: 25, description: "Ops-Security is the foundation of every safe launch" },
      { agents: ["agent-ops", "agent-performance"], bonus: 18, description: "Infra + Performance ensures scale goes smooth" },
    ],
    rivalries: [
      { agents: ["agent-security", "agent-pilot"], penalty: 5, description: "Security wants to delay; Pilot wants to launch. Tension is real." },
    ],
  },
  {
    id: "op-009",
    title: "OPERATION: Knowledge Preservation",
    brief: "A key engineer at a client company is leaving in 2 weeks. She's the single point of failure for a critical legacy system. Capture her institutional knowledge before she's gone.",
    urgency: "urgent",
    difficulty: "operative",
    risk: "low",
    department: "knowledge",
    requiredSkillTags: ["Institutional Memory", "Technical Writing", "Pattern Recognition", "Developer Experience"],
    suggestedAgentIds: ["agent-history", "agent-docs", "agent-researcher", "agent-diagrams"],
    minSquadSize: 1,
    maxSquadSize: 3,
    creditCost: 15,
    estimatedDuration: "4 hours",
    decisions: [
      {
        id: "kp-d1",
        phase: 1,
        prompt: "The engineer has 2 weeks. How do you structure the knowledge capture?",
        context: "Option A: Interview-led. Option B: Documentation-led — she writes, we structure. Option C: Pair programming sessions recorded.",
        options: [
          {
            id: "kp-d1-a",
            text: "Interview-led: Historian and Docs interview her across 6 structured sessions.",
            consequence: "Rich narrative knowledge. Some tacit knowledge stays verbal.",
            outcomeId: "kp-success-narrative",
          },
          {
            id: "kp-d1-b",
            text: "Documentation-led: She writes, we structure and expand.",
            consequence: "Technical depth. She hates writing docs and rushes the last 30%.",
            outcomeId: "kp-partial",
          },
          {
            id: "kp-d1-c",
            text: "Pair sessions: She codes, we observe, Diagrams documents the patterns in real time.",
            consequence: "Best for capturing tacit knowledge. Requires full-time engagement from both sides.",
            outcomeId: "kp-success-deep",
          },
        ],
      },
    ],
    outcomes: [
      {
        id: "kp-success-narrative",
        title: "Knowledge: Preserved",
        description: "The institutional knowledge is documented, indexed, and searchable. The client's team can operate the system independently.",
        creditReward: 320,
        xpReward: 160,
        trustDeltas: { "agent-history": 14, "agent-docs": 12 },
        departmentLoadDeltas: { knowledge: -8 },
        success: true,
      },
      {
        id: "kp-success-deep",
        title: "Knowledge: Mapped",
        description: "The tacit knowledge was fully captured through real-time observation. The documentation includes decision trees and failure mode maps no one knew existed.",
        creditReward: 440,
        xpReward: 220,
        trustDeltas: { "agent-history": 18, "agent-diagrams": 14, "agent-docs": 10 },
        departmentLoadDeltas: { knowledge: -12 },
        storyFlagSet: "knowledge_preserved",
        success: true,
      },
      {
        id: "kp-partial",
        title: "Knowledge: Partial",
        description: "70% of the knowledge was captured. The remaining 30% will have to be reconstructed through careful code reading.",
        creditReward: 180,
        xpReward: 90,
        trustDeltas: { "agent-docs": 5 },
        departmentLoadDeltas: { knowledge: -5 },
        success: true,
      },
    ],
    synergies: [
      { agents: ["agent-history", "agent-docs"], bonus: 20, description: "Memory and documentation — the perfect preservation team" },
      { agents: ["agent-history", "agent-diagrams"], bonus: 15, description: "Narrative + visual maps make knowledge truly transferable" },
    ],
    rivalries: [],
  },
  {
    id: "op-010",
    title: "OPERATION: Multi-Agent Constellation",
    brief: "The Agency's most complex operation to date: orchestrate all six departments simultaneously on a mission-critical enterprise transformation. 19 agents. 6 workstreams. One chance to get it right.",
    urgency: "critical",
    difficulty: "commander",
    risk: "critical",
    department: "command",
    requiredSkillTags: ["Strategic Planning", "Workflow Design", "Risk Assessment", "Agent Composition", "Mission Framing"],
    suggestedAgentIds: ["agent-pilot", "agent-orchestrator", "agent-co-pilot", "agent-architect", "agent-security"],
    minSquadSize: 3,
    maxSquadSize: 5,
    creditCost: 200,
    estimatedDuration: "12 hours",
    unlockRequirement: { minRank: 4, storyFlag: "first_client_secured" },
    decisions: [
      {
        id: "mac-d1",
        phase: 1,
        prompt: "Six departments. Six workstreams. Three of them have dependencies on each other. How do you sequence?",
        context: "Engineering → Design (needs architecture before UI). Security → Engineering (needs threat model before code). Knowledge → Everyone (needs context to document).",
        options: [
          {
            id: "mac-d1-a",
            text: "Sequential phases: Command sets strategy, then Engineering, then Security review, then Design, then Knowledge.",
            consequence: "Clean and predictable. Timeline is 20% longer but risk is low.",
            outcomeId: "mac-success-systematic",
          },
          {
            id: "mac-d1-b",
            text: "Parallel workstreams with explicit dependency gates. Orchestrator manages handoffs.",
            consequence: "Faster but requires perfect handoff execution. Three gates have to fire correctly.",
            outcomeId: "mac-success-optimal",
          },
        ],
      },
      {
        id: "mac-d2",
        phase: 2,
        prompt: "Three hours in, the Engineering and Design workstreams are in conflict over component architecture. The client is watching.",
        context: "Letting it play out risks visible disorganization. Intervening too early stifles the best outcome.",
        options: [
          {
            id: "mac-d2-a",
            text: "Pilot intervenes. 30-minute sync. Orchestrator documents the resolution for all streams.",
            consequence: "The conflict resolves cleanly. The client sees decisive leadership.",
            outcomeId: "mac-success-optimal",
          },
          {
            id: "mac-d2-b",
            text: "Let Impeccable and Architect work it out. Trust the agents.",
            consequence: "They resolve it in 2 hours. The solution is better than anything Pilot would have mandated.",
            outcomeId: "mac-success-systematic",
          },
        ],
      },
      {
        id: "mac-d3",
        phase: 3,
        prompt: "Final hour. Security flags a critical issue in the architecture. Fixing it delays delivery by 6 hours. The client has a board meeting in 3.",
        context: "Deliver on time with a known risk, or delay and deliver clean?",
        options: [
          {
            id: "mac-d3-a",
            text: "Present findings to the client. Recommend delay. Their board will understand.",
            consequence: "The client delays the board meeting by one day. They thank the Agency for the integrity.",
            outcomeId: "mac-success-optimal",
          },
          {
            id: "mac-d3-b",
            text: "Ship on time. Document the security issue. Commit to a patch within 48 hours.",
            consequence: "The board meeting happens. The security issue is found 3 weeks later by a researcher.",
            outcomeId: "mac-success-systematic",
          },
        ],
      },
    ],
    outcomes: [
      {
        id: "mac-success-optimal",
        title: "Constellation: Flawless",
        description: "The most complex operation in Agency history, executed perfectly. All six departments delivered. The client's transformation is underway. The Agency's legend grows.",
        creditReward: 2000,
        xpReward: 1000,
        trustDeltas: { "agent-pilot": 25, "agent-orchestrator": 22, "agent-co-pilot": 15, "agent-architect": 18, "agent-security": 18 },
        departmentLoadDeltas: { command: -20, engineering: -15, design: -12, quality: -10, security: -15, knowledge: -10 },
        storyFlagSet: "constellation_complete",
        success: true,
      },
      {
        id: "mac-success-systematic",
        title: "Constellation: Delivered",
        description: "The operation succeeded. Some compromises were made, but the transformation is on track. The Agency has demonstrated enterprise-grade capability.",
        creditReward: 1200,
        xpReward: 600,
        trustDeltas: { "agent-pilot": 15, "agent-orchestrator": 12, "agent-architect": 10, "agent-security": 8 },
        departmentLoadDeltas: { command: -15, engineering: -10, security: -10 },
        storyFlagSet: "constellation_complete",
        success: true,
      },
    ],
    synergies: [
      { agents: ["agent-pilot", "agent-orchestrator"], bonus: 30, description: "The Command duo in perfect formation" },
      { agents: ["agent-pilot", "agent-co-pilot"], bonus: 20, description: "Strategic lead + tactical support — unstoppable" },
      { agents: ["agent-architect", "agent-security"], bonus: 18, description: "Security-aware architecture" },
      { agents: ["agent-orchestrator", "agent-co-pilot"], bonus: 15, description: "Coordination and context tracking complement each other" },
    ],
    rivalries: [],
  },
];
