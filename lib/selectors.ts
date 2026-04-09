import skillsData from "@/data/skills.json";
import type { Agent, Department, SiteStats, DepartmentAccent } from "./types";

const agents = skillsData.agents as Agent[];
const departments = skillsData.departments as Department[];
const LEGACY_DOWNLOAD_ORIGIN = "https://theagency.replit.app";
const LIVE_DOWNLOAD_ORIGIN = "https://skills-agency.vercel.app";

export function resolveDownloadUrl(url: string): string {
  if (!url) return url;
  return url.startsWith(LEGACY_DOWNLOAD_ORIGIN)
    ? url.replace(LEGACY_DOWNLOAD_ORIGIN, LIVE_DOWNLOAD_ORIGIN)
    : url;
}

export function getAllDepartments(): Department[] {
  return departments;
}

export function getDepartmentBySlug(slug: string): Department | undefined {
  return departments.find((d) => d.slug === slug);
}

export function getAllAgents(): Agent[] {
  return agents;
}

export function getAgentById(id: string): Agent | undefined {
  return agents.find((a) => a.id === id);
}

export function getAgentsByDepartment(slug: string): Agent[] {
  return agents.filter((a) => a.department === slug);
}

export function getRelatedAgents(agentId: string): Agent[] {
  const agent = getAgentById(agentId);
  if (!agent) return [];
  return agent.relatedAgents
    .map((id) => getAgentById(id))
    .filter((a): a is Agent => a !== undefined);
}

export function getSiteStats(): SiteStats {
  const totalPlaybooks = agents.reduce((sum, a) => sum + a.playbooks.length, 0);
  const onlineAgents = agents.filter((a) => a.status === "online").length;
  return {
    totalAgents: agents.length,
    totalDepartments: departments.length,
    totalPlaybooks,
    onlineAgents,
    version: skillsData.meta.version,
    lastUpdated: skillsData.meta.lastUpdated,
  };
}

export function searchAgents(
  query: string,
  departmentFilter?: string,
  statusFilter?: string
): Agent[] {
  const q = query.toLowerCase().trim();
  return agents.filter((agent) => {
    const matchesSearch =
      !q ||
      agent.name.toLowerCase().includes(q) ||
      agent.codename.toLowerCase().includes(q) ||
      agent.role.toLowerCase().includes(q) ||
      agent.department.toLowerCase().includes(q) ||
      agent.skills.some((s) => s.toLowerCase().includes(q)) ||
      agent.playbooks.some((p) => p.title.toLowerCase().includes(q));
    const matchesDept = !departmentFilter || agent.department === departmentFilter;
    const matchesStatus = !statusFilter || agent.status === statusFilter;
    return matchesSearch && matchesDept && matchesStatus;
  });
}

export function getDepartmentDownloads() {
  return departments.map((d) => ({
    label: `${d.name} Pack`,
    description: `${d.agentCount} agents, playbooks, and invocation library`,
    url: resolveDownloadUrl(d.downloadUrl),
    size: "~480 KB",
    slug: d.slug,
    accent: d.accent,
  }));
}

export function getAgentDownloads() {
  return agents.map((a) => ({
    label: a.name,
    description: a.role,
    url: resolveDownloadUrl(a.downloadUrl),
    agentId: a.id,
    department: a.department,
    codename: a.codename,
  }));
}

export const ACCENT_COLORS: Record<DepartmentAccent, string> = {
  cyan: "#00D4FF",
  amber: "#F5A623",
  coral: "#FF6B6B",
  green: "#4CAF82",
  purple: "#9B59B6",
  gold: "#D4A017",
};
