import { useState } from "react";
import { useGameStore } from "../store/gameStore";
import { OPERATIONS } from "../data/operations";
import { AGENTS } from "../data/agents";
import { DEPARTMENTS_BY_SLUG, ACCENT } from "../data/departments";
import { getRelationship } from "../data/relationships";
import { C, hexAlpha } from "../lib/colors";
import { MonoLabel } from "../components/MonoLabel";
import { PortraitCard } from "../components/PortraitCard";
import { GlassCard } from "../components/GlassCard";

interface MissionPrepProps {
  operationId: string;
  onDeploy: () => void;
  onBack: () => void;
}

export function MissionPrep({ operationId, onDeploy, onBack }: MissionPrepProps) {
  const { agents, player, startOperation } = useGameStore();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const op = OPERATIONS.find((o) => o.id === operationId);
  if (!op) return null;

  const dept = DEPARTMENTS_BY_SLUG[op.department];
  const accentColor = dept ? ACCENT[dept.accent] : C.cyan;

  function toggleAgent(agentId: string) {
    setSelectedIds((prev) => {
      if (prev.includes(agentId)) return prev.filter((id) => id !== agentId);
      if (prev.length >= op!.maxSquadSize) return prev;
      return [...prev, agentId];
    });
  }

  function computeSynergyPreview(): Array<{ type: "synergy" | "rivalry"; agents: [string, string]; bonus: number; description: string }> {
    const operation = op;
    if (!operation) return [];
    const preview: Array<{ type: "synergy" | "rivalry"; agents: [string, string]; bonus: number; description: string }> = [];
    for (let i = 0; i < selectedIds.length; i++) {
      for (let j = i + 1; j < selectedIds.length; j++) {
        const rel = getRelationship(selectedIds[i], selectedIds[j]);
        if (rel) {
          if (rel.type === "synergy" || rel.type === "mentor") {
            preview.push({ type: "synergy", agents: [selectedIds[i], selectedIds[j]], bonus: rel.synergyBonus, description: rel.description });
          } else if (rel.type === "rivalry") {
            preview.push({ type: "rivalry", agents: [selectedIds[i], selectedIds[j]], bonus: rel.rivalryPenalty, description: rel.description });
          }
        }
      }
    }
    for (const pair of operation.synergies) {
      if (selectedIds.includes(pair.agents[0]) && selectedIds.includes(pair.agents[1])) {
        preview.push({ type: "synergy", agents: pair.agents, bonus: pair.bonus, description: pair.description });
      }
    }
    for (const pair of operation.rivalries) {
      if (selectedIds.includes(pair.agents[0]) && selectedIds.includes(pair.agents[1])) {
        preview.push({ type: "rivalry", agents: pair.agents, bonus: pair.penalty, description: pair.description });
      }
    }
    return preview;
  }

  const synergyPreview = computeSynergyPreview();
  const canDeploy = selectedIds.length >= op.minSquadSize && selectedIds.length <= op.maxSquadSize;

  function handleDeploy() {
    startOperation(operationId, selectedIds);
    onDeploy();
  }

  return (
    <div style={{ flex: 1, overflowY: "auto", background: C.bg }}>
      <div
        style={{
          background: `linear-gradient(135deg, ${hexAlpha(accentColor, 0.1)}, ${C.bgCard})`,
          borderBottom: `1px solid ${hexAlpha(accentColor, 0.2)}`,
          padding: 16,
        }}
      >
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
            marginBottom: 12,
          }}
        >
          ← Cancel
        </button>
        <MonoLabel color={accentColor} size={9}>MISSION PREPARATION</MonoLabel>
        <h1 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 18, color: C.text, margin: "4px 0 8px" }}>
          {op.title}
        </h1>
        <p style={{ fontFamily: "Manrope, sans-serif", fontSize: 12, color: C.textSec, lineHeight: 1.5, margin: 0 }}>
          {op.brief}
        </p>
      </div>

      <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 16 }}>
        <GlassCard accentColor={accentColor} style={{ padding: 14 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
            <div>
              <MonoLabel color={C.textMuted} size={8}>SQUAD SIZE</MonoLabel>
              <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 12, color: accentColor }}>
                {op.minSquadSize}–{op.maxSquadSize}
              </div>
            </div>
            <div>
              <MonoLabel color={C.textMuted} size={8}>COST</MonoLabel>
              <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 12, color: op.creditCost === 0 ? C.green : player.credits >= op.creditCost ? C.text : C.red }}>
                {op.creditCost === 0 ? "FREE" : `${op.creditCost}cr`}
              </div>
            </div>
            <div>
              <MonoLabel color={C.textMuted} size={8}>RISK</MonoLabel>
              <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 12, color: op.risk === "critical" ? C.red : op.risk === "high" ? C.coral : op.risk === "medium" ? C.amber : C.green }}>
                {op.risk.toUpperCase()}
              </div>
            </div>
          </div>
        </GlassCard>

        <div>
          <div style={{ marginBottom: 8, display: "flex", alignItems: "center", gap: 8 }}>
            <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 14, color: C.text, margin: 0 }}>
              Assemble Squad
            </h3>
            <MonoLabel color={selectedIds.length >= op.minSquadSize ? C.green : C.textMuted} size={9}>
              {selectedIds.length}/{op.maxSquadSize} selected
            </MonoLabel>
          </div>

          <div style={{ marginBottom: 8 }}>
            <MonoLabel color={C.textMuted} size={8} style={{ display: "block", marginBottom: 6 }}>
              REQUIRED SKILLS
            </MonoLabel>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
              {op.requiredSkillTags.map((tag) => (
                <div
                  key={tag}
                  style={{
                    padding: "2px 6px",
                    borderRadius: 1,
                    background: hexAlpha(accentColor, 0.1),
                    border: `1px solid ${hexAlpha(accentColor, 0.25)}`,
                  }}
                >
                  <MonoLabel color={accentColor} size={8}>{tag}</MonoLabel>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {AGENTS.map((agent) => {
              const agentState = agents[agent.id];
              const agentDept = DEPARTMENTS_BY_SLUG[agent.department];
              const agentAccent = agentDept ? ACCENT[agentDept.accent] : C.cyan;
              const isSelected = selectedIds.includes(agent.id);
              const isSuggested = op.suggestedAgentIds.includes(agent.id);
              const skillMatch = agent.skills.some((s) => op.requiredSkillTags.includes(s));

              return (
                <div
                  key={agent.id}
                  onClick={() => toggleAgent(agent.id)}
                  style={{
                    padding: 10,
                    borderRadius: 4,
                    border: `1px solid ${isSelected ? accentColor : hexAlpha(agentAccent, 0.2)}`,
                    background: isSelected ? hexAlpha(accentColor, 0.12) : C.bgCard,
                    cursor: "pointer",
                    display: "flex",
                    gap: 10,
                    alignItems: "center",
                    transition: "all 0.15s",
                  }}
                >
                  <PortraitCard agentId={agent.id} size={40} accent={agentDept?.accent} level={agentState?.level} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                      <span style={{ fontFamily: "Manrope, sans-serif", fontWeight: 600, fontSize: 13, color: C.text }}>
                        {agent.name}
                      </span>
                      {isSuggested && <MonoLabel color={accentColor} size={7}>SUGGESTED</MonoLabel>}
                      {skillMatch && !isSuggested && <MonoLabel color={C.green} size={7}>SKILL MATCH</MonoLabel>}
                    </div>
                    <MonoLabel color={C.textMuted} size={8}>{agent.department.toUpperCase()} · T{agentState?.trustScore ?? 0}</MonoLabel>
                  </div>
                  <div
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: 1,
                      border: `1px solid ${isSelected ? accentColor : C.border}`,
                      background: isSelected ? accentColor : "transparent",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    {isSelected && <span style={{ color: C.bg, fontSize: 12, fontWeight: 700 }}>✓</span>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {synergyPreview.length > 0 && (
          <GlassCard accentColor={C.cyan} style={{ padding: 14 }}>
            <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 13, color: C.text, margin: "0 0 10px" }}>
              Squad Chemistry
            </h3>
            {synergyPreview.map((item, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                <div>
                  <MonoLabel color={item.type === "synergy" ? C.green : C.coral} size={8}>
                    {item.type === "synergy" ? "SYNERGY" : "RIVALRY"}
                  </MonoLabel>
                  <p style={{ fontFamily: "Manrope, sans-serif", fontSize: 11, color: C.textSec, margin: "2px 0 0", lineHeight: 1.3 }}>
                    {item.description}
                  </p>
                </div>
                <div
                  style={{
                    fontFamily: "JetBrains Mono, monospace",
                    fontSize: 13,
                    color: item.type === "synergy" ? C.green : C.coral,
                    fontWeight: 700,
                    flexShrink: 0,
                    marginLeft: 8,
                  }}
                >
                  {item.type === "synergy" ? `+${item.bonus}` : `-${item.bonus}`}
                </div>
              </div>
            ))}
          </GlassCard>
        )}

        <button
          disabled={!canDeploy}
          onClick={handleDeploy}
          style={{
            width: "100%",
            padding: "16px",
            borderRadius: 2,
            border: `1px solid ${canDeploy ? hexAlpha(accentColor, 0.6) : hexAlpha(C.border, 0.4)}`,
            background: canDeploy ? hexAlpha(accentColor, 0.15) : "transparent",
            color: canDeploy ? accentColor : C.textMuted,
            fontFamily: "JetBrains Mono, monospace",
            fontSize: 12,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            cursor: canDeploy ? "pointer" : "not-allowed",
            transition: "all 0.2s",
          }}
        >
          {canDeploy
            ? `DEPLOY ${selectedIds.length} AGENT${selectedIds.length === 1 ? "" : "S"} →`
            : `SELECT ${op.minSquadSize}–${op.maxSquadSize} AGENTS TO DEPLOY`}
        </button>
      </div>
    </div>
  );
}
