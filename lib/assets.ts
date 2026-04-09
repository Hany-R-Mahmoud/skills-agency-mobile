import type { DepartmentAccent } from "./types";

/**
 * Central asset resolution layer for The Agency mobile app.
 *
 * Priority order:
 * 1. Local bundled PNG assets (generated, reliable, offline)
 * 2. Remote CDN URL (if explicitly provided and not an unresolvable placeholder)
 * 3. Null (caller shows branded fallback)
 */

// ─── Local Portrait Registry ───────────────────────────────────────────────

const PORTRAIT_ASSETS: Record<string, ReturnType<typeof require>> = {
  "agent-co-pilot": require("@/assets/images/portraits/agent-co-pilot.png"),
  "agent-pilot": require("@/assets/images/portraits/agent-pilot.png"),
  "agent-orchestrator": require("@/assets/images/portraits/agent-orchestrator.png"),
  "agent-implementer": require("@/assets/images/portraits/agent-implementer.png"),
  "agent-architect": require("@/assets/images/portraits/agent-architect.png"),
  "agent-data-ai": require("@/assets/images/portraits/agent-data-ai.png"),
  "agent-performance": require("@/assets/images/portraits/agent-performance.png"),
  "agent-impeccable": require("@/assets/images/portraits/agent-impeccable.png"),
  "agent-stitch": require("@/assets/images/portraits/agent-stitch.png"),
  "agent-diagrams": require("@/assets/images/portraits/agent-diagrams.png"),
  "agent-composer": require("@/assets/images/portraits/agent-composer.png"),
  "agent-reviewer": require("@/assets/images/portraits/agent-reviewer.png"),
  "agent-tester": require("@/assets/images/portraits/agent-tester.png"),
  "agent-debugging": require("@/assets/images/portraits/agent-debugging.png"),
  "agent-security": require("@/assets/images/portraits/agent-security.png"),
  "agent-ops": require("@/assets/images/portraits/agent-ops.png"),
  "agent-docs": require("@/assets/images/portraits/agent-docs.png"),
  "agent-history": require("@/assets/images/portraits/agent-history.png"),
  "agent-researcher": require("@/assets/images/portraits/agent-researcher.png"),
};

// ─── Local Department Hero Registry ────────────────────────────────────────

const DEPARTMENT_HEROES: Record<string, ReturnType<typeof require>> = {
  command: require("@/assets/images/departments/command-hero.png"),
  engineering: require("@/assets/images/departments/engineering-hero.png"),
  design: require("@/assets/images/departments/design-hero.png"),
  quality: require("@/assets/images/departments/quality-hero.png"),
  security: require("@/assets/images/departments/security-hero.png"),
  knowledge: require("@/assets/images/departments/knowledge-hero.png"),
};

// ─── HQ Hero ────────────────────────────────────────────────────────────────

export const HQ_HERO = require("@/assets/images/hq-hero.png");

// ─── Accent Colors for fallback rendering ───────────────────────────────────

const ACCENT_HEX: Record<DepartmentAccent, string> = {
  cyan: "#00D4FF",
  amber: "#F5A623",
  coral: "#FF6B6B",
  green: "#4CAF82",
  purple: "#9B59B6",
  gold: "#D4A017",
};

// ─── Resolution Functions ────────────────────────────────────────────────────

/**
 * Returns the local bundled source for an agent portrait.
 * Falls back to null if not found.
 */
export function getPortraitSource(agentId: string): ReturnType<typeof require> | null {
  return PORTRAIT_ASSETS[agentId] ?? null;
}

/**
 * Returns the local bundled source for a department hero image.
 * Falls back to null if not found.
 */
export function getDepartmentHeroSource(slug: string): ReturnType<typeof require> | null {
  return DEPARTMENT_HEROES[slug] ?? null;
}

/**
 * Returns the accent hex color for a department.
 * Used for branded fallback states.
 */
export function getDepartmentAccentHex(accent: DepartmentAccent): string {
  return ACCENT_HEX[accent];
}

/**
 * Returns true if a URL string is a real remote URL (not a placeholder).
 * Filters out the ik.imagekit.io demo/placeholder URLs used in JSON.
 */
export function isValidRemoteUrl(url: string | undefined): boolean {
  if (!url) return false;
  if (url.includes("ik.imagekit.io/theagency")) return false; // demo placeholders
  return url.startsWith("http://") || url.startsWith("https://");
}
