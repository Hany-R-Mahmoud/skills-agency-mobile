import rawSkillsData from "../../../mobile/data/skills.json";
import type { Agent, Department, SkillsData } from "./types";

const skillsData = rawSkillsData as SkillsData;

export const productMeta = skillsData.meta;
export const departments = skillsData.departments as Department[];
export const agents = skillsData.agents as Agent[];

export function findDepartment(slug: string): Department | undefined {
  return departments.find((department) => department.slug === slug);
}

export function findAgent(id: string): Agent | undefined {
  return agents.find((agent) => agent.id === id);
}

export function searchAgents(query: string, department: string): Agent[] {
  const normalizedQuery = query.trim().toLowerCase();

  return agents.filter((agent) => {
    const matchesDepartment = department === "all" || agent.department === department;
    if (!matchesDepartment) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    return (
      agent.name.toLowerCase().includes(normalizedQuery) ||
      agent.codename.toLowerCase().includes(normalizedQuery) ||
      agent.role.toLowerCase().includes(normalizedQuery) ||
      agent.skills.some((skill) => skill.toLowerCase().includes(normalizedQuery))
    );
  });
}

export const accentColors: Record<Department["accent"], string> = {
  cyan: "#00D4FF",
  amber: "#F5A623",
  coral: "#FF6B6B",
  green: "#4CAF82",
  purple: "#B07FD4",
  gold: "#D4A017",
};
