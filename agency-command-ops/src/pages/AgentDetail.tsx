import { useGameStore } from "../store/gameStore";
import { AGENTS_BY_ID } from "../data/agents";
import { DEPARTMENTS_BY_SLUG, ACCENT } from "../data/departments";
import { RELATIONSHIPS, getRelationship } from "../data/relationships";
import { C, hexAlpha } from "../lib/colors";
import { MonoLabel } from "../components/MonoLabel";
import { PortraitCard } from "../components/PortraitCard";
import { ProgressBar } from "../components/ProgressBar";
import { GlassCard } from "../components/GlassCard";

interface AgentDetailProps {
  agentId: string;
  onBack: () => void;
  onNavigate: (screen: string, params?: Record<string, string>) => void;
}

export function AgentDetail({ agentId, onBack, onNavigate }: AgentDetailProps) {
  const { agents } = useGameStore();
  const agent = AGENTS_BY_ID[agentId];
  const agentState = agents[agentId];

  if (!agent || !agentState) {
    return (
      <div style={{ flex: 1, background: C.bg, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <MonoLabel color={C.textMuted}>Agent not found</MonoLabel>
      </div>
    );
  }

  const dept = DEPARTMENTS_BY_SLUG[agent.department];
  const accentColor = dept ? ACCENT[dept.accent] : C.cyan;

  const relatedRelationships = RELATIONSHIPS.filter(
    (r) => r.agentA === agentId || r.agentB === agentId,
  );

  return (
    <div style={{ flex: 1, overflowY: "auto", background: C.bg }}>
      <div style={{ position: "relative" }}>
        <div
          style={{
            height: 200,
            background: `linear-gradient(135deg, ${hexAlpha(accentColor, 0.15)}, ${C.bgCard})`,
            display: "flex",
            alignItems: "flex-end",
            padding: "0 16px 16px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              right: -20,
              top: -20,
              width: 200,
              height: 200,
              borderRadius: "50%",
              background: hexAlpha(accentColor, 0.08),
            }}
          />
          <button
            onClick={onBack}
            style={{
              position: "absolute",
              top: 16,
              left: 16,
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

          <div style={{ display: "flex", gap: 16, alignItems: "flex-end", position: "relative" }}>
            <PortraitCard
              agentId={agentId}
              size={80}
              accent={dept?.accent}
              level={agentState.level}
            />
            <div>
              <MonoLabel color={accentColor} size={9}>{agent.codename}</MonoLabel>
              <h1 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 24, color: C.text, margin: "2px 0 2px" }}>
                {agent.name}
              </h1>
              <MonoLabel color={C.textMuted} size={9}>{agent.role}</MonoLabel>
            </div>
          </div>
        </div>
      </div>

      <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 16 }}>
        <div
          style={{
            background: hexAlpha(accentColor, 0.06),
            border: `1px solid ${hexAlpha(accentColor, 0.15)}`,
            borderRadius: 4,
            padding: 16,
          }}
        >
          <p style={{ fontFamily: "Manrope, sans-serif", fontSize: 13, color: C.text, fontStyle: "italic", margin: 0, lineHeight: 1.6 }}>
            "{agent.voiceLine}"
          </p>
        </div>

        <GlassCard accentColor={accentColor} style={{ padding: 16 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 16 }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 20, color: accentColor }}>
                {agentState.level}
              </div>
              <MonoLabel color={C.textMuted} size={8}>LEVEL</MonoLabel>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 20, color: C.gold }}>
                {agentState.trustScore}
              </div>
              <MonoLabel color={C.textMuted} size={8}>TRUST</MonoLabel>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 20, color: C.green }}>
                {agentState.opCount}
              </div>
              <MonoLabel color={C.textMuted} size={8}>OPS</MonoLabel>
            </div>
          </div>
          <ProgressBar
            value={agentState.xp}
            max={agentState.xpToNext}
            color={accentColor}
            height={4}
            label="XP to next level"
            showValue={true}
          />
          <div style={{ marginTop: 8 }}>
            <ProgressBar
              value={agentState.trustScore}
              max={100}
              color={C.gold}
              height={4}
              label="Trust Score"
            />
          </div>
        </GlassCard>

        <GlassCard accentColor={accentColor} style={{ padding: 16 }}>
          <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 14, color: C.text, margin: "0 0 8px" }}>
            About
          </h3>
          <p style={{ fontFamily: "Manrope, sans-serif", fontSize: 12, color: C.textSec, lineHeight: 1.6, margin: 0 }}>
            {agent.about}
          </p>
        </GlassCard>

        <GlassCard accentColor={accentColor} style={{ padding: 16 }}>
          <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 14, color: C.text, margin: "0 0 12px" }}>
            Skills
          </h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {agent.skills.map((skill) => (
              <div
                key={skill}
                style={{
                  padding: "3px 8px",
                  borderRadius: 2,
                  background: hexAlpha(accentColor, 0.1),
                  border: `1px solid ${hexAlpha(accentColor, 0.25)}`,
                }}
              >
                <MonoLabel color={accentColor} size={9}>{skill}</MonoLabel>
              </div>
            ))}
          </div>
        </GlassCard>

        {relatedRelationships.length > 0 && (
          <GlassCard accentColor={accentColor} style={{ padding: 16 }}>
            <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 14, color: C.text, margin: "0 0 12px" }}>
              Relationships
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {relatedRelationships.map((rel) => {
                const otherId = rel.agentA === agentId ? rel.agentB : rel.agentA;
                const otherAgent = AGENTS_BY_ID[otherId];
                const otherDept = otherAgent ? DEPARTMENTS_BY_SLUG[otherAgent.department] : null;
                const otherAccent = otherDept ? ACCENT[otherDept.accent] : C.cyan;
                const isSynergy = rel.type === "synergy" || rel.type === "mentor";

                return (
                  <div
                    key={otherId}
                    style={{ display: "flex", gap: 10, alignItems: "flex-start", cursor: "pointer" }}
                    onClick={() => onNavigate("agent-detail", { agentId: otherId })}
                  >
                    <PortraitCard agentId={otherId} size={36} accent={otherDept?.accent} />
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                        <div>
                          <MonoLabel color={otherAccent} size={8}>{otherAgent?.name ?? otherId}</MonoLabel>
                        </div>
                        <div
                          style={{
                            padding: "2px 5px",
                            borderRadius: 1,
                            background: hexAlpha(isSynergy ? C.green : C.coral, 0.15),
                            border: `1px solid ${hexAlpha(isSynergy ? C.green : C.coral, 0.3)}`,
                          }}
                        >
                          <MonoLabel color={isSynergy ? C.green : C.coral} size={8}>
                            {isSynergy ? `+${rel.synergyBonus}` : `-${rel.rivalryPenalty}`}
                          </MonoLabel>
                        </div>
                      </div>
                      <p style={{ fontFamily: "Manrope, sans-serif", fontSize: 11, color: C.textMuted, margin: "2px 0 0", lineHeight: 1.4 }}>
                        {rel.narrativeLine}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </GlassCard>
        )}
      </div>
    </div>
  );
}
