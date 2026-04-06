export type AgentStatus = "online" | "standby" | "offline";
export type SystemStatus = "operational" | "degraded" | "offline";
export type DepartmentAccent = "cyan" | "amber" | "coral" | "green" | "purple" | "gold";

export interface DepartmentMetric {
  label: string;
  value: string;
  unit: string;
}

export interface FeedItem {
  id: string;
  text: string;
  time: string;
}

export interface SystemItem {
  label: string;
  status: SystemStatus;
}

export interface Department {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  accent: DepartmentAccent;
  agentCount: number;
  onlineCount: number;
  heroImage: string;
  metrics: DepartmentMetric[];
  feed: FeedItem[];
  systems: SystemItem[];
  downloadUrl: string;
}

export interface AgentInvocation {
  label: string;
  command: string;
}

export interface AgentPlaybook {
  title: string;
  description: string;
}

export interface AgentAchievement {
  title: string;
  description: string;
}

export interface Agent {
  id: string;
  name: string;
  codename: string;
  department: string;
  role: string;
  status: AgentStatus;
  voiceLine: string;
  about: string;
  portraitUrl: string;
  downloadUrl: string;
  skills: string[];
  bestUsedWhen: string[];
  invocations: AgentInvocation[];
  playbooks: AgentPlaybook[];
  achievements: AgentAchievement[];
  relatedAgents: string[];
}

export interface DownloadPack {
  label: string;
  description: string;
  url: string;
  size: string;
}

export interface SiteStats {
  totalAgents: number;
  totalDepartments: number;
  totalPlaybooks: number;
  onlineAgents: number;
  version: string;
  lastUpdated: string;
}
