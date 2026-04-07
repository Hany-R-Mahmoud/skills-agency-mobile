import { useState } from "react";
import { useGameStore } from "../store/gameStore";
import { AGENTS } from "../data/agents";
import { DEPARTMENTS_BY_SLUG, ACCENT } from "../data/departments";
import { C, hexAlpha } from "../lib/colors";
import { MonoLabel } from "../components/MonoLabel";
import { PortraitCard } from "../components/PortraitCard";
import { ProgressBar } from "../components/ProgressBar";
import { GlassCard } from "../components/GlassCard";

interface AgentRosterProps {
  onNavigate: (screen: string, params?: Record<string, string>) => void;
}

export function AgentRoster({ onNavigate }: AgentRosterProps) {
  const { agents } = useGameStore();
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const depts = ["all", "command", "engineering", "design", "quality", "security", "knowledge"];

  const filtered = AGENTS.filter((a) => {
    if (filter !== "all" && a.department !== filter) return false;
    if (search && !a.name.toLowerCase().includes(search.toLowerCase()) && !a.codename.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div style={{ flex: 1, overflowY: "auto", background: C.bg }}>
      <div style={{ padding: "20px 16px 12px" }}>
        <MonoLabel color={C.cyan} size={9}>AGENT ROSTER</MonoLabel>
        <h1 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 22, color: C.text, margin: "4px 0 0" }}>
          19 Agents · 6 Departments
        </h1>
      </div>

      <div style={{ padding: "0 16px 12px" }}>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search agents..."
          style={{
            width: "100%",
            padding: "10px 14px",
            background: C.bgLift,
            border: `1px solid ${hexAlpha(C.cyan, 0.2)}`,
            borderRadius: 2,
            color: C.text,
            fontFamily: "Manrope, sans-serif",
            fontSize: 13,
            outline: "none",
            boxSizing: "border-box",
          }}
        />
      </div>

      <div style={{ display: "flex", gap: 6, padding: "0 16px 16px", overflowX: "auto" }}>
        {depts.map((dept) => {
          const deptInfo = dept === "all" ? null : DEPARTMENTS_BY_SLUG[dept];
          const accentColor = deptInfo ? ACCENT[deptInfo.accent] : C.cyan;
          const isActive = filter === dept;
          return (
            <button
              key={dept}
              onClick={() => setFilter(dept)}
              style={{
                padding: "4px 10px",
                borderRadius: 2,
                border: `1px solid ${isActive ? accentColor : hexAlpha(accentColor, 0.3)}`,
                background: isActive ? hexAlpha(accentColor, 0.15) : "transparent",
                color: isActive ? accentColor : C.textMuted,
                fontFamily: "JetBrains Mono, monospace",
                fontSize: 9,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              {dept === "all" ? "ALL" : dept.slice(0, 4).toUpperCase()}
            </button>
          );
        })}
      </div>

      <div style={{ padding: "0 16px 24px", display: "flex", flexDirection: "column", gap: 8 }}>
        {filtered.map((agent) => {
          const agentState = agents[agent.id];
          const dept = DEPARTMENTS_BY_SLUG[agent.department];
          const accentColor = dept ? ACCENT[dept.accent] : C.cyan;
          if (!agentState) return null;

          return (
            <GlassCard
              key={agent.id}
              accentColor={accentColor}
              style={{ padding: 12 }}
              onClick={() => onNavigate("agent-detail", { agentId: agent.id })}
            >
              <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                <PortraitCard
                  agentId={agent.id}
                  size={52}
                  accent={dept?.accent}
                  level={agentState.level}
                  trustScore={agentState.trustScore}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div>
                      <div style={{ fontFamily: "Manrope, sans-serif", fontWeight: 600, fontSize: 14, color: C.text }}>
                        {agent.name}
                      </div>
                      <MonoLabel color={accentColor} size={8}>{agent.codename}</MonoLabel>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <MonoLabel color={C.textMuted} size={8}>TRUST</MonoLabel>
                      <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: accentColor }}>
                        {agentState.trustScore}
                      </div>
                    </div>
                  </div>
                  <p style={{ fontFamily: "Manrope, sans-serif", fontSize: 11, color: C.textMuted, margin: "4px 0 8px", lineHeight: 1.4 }}>
                    {agent.role}
                  </p>
                  <ProgressBar
                    value={agentState.xp}
                    max={agentState.xpToNext}
                    color={accentColor}
                    height={3}
                  />
                </div>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
}
