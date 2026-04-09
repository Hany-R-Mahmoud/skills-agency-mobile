export type AgentStatus = "online" | "standby" | "offline";
export type DepartmentAccent = "cyan" | "amber" | "coral" | "green" | "purple" | "gold";

export interface Department {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  accent: DepartmentAccent;
  agentCount: number;
  onlineCount: number;
}

export interface AgentInvocation {
  label: string;
  command: string;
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
  relatedAgents: string[];
}

export interface SkillsData {
  meta: {
    product: string;
    version: string;
    lastUpdated: string;
    totalAgents: number;
    totalDepartments: number;
  };
  departments: Department[];
  agents: Agent[];
}
