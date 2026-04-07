import { useGameStore } from "../store/gameStore";
import type { DepartmentState, AgentState, CompletedOp } from "../store/types";
import { DEPARTMENTS, DEPARTMENTS_BY_SLUG, ACCENT } from "../data/departments";
import { AGENTS_BY_DEPT } from "../data/agents";
import { OPERATIONS } from "../data/operations";
import { C, hexAlpha } from "../lib/colors";
import { MonoLabel } from "../components/MonoLabel";
import { PortraitCard } from "../components/PortraitCard";
import { ProgressBar } from "../components/ProgressBar";
import { GlassCard } from "../components/GlassCard";

interface DepartmentViewProps {
  departmentSlug?: string;
  onNavigate: (screen: string, params?: Record<string, string>) => void;
  onBack?: () => void;
}

function DeptCard({
  dept,
  deptState,
  agents: agentStates,
  recentOps,
  onNavigate,
}: {
  dept: (typeof DEPARTMENTS)[0];
  deptState: DepartmentState;
  agents: Record<string, AgentState>;
  recentOps: Array<{ op: typeof OPERATIONS[0]; completed: CompletedOp }>;
  onNavigate: (screen: string, params?: Record<string, string>) => void;
}) {
  const accentColor = ACCENT[dept.accent];
  const agentsInDept = AGENTS_BY_DEPT[dept.slug] ?? [];
  const avgTrust = agentsInDept.length > 0
    ? Math.round(agentsInDept.reduce((acc, a) => acc + (agentStates[a.id]?.trustScore ?? 0), 0) / agentsInDept.length)
    : 0;

  return (
    <GlassCard accentColor={accentColor} style={{ padding: 16, marginBottom: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
        <div>
          <MonoLabel color={accentColor} size={9}>{dept.slug.toUpperCase()}</MonoLabel>
          <h2 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 17, color: C.text, margin: "2px 0 2px" }}>
            {dept.name}
          </h2>
          <p style={{ fontFamily: "Manrope, sans-serif", fontSize: 11, color: C.textMuted, margin: 0, fontStyle: "italic" }}>
            {dept.tagline}
          </p>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 18, color: accentColor, fontWeight: 700 }}>
            {deptState.morale}%
          </div>
          <MonoLabel color={C.textMuted} size={8}>MORALE</MonoLabel>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 12 }}>
        <div>
          <MonoLabel color={C.textMuted} size={8}>LOAD</MonoLabel>
          <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 12, color: deptState.load > 80 ? C.red : accentColor }}>
            {deptState.load}%
          </div>
        </div>
        <div>
          <MonoLabel color={C.textMuted} size={8}>CAPACITY</MonoLabel>
          <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 12, color: C.text }}>
            {deptState.capacity}
          </div>
        </div>
        <div>
          <MonoLabel color={C.textMuted} size={8}>AVG TRUST</MonoLabel>
          <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 12, color: C.gold }}>
            {avgTrust}
          </div>
        </div>
      </div>

      <ProgressBar value={deptState.load} max={deptState.capacity} color={accentColor} height={3} label="Department Load" />
      <div style={{ marginTop: 8 }}>
        <ProgressBar value={deptState.morale} color={C.green} height={3} label="Morale" />
      </div>

      <div style={{ marginTop: 12, display: "flex", gap: 8, flexWrap: "wrap" }}>
        {agentsInDept.slice(0, 6).map((agent) => (
          <PortraitCard
            key={agent.id}
            agentId={agent.id}
            size={40}
            accent={dept.accent}
            trustScore={agentStates[agent.id]?.trustScore}
            onClick={() => onNavigate("agent-detail", { agentId: agent.id })}
          />
        ))}
        {agentsInDept.length > 6 && (
          <div style={{ width: 40, height: 40, borderRadius: 2, background: hexAlpha(accentColor, 0.1), border: `1px solid ${hexAlpha(accentColor, 0.3)}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <MonoLabel color={accentColor} size={9}>+{agentsInDept.length - 6}</MonoLabel>
          </div>
        )}
      </div>

      {recentOps.length > 0 && (
        <div style={{ marginTop: 12 }}>
          <MonoLabel color={C.textMuted} size={8} style={{ display: "block", marginBottom: 6 }}>
            RECENT OPERATIONS
          </MonoLabel>
          <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
            {recentOps.map(({ op, completed }) => (
              <div
                key={completed.timestamp}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "5px 8px",
                  background: hexAlpha(accentColor, 0.05),
                  border: `1px solid ${hexAlpha(accentColor, 0.1)}`,
                  borderRadius: 2,
                }}
              >
                <MonoLabel color={C.textSec} size={8}>{op.title.replace("OPERATION: ", "")}</MonoLabel>
                <MonoLabel color={C.gold} size={8}>+{completed.creditsEarned}cr</MonoLabel>
              </div>
            ))}
          </div>
        </div>
      )}
    </GlassCard>
  );
}

export function DepartmentView({ departmentSlug, onNavigate, onBack }: DepartmentViewProps) {
  const { agents, departments, player } = useGameStore();

  const depts = departmentSlug
    ? DEPARTMENTS.filter((d) => d.slug === departmentSlug)
    : DEPARTMENTS;

  function getRecentOpsForDept(deptSlug: string) {
    return player.opHistory
      .filter((completed) => {
        const op = OPERATIONS.find((o) => o.id === completed.operationId);
        return op?.department === deptSlug;
      })
      .slice(-3)
      .reverse()
      .map((completed) => ({
        op: OPERATIONS.find((o) => o.id === completed.operationId)!,
        completed,
      }))
      .filter((item) => !!item.op);
  }

  return (
    <div style={{ flex: 1, overflowY: "auto", background: C.bg }}>
      <div style={{ padding: "20px 16px 12px", display: "flex", alignItems: "center", gap: 12 }}>
        {onBack && (
          <button
            onClick={onBack}
            style={{
              background: hexAlpha(C.bg, 0.8),
              border: `1px solid ${C.border}`,
              borderRadius: 2,
              color: C.text,
              fontFamily: "JetBrains Mono, monospace",
              fontSize: 9,
              padding: "4px 8px",
              cursor: "pointer",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            ← Back
          </button>
        )}
        <div>
          <MonoLabel color={C.cyan} size={9}>DEPARTMENT MANAGEMENT</MonoLabel>
          <h1 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 22, color: C.text, margin: "2px 0 0" }}>
            {departmentSlug ? DEPARTMENTS_BY_SLUG[departmentSlug]?.name : "All Departments"}
          </h1>
        </div>
      </div>

      <div style={{ padding: "0 16px 24px" }}>
        {depts.map((dept) => {
          const deptState = departments[dept.slug];
          if (!deptState) return null;
          return (
            <DeptCard
              key={dept.slug}
              dept={dept}
              deptState={deptState}
              agents={agents}
              recentOps={getRecentOpsForDept(dept.slug)}
              onNavigate={onNavigate}
            />
          );
        })}
      </div>
    </div>
  );
}
