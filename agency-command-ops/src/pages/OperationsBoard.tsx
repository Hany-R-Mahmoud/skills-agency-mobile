import { useState } from "react";
import { useGameStore } from "../store/gameStore";
import { OPERATIONS } from "../data/operations";
import { DEPARTMENTS_BY_SLUG, ACCENT } from "../data/departments";
import { C, hexAlpha } from "../lib/colors";
import { MonoLabel } from "../components/MonoLabel";
import { GlassCard } from "../components/GlassCard";
import { StatusPip } from "../components/StatusPip";

interface OperationsBoardProps {
  onNavigate: (screen: string, params?: Record<string, string>) => void;
}

const URGENCY_COLORS: Record<string, string> = {
  routine: C.green,
  priority: C.amber,
  urgent: C.coral,
  critical: C.red,
};

const RISK_LABELS: Record<string, string> = {
  low: "LOW",
  medium: "MED",
  high: "HIGH",
  critical: "CRIT",
};

export function OperationsBoard({ onNavigate }: OperationsBoardProps) {
  const { availableOperationIds, player, activeOperation } = useGameStore();
  const [filter, setFilter] = useState<string>("all");

  const availableOps = OPERATIONS.filter((op) => availableOperationIds.includes(op.id));
  const filtered = filter === "all" ? availableOps : availableOps.filter((op) => op.department === filter);

  const deptFilters = ["all", ...new Set(availableOps.map((op) => op.department))];

  return (
    <div style={{ flex: 1, overflowY: "auto", background: C.bg }}>
      <div style={{ padding: "20px 16px 12px" }}>
        <MonoLabel color={C.cyan} size={9}>OPERATIONS BOARD</MonoLabel>
        <h1 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 22, color: C.text, margin: "4px 0 0" }}>
          Available Operations
        </h1>
        <p style={{ fontFamily: "Manrope, sans-serif", fontSize: 12, color: C.textMuted, marginTop: 4, marginBottom: 0 }}>
          {availableOps.length} operations · {player.credits} credits available
        </p>
      </div>

      {activeOperation && (
        <div style={{ padding: "0 16px 12px" }}>
          <GlassCard
            accentColor={C.amber}
            style={{ padding: "10px 12px", display: "flex", alignItems: "center", gap: 8 }}
            onClick={() => onNavigate("resolution")}
          >
            <StatusPip status="active" size={7} />
            <MonoLabel color={C.amber} size={9}>ACTIVE OP IN PROGRESS — TAP TO CONTINUE</MonoLabel>
          </GlassCard>
        </div>
      )}

      <div style={{ display: "flex", gap: 6, padding: "0 16px 16px", overflowX: "auto", flexShrink: 0 }}>
        {deptFilters.map((dept) => {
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
                transition: "all 0.2s",
              }}
            >
              {dept === "all" ? "ALL" : deptInfo?.name.split(" ")[0].toUpperCase() ?? dept.toUpperCase()}
            </button>
          );
        })}
      </div>

      <div style={{ padding: "0 16px 24px", display: "flex", flexDirection: "column", gap: 12 }}>
        {filtered.map((op) => {
          const dept = DEPARTMENTS_BY_SLUG[op.department];
          const accentColor = dept ? ACCENT[dept.accent] : C.cyan;
          const urgencyColor = URGENCY_COLORS[op.urgency];
          const canAfford = player.credits >= op.creditCost;
          const isActive = activeOperation?.operationId === op.id;

          return (
            <GlassCard
              key={op.id}
              accentColor={accentColor}
              style={{ padding: 16, opacity: (!canAfford && !isActive) ? 0.6 : 1 }}
              onClick={() => !isActive && canAfford && onNavigate("mission-prep", { operationId: op.id })}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                    <div
                      style={{
                        padding: "2px 6px",
                        borderRadius: 1,
                        background: hexAlpha(urgencyColor, 0.15),
                        border: `1px solid ${hexAlpha(urgencyColor, 0.4)}`,
                      }}
                    >
                      <MonoLabel color={urgencyColor} size={8}>{op.urgency.toUpperCase()}</MonoLabel>
                    </div>
                    <MonoLabel color={C.textMuted} size={8}>
                      {dept?.name ?? op.department}
                    </MonoLabel>
                  </div>
                  <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 14, color: C.text, margin: 0 }}>
                    {op.title}
                  </h3>
                </div>
                <div style={{ textAlign: "right", flexShrink: 0, marginLeft: 12 }}>
                  <MonoLabel color={URGENCY_COLORS[op.risk]} size={8}>
                    RISK: {RISK_LABELS[op.risk]}
                  </MonoLabel>
                </div>
              </div>

              <p style={{ fontFamily: "Manrope, sans-serif", fontSize: 12, color: C.textSec, lineHeight: 1.5, margin: "0 0 12px" }}>
                {op.brief.slice(0, 120)}…
              </p>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", gap: 12 }}>
                  <div>
                    <MonoLabel color={C.textMuted} size={8}>COST</MonoLabel>
                    <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: canAfford ? C.green : C.red }}>
                      {op.creditCost === 0 ? "FREE" : `${op.creditCost}cr`}
                    </div>
                  </div>
                  <div>
                    <MonoLabel color={C.textMuted} size={8}>SQUAD</MonoLabel>
                    <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: accentColor }}>
                      {op.minSquadSize}–{op.maxSquadSize}
                    </div>
                  </div>
                  <div>
                    <MonoLabel color={C.textMuted} size={8}>REWARD</MonoLabel>
                    <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: C.gold }}>
                      {op.outcomes[0].creditReward}cr
                    </div>
                  </div>
                </div>
                {isActive ? (
                  <MonoLabel color={C.amber} size={9}>IN PROGRESS</MonoLabel>
                ) : !canAfford ? (
                  <MonoLabel color={C.red} size={9}>INSUFFICIENT CREDITS</MonoLabel>
                ) : (
                  <div style={{ padding: "4px 10px", borderRadius: 2, border: `1px solid ${hexAlpha(accentColor, 0.5)}`, background: hexAlpha(accentColor, 0.1) }}>
                    <MonoLabel color={accentColor} size={9}>DEPLOY →</MonoLabel>
                  </div>
                )}
              </div>
            </GlassCard>
          );
        })}
        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "40px 0" }}>
            <MonoLabel color={C.textMuted} size={11}>NO OPERATIONS AVAILABLE</MonoLabel>
            <p style={{ fontFamily: "Manrope, sans-serif", fontSize: 12, color: C.textMuted, marginTop: 8 }}>
              Complete more missions to unlock additional operations.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
