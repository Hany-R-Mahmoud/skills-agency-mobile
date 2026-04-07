export type DepartmentAccent = "cyan" | "amber" | "coral" | "green" | "purple" | "gold";

export interface BaseDepartment {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  accent: DepartmentAccent;
  specialization: string;
}

export const DEPARTMENTS: BaseDepartment[] = [
  {
    slug: "command",
    name: "Command Center",
    tagline: "Frame tasks. Coordinate agents. Route work.",
    description: "The operational hub that keeps every mission aligned and on target.",
    accent: "cyan",
    specialization: "coordination",
  },
  {
    slug: "engineering",
    name: "Engineering & Systems",
    tagline: "Build. Architect. Optimize. Ship.",
    description: "The technical backbone that turns ideas into production-ready systems.",
    accent: "amber",
    specialization: "implementation",
  },
  {
    slug: "design",
    name: "Product & Design",
    tagline: "Craft the feel. Define the flow. Ship beautiful.",
    description: "The creative and product layer that turns systems into experiences.",
    accent: "coral",
    specialization: "design",
  },
  {
    slug: "quality",
    name: "Ops & Quality",
    tagline: "Review. Verify. Debug. Release with confidence.",
    description: "The quality gate that protects production from risk.",
    accent: "green",
    specialization: "verification",
  },
  {
    slug: "security",
    name: "Security & Platform",
    tagline: "Guard the perimeter. Control the blast radius.",
    description: "The defensive layer that keeps systems hardened and operations reliable.",
    accent: "purple",
    specialization: "security",
  },
  {
    slug: "knowledge",
    name: "Research & Continuity",
    tagline: "Document. Research. Preserve institutional memory.",
    description: "The knowledge layer that ensures nothing is lost and everything is findable.",
    accent: "gold",
    specialization: "intelligence",
  },
];

export const DEPARTMENTS_BY_SLUG = Object.fromEntries(DEPARTMENTS.map((d) => [d.slug, d]));

export const ACCENT: Record<DepartmentAccent, string> = {
  cyan: "#00D4FF",
  amber: "#F5A623",
  coral: "#FF6B6B",
  green: "#4CAF82",
  purple: "#B07FD4",
  gold: "#D4A017",
};
