import { useGameStore } from "../store/gameStore";
import { HQ_UPGRADES } from "../data/upgrades";
import { C, hexAlpha } from "../lib/colors";
import { MonoLabel } from "../components/MonoLabel";
import { GlassCard } from "../components/GlassCard";

interface HQUpgradesProps {
  onNavigate: (screen: string) => void;
}

const CATEGORY_COLORS: Record<string, string> = {
  ops_tools: C.cyan,
  intelligence: C.purple,
  infrastructure: C.amber,
  archive: C.gold,
  security: C.green,
};

const CATEGORY_LABELS: Record<string, string> = {
  ops_tools: "OPS TOOLS",
  intelligence: "INTELLIGENCE",
  infrastructure: "INFRASTRUCTURE",
  archive: "ARCHIVE",
  security: "SECURITY",
};

export function HQUpgrades({ onNavigate }: HQUpgradesProps) {
  const { player, purchaseUpgrade } = useGameStore();

  const categories = ["ops_tools", "intelligence", "infrastructure", "archive", "security"];

  return (
    <div style={{ flex: 1, overflowY: "auto", background: C.bg }}>
      <div style={{ padding: "20px 16px 12px" }}>
        <MonoLabel color={C.cyan} size={9}>HQ PROGRESSION</MonoLabel>
        <h1 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 22, color: C.text, margin: "4px 0 2px" }}>
          Agency Upgrades
        </h1>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <MonoLabel color={C.textMuted} size={9}>
            {player.credits} credits available · {player.purchasedUpgrades.length}/{HQ_UPGRADES.length} purchased
          </MonoLabel>
        </div>
      </div>

      <div style={{ padding: "0 16px 24px", display: "flex", flexDirection: "column", gap: 20 }}>
        {categories.map((cat) => {
          const catUpgrades = HQ_UPGRADES.filter((u) => u.category === cat);
          const accentColor = CATEGORY_COLORS[cat];

          return (
            <div key={cat}>
              <div style={{ marginBottom: 8, display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 3, height: 16, background: accentColor, borderRadius: 1 }} />
                <MonoLabel color={accentColor} size={9}>{CATEGORY_LABELS[cat]}</MonoLabel>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {catUpgrades.map((upgrade) => {
                  const isPurchased = player.purchasedUpgrades.includes(upgrade.id);
                  const canAfford = player.credits >= upgrade.creditCost;
                  const isLocked = !!upgrade.unlockRequirement && (
                    (upgrade.unlockRequirement.minRank !== undefined && player.rank < upgrade.unlockRequirement.minRank) ||
                    (upgrade.unlockRequirement.storyFlag && !player.storyFlags[upgrade.unlockRequirement.storyFlag])
                  );

                  return (
                    <GlassCard
                      key={upgrade.id}
                      accentColor={isPurchased ? accentColor : isLocked ? C.textMuted : accentColor}
                      style={{ padding: 14, opacity: isLocked ? 0.5 : 1 }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
                        <div style={{ flex: 1 }}>
                          <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 2 }}>
                            <h3 style={{ fontFamily: "Manrope, sans-serif", fontWeight: 600, fontSize: 13, color: isPurchased ? accentColor : C.text, margin: 0 }}>
                              {upgrade.title}
                            </h3>
                            {isPurchased && (
                              <div style={{ padding: "1px 5px", borderRadius: 1, background: hexAlpha(C.green, 0.15), border: `1px solid ${hexAlpha(C.green, 0.3)}` }}>
                                <MonoLabel color={C.green} size={7}>ACTIVE</MonoLabel>
                              </div>
                            )}
                            {isLocked && (
                              <div style={{ padding: "1px 5px", borderRadius: 1, background: hexAlpha(C.textMuted, 0.15), border: `1px solid ${hexAlpha(C.textMuted, 0.3)}` }}>
                                <MonoLabel color={C.textMuted} size={7}>LOCKED</MonoLabel>
                              </div>
                            )}
                          </div>
                          <p style={{ fontFamily: "Manrope, sans-serif", fontSize: 11, color: C.textSec, margin: "0 0 6px", lineHeight: 1.4 }}>
                            {upgrade.description}
                          </p>
                          <div style={{ padding: "4px 8px", borderRadius: 1, background: hexAlpha(accentColor, 0.08), border: `1px solid ${hexAlpha(accentColor, 0.15)}`, display: "inline-block" }}>
                            <MonoLabel color={accentColor} size={8}>{upgrade.mechanicalBenefit}</MonoLabel>
                          </div>
                        </div>
                        <div style={{ marginLeft: 12, textAlign: "right", flexShrink: 0 }}>
                          <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 14, color: isPurchased ? C.green : canAfford ? C.gold : C.red, fontWeight: 700 }}>
                            {isPurchased ? "✓" : `${upgrade.creditCost}cr`}
                          </div>
                        </div>
                      </div>

                      {isLocked && upgrade.unlockRequirement && (
                        <div style={{ marginBottom: 8 }}>
                          <MonoLabel color={C.textMuted} size={8}>
                            UNLOCK: {upgrade.unlockRequirement.minRank !== undefined ? `Rank ${upgrade.unlockRequirement.minRank} required` : ""}
                            {upgrade.unlockRequirement.storyFlag ? ` · Complete story event` : ""}
                          </MonoLabel>
                        </div>
                      )}

                      {!isPurchased && !isLocked && (
                        <button
                          disabled={!canAfford}
                          onClick={() => purchaseUpgrade(upgrade.id)}
                          style={{
                            padding: "6px 12px",
                            marginTop: 8,
                            borderRadius: 2,
                            border: `1px solid ${canAfford ? hexAlpha(accentColor, 0.5) : hexAlpha(C.border, 0.4)}`,
                            background: canAfford ? hexAlpha(accentColor, 0.12) : "transparent",
                            color: canAfford ? accentColor : C.textMuted,
                            fontFamily: "JetBrains Mono, monospace",
                            fontSize: 9,
                            letterSpacing: "0.08em",
                            textTransform: "uppercase",
                            cursor: canAfford ? "pointer" : "not-allowed",
                          }}
                        >
                          {canAfford ? "PURCHASE" : "INSUFFICIENT CREDITS"}
                        </button>
                      )}
                    </GlassCard>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
