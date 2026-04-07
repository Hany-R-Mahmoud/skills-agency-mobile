import { useState } from "react";
import { useGameStore } from "../store/gameStore";
import { OPERATIONS } from "../data/operations";
import { AGENTS_BY_ID } from "../data/agents";
import { DEPARTMENTS_BY_SLUG, ACCENT } from "../data/departments";
import { C, hexAlpha } from "../lib/colors";
import { MonoLabel } from "../components/MonoLabel";
import { PortraitCard } from "../components/PortraitCard";
import { GlassCard } from "../components/GlassCard";
import type { CompletedOp } from "../store/types";

interface MissionResolutionProps {
  onComplete: () => void;
}

export function MissionResolution({ onComplete }: MissionResolutionProps) {
  const { activeOperation, makeDecision, advancePhase, resolveActiveOperation } = useGameStore();
  const [resolvedOp, setResolvedOp] = useState<CompletedOp | null>(null);

  if (!activeOperation) {
    return (
      <div style={{ flex: 1, background: C.bg, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <MonoLabel color={C.textMuted}>No active operation</MonoLabel>
      </div>
    );
  }

  const op = OPERATIONS.find((o) => o.id === activeOperation.operationId);
  if (!op) return null;

  const dept = DEPARTMENTS_BY_SLUG[op.department];
  const accentColor = dept ? ACCENT[dept.accent] : C.cyan;

  const currentDecisionNode = op.decisions[activeOperation.currentPhase];
  const isResolving = activeOperation.status === "resolving" || !currentDecisionNode;

  function handleChoice(nodeId: string, choiceId: string) {
    makeDecision(nodeId, choiceId);
  }

  function handleAdvance() {
    advancePhase();
  }

  function handleResolve() {
    const result = resolveActiveOperation();
    setResolvedOp(result);
  }

  const currentDecision = activeOperation.decisions.find((d) => d.nodeId === currentDecisionNode?.id);

  if (resolvedOp) {
    const outcome = op.outcomes.find((o) => o.id === resolvedOp.outcomeId) ?? op.outcomes[0];
    return (
      <div style={{ flex: 1, overflowY: "auto", background: C.bg }}>
        <div
          style={{
            padding: "40px 16px 20px",
            background: `linear-gradient(135deg, ${hexAlpha(outcome.success ? C.green : C.coral, 0.1)}, ${C.bgCard})`,
            borderBottom: `1px solid ${hexAlpha(outcome.success ? C.green : C.coral, 0.2)}`,
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: 40, marginBottom: 8 }}>{outcome.success ? "✦" : "◈"}</div>
          <MonoLabel color={outcome.success ? C.green : C.coral} size={9}>
            {outcome.success ? "OPERATION COMPLETE" : "OPERATION FAILED"}
          </MonoLabel>
          <h1 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 24, color: C.text, margin: "8px 0" }}>
            {outcome.title}
          </h1>
          <p style={{ fontFamily: "Manrope, sans-serif", fontSize: 13, color: C.textSec, lineHeight: 1.6, maxWidth: 400, margin: "0 auto" }}>
            {outcome.description}
          </p>
        </div>

        <div style={{ padding: 16 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 16 }}>
            <GlassCard accentColor={C.gold} style={{ padding: "12px", textAlign: "center" }}>
              <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 20, color: C.gold }}>
                +{resolvedOp.creditsEarned}
              </div>
              <MonoLabel color={C.textMuted} size={8}>CREDITS</MonoLabel>
            </GlassCard>
            <GlassCard accentColor={C.cyan} style={{ padding: "12px", textAlign: "center" }}>
              <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 20, color: C.cyan }}>
                +{resolvedOp.xpEarned}
              </div>
              <MonoLabel color={C.textMuted} size={8}>XP</MonoLabel>
            </GlassCard>
            <GlassCard accentColor={outcome.success ? C.green : C.red} style={{ padding: "12px", textAlign: "center" }}>
              <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 20, color: outcome.success ? C.green : C.red }}>
                {outcome.success ? "✓" : "✗"}
              </div>
              <MonoLabel color={C.textMuted} size={8}>OUTCOME</MonoLabel>
            </GlassCard>
          </div>

          {Object.keys(outcome.trustDeltas).length > 0 && (
            <GlassCard accentColor={C.gold} style={{ padding: 14, marginBottom: 12 }}>
              <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 13, color: C.text, margin: "0 0 10px" }}>
                Agent Trust Changes
              </h3>
              {Object.entries(outcome.trustDeltas).map(([agentId, delta]) => {
                const agent = AGENTS_BY_ID[agentId];
                if (!agent) return null;
                return (
                  <div key={agentId} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                      <PortraitCard agentId={agentId} size={28} />
                      <MonoLabel color={C.text} size={9}>{agent.name}</MonoLabel>
                    </div>
                    <MonoLabel color={delta > 0 ? C.green : C.red} size={11}>
                      {delta > 0 ? `+${delta}` : `${delta}`} trust
                    </MonoLabel>
                  </div>
                );
              })}
            </GlassCard>
          )}

          <button
            onClick={onComplete}
            style={{
              width: "100%",
              padding: "16px",
              borderRadius: 2,
              border: `1px solid ${hexAlpha(accentColor, 0.6)}`,
              background: hexAlpha(accentColor, 0.15),
              color: accentColor,
              fontFamily: "JetBrains Mono, monospace",
              fontSize: 12,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              cursor: "pointer",
            }}
          >
            RETURN TO COMMAND FLOOR
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ flex: 1, overflowY: "auto", background: C.bg }}>
      <div
        style={{
          background: `linear-gradient(135deg, ${hexAlpha(accentColor, 0.12)}, ${C.bgCard})`,
          borderBottom: `1px solid ${hexAlpha(accentColor, 0.2)}`,
          padding: 16,
        }}
      >
        <MonoLabel color={accentColor} size={9}>MISSION IN PROGRESS</MonoLabel>
        <h1 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 18, color: C.text, margin: "4px 0 8px" }}>
          {op.title}
        </h1>
        <div style={{ display: "flex", gap: 8 }}>
          {activeOperation.squadIds.map((id) => (
            <PortraitCard key={id} agentId={id} size={32} />
          ))}
        </div>
      </div>

      <div style={{ padding: 16 }}>
        <div style={{ display: "flex", gap: 4, marginBottom: 20 }}>
          {op.decisions.map((_, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                height: 3,
                borderRadius: 2,
                background: i < activeOperation.currentPhase
                  ? accentColor
                  : i === activeOperation.currentPhase
                    ? hexAlpha(accentColor, 0.5)
                    : hexAlpha(C.border, 0.4),
              }}
            />
          ))}
        </div>

        {!isResolving && currentDecisionNode ? (
          <div>
            <GlassCard accentColor={accentColor} style={{ padding: 16, marginBottom: 16 }}>
              <MonoLabel color={accentColor} size={8}>PHASE {activeOperation.currentPhase + 1} DECISION</MonoLabel>
              <h2 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 16, color: C.text, margin: "6px 0 8px" }}>
                {currentDecisionNode.prompt}
              </h2>
              <p style={{ fontFamily: "Manrope, sans-serif", fontSize: 12, color: C.textSec, lineHeight: 1.5, margin: 0 }}>
                {currentDecisionNode.context}
              </p>
            </GlassCard>

            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {currentDecisionNode.options.map((option) => {
                const isChosen = currentDecision?.choiceId === option.id;
                return (
                  <div
                    key={option.id}
                    onClick={() => handleChoice(currentDecisionNode.id, option.id)}
                    style={{
                      padding: 14,
                      borderRadius: 4,
                      border: `1px solid ${isChosen ? accentColor : hexAlpha(C.border, 0.6)}`,
                      background: isChosen ? hexAlpha(accentColor, 0.1) : C.bgCard,
                      cursor: "pointer",
                      transition: "all 0.15s",
                    }}
                  >
                    <p style={{ fontFamily: "Manrope, sans-serif", fontWeight: 600, fontSize: 13, color: C.text, margin: "0 0 6px", lineHeight: 1.4 }}>
                      {option.text}
                    </p>
                    <p style={{ fontFamily: "Manrope, sans-serif", fontSize: 11, color: C.textMuted, margin: 0, lineHeight: 1.4, fontStyle: "italic" }}>
                      {option.consequence}
                    </p>
                  </div>
                );
              })}
            </div>

            {currentDecision && (
              <button
                onClick={handleAdvance}
                style={{
                  width: "100%",
                  padding: "14px",
                  marginTop: 16,
                  borderRadius: 2,
                  border: `1px solid ${hexAlpha(accentColor, 0.6)}`,
                  background: hexAlpha(accentColor, 0.15),
                  color: accentColor,
                  fontFamily: "JetBrains Mono, monospace",
                  fontSize: 12,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                }}
              >
                {activeOperation.currentPhase + 1 < op.decisions.length ? "NEXT PHASE →" : "RESOLVE OPERATION →"}
              </button>
            )}
          </div>
        ) : (
          <div style={{ textAlign: "center", padding: "20px 0" }}>
            <MonoLabel color={accentColor} size={11} style={{ display: "block", marginBottom: 16 }}>
              ALL DECISIONS MADE — READY TO RESOLVE
            </MonoLabel>
            <p style={{ fontFamily: "Manrope, sans-serif", fontSize: 13, color: C.textSec, marginBottom: 24 }}>
              Squad deployed. Decisions locked. The outcome awaits.
            </p>
            <button
              onClick={handleResolve}
              style={{
                width: "100%",
                padding: "16px",
                borderRadius: 2,
                border: `1px solid ${hexAlpha(accentColor, 0.6)}`,
                background: hexAlpha(accentColor, 0.15),
                color: accentColor,
                fontFamily: "JetBrains Mono, monospace",
                fontSize: 13,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                cursor: "pointer",
              }}
            >
              EXECUTE OPERATION →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
