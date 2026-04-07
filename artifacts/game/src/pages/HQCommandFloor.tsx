import { useGameStore } from "../store/gameStore";
import { DEPARTMENTS, ACCENT } from "../data/departments";
import { AGENTS_BY_DEPT } from "../data/agents";
import { C, hexAlpha } from "../lib/colors";
import { HQ_HERO } from "../lib/portraits";
import { MonoLabel } from "../components/MonoLabel";
import { StatusPip } from "../components/StatusPip";
import { ProgressBar } from "../components/ProgressBar";
import { GlassCard } from "../components/GlassCard";

interface HQCommandFloorProps {
  onNavigate: (screen: string) => void;
}

const TICKER_ITEMS = [
  "OPERATION: First Contact — STANDBY",
  "Command Center — 3 agents online",
  "Engineering & Systems — 4 agents online",
  "Security & Platform — all systems nominal",
  "Research & Continuity — knowledge graph updated",
  "Threat monitor — no active alerts",
  "Agency credits — operational",
];

export function HQCommandFloor({ onNavigate }: HQCommandFloorProps) {
  const { player, agents, departments, availableOperationIds, activeOperation } = useGameStore();

  const totalAgents = Object.values(agents).length;
  const onlineAgents = Object.values(agents).filter((a) => a.unlocked).length;

  const avgMorale = Math.round(
    Object.values(departments).reduce((acc, d) => acc + d.morale, 0) / Object.values(departments).length,
  );

  return (
    <div style={{ flex: 1, overflowY: "auto", background: C.bg }}>
      <div
        style={{
          position: "relative",
          height: 220,
          overflow: "hidden",
        }}
      >
        <img
          src={HQ_HERO}
          alt="HQ"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(to bottom, ${hexAlpha(C.bg, 0.4)}, ${C.bg})`,
          }}
        />
        <div style={{ position: "absolute", bottom: 16, left: 16, right: 16 }}>
          <MonoLabel color={C.cyan} size={9}>
            THE AGENCY — COMMAND OPS
          </MonoLabel>
          <h1
            style={{
              fontFamily: "Syne, sans-serif",
              fontWeight: 700,
              fontSize: 26,
              color: C.text,
              margin: "4px 0 2px",
            }}
          >
            HQ Command Floor
          </h1>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <StatusPip status="online" size={6} />
            <MonoLabel color={C.green} size={9}>
              {player.rankTitle} · {player.name}
            </MonoLabel>
          </div>
        </div>
      </div>

      <div
        style={{
          background: hexAlpha(C.cyan, 0.06),
          borderTop: `1px solid ${hexAlpha(C.cyan, 0.2)}`,
          borderBottom: `1px solid ${hexAlpha(C.cyan, 0.2)}`,
          padding: "8px 16px",
          overflow: "hidden",
          whiteSpace: "nowrap",
        }}
      >
        <MonoLabel color={hexAlpha(C.cyan, 0.7)} size={9}>
          {TICKER_ITEMS.join("   ·   ")}
        </MonoLabel>
      </div>

      <div style={{ padding: 16 }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 8,
            marginBottom: 20,
          }}
        >
          <GlassCard
            accentColor={C.cyan}
            style={{ padding: "12px", textAlign: "center" }}
          >
            <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 22, color: C.cyan }}>
              {player.credits}
            </div>
            <MonoLabel color={C.textMuted} size={8}>OPS CREDITS</MonoLabel>
          </GlassCard>
          <GlassCard
            accentColor={C.amber}
            style={{ padding: "12px", textAlign: "center" }}
          >
            <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 22, color: C.amber }}>
              {player.totalOpsCompleted}
            </div>
            <MonoLabel color={C.textMuted} size={8}>OPS DONE</MonoLabel>
          </GlassCard>
          <GlassCard
            accentColor={C.green}
            style={{ padding: "12px", textAlign: "center" }}
          >
            <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 22, color: C.green }}>
              {avgMorale}%
            </div>
            <MonoLabel color={C.textMuted} size={8}>AVG MORALE</MonoLabel>
          </GlassCard>
        </div>

        {activeOperation && (
          <GlassCard
            accentColor={C.amber}
            style={{ padding: 16, marginBottom: 20 }}
            onClick={() => onNavigate("resolution")}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <StatusPip status="active" size={8} />
              <MonoLabel color={C.amber} size={9}>ACTIVE OPERATION</MonoLabel>
            </div>
            <p style={{ fontFamily: "Manrope, sans-serif", fontSize: 13, color: C.text, marginTop: 6, marginBottom: 0 }}>
              Operation in progress — tap to continue
            </p>
          </GlassCard>
        )}

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <h2 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 16, color: C.text, margin: 0 }}>
            Department Status
          </h2>
          <button
            onClick={() => onNavigate("departments")}
            style={{ background: "none", border: "none", color: C.cyan, fontFamily: "JetBrains Mono, monospace", fontSize: 9, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.08em" }}
          >
            View All →
          </button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 20 }}>
          {DEPARTMENTS.map((dept) => {
            const deptState = departments[dept.slug];
            const accentColor = ACCENT[dept.accent];
            const agentsInDept = AGENTS_BY_DEPT[dept.slug] ?? [];
            if (!deptState) return null;

            return (
              <GlassCard
                key={dept.slug}
                accentColor={accentColor}
                style={{ padding: 12 }}
                onClick={() => onNavigate(`department-${dept.slug}`)}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                  <div>
                    <div style={{ fontFamily: "Manrope, sans-serif", fontWeight: 600, fontSize: 13, color: C.text }}>
                      {dept.name}
                    </div>
                    <MonoLabel color={accentColor} size={8}>{agentsInDept.length} AGENTS</MonoLabel>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: accentColor }}>
                      {deptState.morale}% morale
                    </div>
                  </div>
                </div>
                <ProgressBar
                  value={deptState.load}
                  max={deptState.capacity}
                  color={accentColor}
                  height={3}
                  label="Load"
                  showValue={false}
                />
              </GlassCard>
            );
          })}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <h2 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 16, color: C.text, margin: 0 }}>
            Available Operations
          </h2>
          <button
            onClick={() => onNavigate("operations")}
            style={{ background: "none", border: "none", color: C.cyan, fontFamily: "JetBrains Mono, monospace", fontSize: 9, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.08em" }}
          >
            View All →
          </button>
        </div>

        <GlassCard
          accentColor={C.cyan}
          style={{ padding: 16, textAlign: "center" }}
          onClick={() => onNavigate("operations")}
        >
          <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 28, color: C.cyan }}>
            {availableOperationIds.length}
          </div>
          <MonoLabel color={C.textSec} size={10}>Operations Available</MonoLabel>
        </GlassCard>
      </div>
    </div>
  );
}
