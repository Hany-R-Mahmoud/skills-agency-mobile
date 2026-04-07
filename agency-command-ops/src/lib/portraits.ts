const PORTRAIT_MAP: Record<string, string> = {
  "agent-co-pilot": new URL("../assets/portraits/agent-co-pilot.png", import.meta.url).href,
  "agent-pilot": new URL("../assets/portraits/agent-pilot.png", import.meta.url).href,
  "agent-orchestrator": new URL("../assets/portraits/agent-orchestrator.png", import.meta.url).href,
  "agent-implementer": new URL("../assets/portraits/agent-implementer.png", import.meta.url).href,
  "agent-architect": new URL("../assets/portraits/agent-architect.png", import.meta.url).href,
  "agent-data-ai": new URL("../assets/portraits/agent-data-ai.png", import.meta.url).href,
  "agent-performance": new URL("../assets/portraits/agent-performance.png", import.meta.url).href,
  "agent-impeccable": new URL("../assets/portraits/agent-impeccable.png", import.meta.url).href,
  "agent-stitch": new URL("../assets/portraits/agent-stitch.png", import.meta.url).href,
  "agent-diagrams": new URL("../assets/portraits/agent-diagrams.png", import.meta.url).href,
  "agent-composer": new URL("../assets/portraits/agent-composer.png", import.meta.url).href,
  "agent-reviewer": new URL("../assets/portraits/agent-reviewer.png", import.meta.url).href,
  "agent-tester": new URL("../assets/portraits/agent-tester.png", import.meta.url).href,
  "agent-debugging": new URL("../assets/portraits/agent-debugging.png", import.meta.url).href,
  "agent-security": new URL("../assets/portraits/agent-security.png", import.meta.url).href,
  "agent-ops": new URL("../assets/portraits/agent-ops.png", import.meta.url).href,
  "agent-docs": new URL("../assets/portraits/agent-docs.png", import.meta.url).href,
  "agent-history": new URL("../assets/portraits/agent-history.png", import.meta.url).href,
  "agent-researcher": new URL("../assets/portraits/agent-researcher.png", import.meta.url).href,
};

export function getPortrait(agentId: string): string | undefined {
  return PORTRAIT_MAP[agentId];
}

export const HQ_HERO = new URL("../assets/hq-hero.png", import.meta.url).href;
