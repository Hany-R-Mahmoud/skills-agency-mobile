import { useState } from "react";
import { useGameStore } from "../store/gameStore";
import { RANK_TITLES, rankThresholds } from "../store/types";
import { C, hexAlpha } from "../lib/colors";
import { MonoLabel } from "../components/MonoLabel";
import { ProgressBar } from "../components/ProgressBar";
import { GlassCard } from "../components/GlassCard";
import { HQ_HERO } from "../lib/portraits";

interface ProfileProps {
  onNavigate: (screen: string) => void;
}

export function Profile({ onNavigate }: ProfileProps) {
  const { player, resetGame, agents } = useGameStore();
  const [savedAt, setSavedAt] = useState<Date | null>(null);

  const thresholds = rankThresholds();
  const totalXp = player.opHistory.reduce((acc, o) => acc + o.xpEarned, 0);
  const currentRankXp = thresholds[player.rank] ?? 0;
  const nextRankXp = thresholds[player.rank + 1] ?? thresholds[thresholds.length - 1];
  const progressInRank = totalXp - currentRankXp;
  const progressNeeded = nextRankXp - currentRankXp;

  const topTrustAgents = Object.values(agents)
    .sort((a, b) => b.trustScore - a.trustScore)
    .slice(0, 5);

  const totalCreditsEarned = player.opHistory.reduce((acc, o) => acc + o.creditsEarned, 0);

  function handleReset() {
    if (window.confirm("Reset all progress? This cannot be undone.")) {
      resetGame();
    }
  }

  return (
    <div style={{ flex: 1, overflowY: "auto", background: C.bg }}>
      <div
        style={{
          position: "relative",
          height: 160,
          overflow: "hidden",
        }}
      >
        <img
          src={HQ_HERO}
          alt="HQ"
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(to bottom, ${hexAlpha(C.bg, 0.5)}, ${C.bg})`,
          }}
        />
        <div style={{ position: "absolute", bottom: 16, left: 16 }}>
          <MonoLabel color={C.cyan} size={9}>PROFILE & SAVE</MonoLabel>
          <h1 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 22, color: C.text, margin: "2px 0" }}>
            {player.name}
          </h1>
          <MonoLabel color={C.textSec} size={10}>{player.rankTitle}</MonoLabel>
        </div>
      </div>

      <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 16 }}>
        <GlassCard accentColor={C.cyan} style={{ padding: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
            <div>
              <MonoLabel color={C.textMuted} size={8}>CURRENT RANK</MonoLabel>
              <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 20, color: C.cyan }}>
                {player.rankTitle}
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <MonoLabel color={C.textMuted} size={8}>RANK {player.rank + 1} / {RANK_TITLES.length}</MonoLabel>
              {player.rank < RANK_TITLES.length - 1 && (
                <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: C.textSec }}>
                  Next: {RANK_TITLES[player.rank + 1]}
                </div>
              )}
            </div>
          </div>
          {player.rank < RANK_TITLES.length - 1 ? (
            <ProgressBar
              value={progressInRank}
              max={progressNeeded}
              color={C.cyan}
              height={4}
              label="Rank Progress"
              showValue={true}
            />
          ) : (
            <div style={{ textAlign: "center", padding: "8px 0" }}>
              <MonoLabel color={C.gold} size={10}>MAX RANK ACHIEVED</MonoLabel>
            </div>
          )}
        </GlassCard>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 8 }}>
          {[
            { label: "OPS COMPLETED", value: player.totalOpsCompleted, color: C.green },
            { label: "CREDITS EARNED", value: totalCreditsEarned, color: C.gold },
            { label: "CREDITS BALANCE", value: player.credits, color: C.cyan },
            { label: "UPGRADES OWNED", value: player.purchasedUpgrades.length, color: C.purple },
          ].map(({ label, value, color }) => (
            <GlassCard key={label} accentColor={color} style={{ padding: "12px", textAlign: "center" }}>
              <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 18, color }}>
                {value}
              </div>
              <MonoLabel color={C.textMuted} size={8}>{label}</MonoLabel>
            </GlassCard>
          ))}
        </div>

        <GlassCard accentColor={C.gold} style={{ padding: 16 }}>
          <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 14, color: C.text, margin: "0 0 12px" }}>
            Top Trusted Agents
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {topTrustAgents.map((agentState, i) => (
              <div key={agentState.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <MonoLabel color={C.textMuted} size={9}>#{i + 1}</MonoLabel>
                  <MonoLabel color={C.text} size={10}>{agentState.id.replace("agent-", "").replace("-", " ").toUpperCase()}</MonoLabel>
                </div>
                <MonoLabel color={C.gold} size={10}>{agentState.trustScore} trust</MonoLabel>
              </div>
            ))}
          </div>
        </GlassCard>

        {player.opHistory.length > 0 && (
          <GlassCard accentColor={C.amber} style={{ padding: 16 }}>
            <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 14, color: C.text, margin: "0 0 12px" }}>
              Recent Operations
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {player.opHistory.slice(-5).reverse().map((op) => (
                <div key={`${op.operationId}-${op.timestamp}`} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <MonoLabel color={C.textSec} size={9}>
                    {op.operationId.replace("op-0", "OP#").slice(0, 10)}
                  </MonoLabel>
                  <MonoLabel color={C.gold} size={9}>+{op.creditsEarned}cr · +{op.xpEarned}xp</MonoLabel>
                </div>
              ))}
            </div>
          </GlassCard>
        )}

        <GlassCard accentColor={C.green} style={{ padding: 16 }}>
          <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 14, color: C.text, margin: "0 0 6px" }}>
            Save State
          </h3>
          <p style={{ fontFamily: "Manrope, sans-serif", fontSize: 12, color: C.textMuted, margin: "0 0 12px" }}>
            Your progress is auto-saved after every operation. Tap below to force-save immediately.
          </p>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <button
              onClick={() => {
                localStorage.setItem("agency-command-ops-v1-manual-save", JSON.stringify({ savedAt: Date.now() }));
                setSavedAt(new Date());
              }}
              style={{
                padding: "8px 16px",
                borderRadius: 2,
                border: `1px solid ${hexAlpha(C.green, 0.5)}`,
                background: hexAlpha(C.green, 0.1),
                color: C.green,
                fontFamily: "JetBrains Mono, monospace",
                fontSize: 10,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                cursor: "pointer",
              }}
            >
              SAVE NOW
            </button>
            {savedAt && (
              <MonoLabel color={C.green} size={9}>
                ✓ Saved at {savedAt.toLocaleTimeString()}
              </MonoLabel>
            )}
          </div>
        </GlassCard>

        <GlassCard accentColor={C.red} style={{ padding: 16 }}>
          <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 14, color: C.text, margin: "0 0 6px" }}>
            Danger Zone
          </h3>
          <p style={{ fontFamily: "Manrope, sans-serif", fontSize: 12, color: C.textMuted, margin: "0 0 12px" }}>
            Reset all game progress. This cannot be undone.
          </p>
          <button
            onClick={handleReset}
            style={{
              padding: "8px 16px",
              borderRadius: 2,
              border: `1px solid ${hexAlpha(C.red, 0.5)}`,
              background: hexAlpha(C.red, 0.1),
              color: C.red,
              fontFamily: "JetBrains Mono, monospace",
              fontSize: 10,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              cursor: "pointer",
            }}
          >
            RESET ALL PROGRESS
          </button>
        </GlassCard>
      </div>
    </div>
  );
}
