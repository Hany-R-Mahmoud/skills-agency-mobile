import { C, hexAlpha } from "../lib/colors";
import { MonoLabel } from "./MonoLabel";

export type GameTab = "hq" | "ops" | "agents" | "departments" | "upgrades" | "profile";

interface BottomNavProps {
  active: GameTab;
  onSelect: (tab: GameTab) => void;
  hasActiveOp?: boolean;
  hasPendingEvent?: boolean;
}

const TABS: Array<{ id: GameTab; label: string; icon: string }> = [
  { id: "hq", label: "HQ", icon: "⬡" },
  { id: "ops", label: "OPS", icon: "⊞" },
  { id: "agents", label: "AGENTS", icon: "◉" },
  { id: "departments", label: "DEPTS", icon: "▦" },
  { id: "upgrades", label: "UPGRADES", icon: "↑" },
  { id: "profile", label: "PROFILE", icon: "◈" },
];

export function BottomNav({ active, onSelect, hasActiveOp, hasPendingEvent }: BottomNavProps) {
  return (
    <div
      style={{
        display: "flex",
        background: C.bgCard,
        borderTop: `1px solid ${C.border}`,
        padding: "0 4px",
        paddingBottom: "env(safe-area-inset-bottom, 0px)",
      }}
    >
      {TABS.map((tab) => {
        const isActive = active === tab.id;
        const hasAlert = (tab.id === "ops" && hasActiveOp) || (tab.id === "hq" && hasPendingEvent);

        return (
          <button
            key={tab.id}
            onClick={() => onSelect(tab.id)}
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "8px 2px",
              background: "none",
              border: "none",
              cursor: "pointer",
              position: "relative",
              gap: 2,
            }}
          >
            {hasAlert && (
              <div
                style={{
                  position: "absolute",
                  top: 6,
                  right: "50%",
                  transform: "translateX(6px)",
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: C.amber,
                  boxShadow: `0 0 6px ${C.amber}`,
                }}
              />
            )}
            <div
              style={{
                fontSize: 16,
                color: isActive ? C.cyan : C.textMuted,
                lineHeight: 1,
              }}
            >
              {tab.icon}
            </div>
            <MonoLabel color={isActive ? C.cyan : C.textMuted} size={7}>
              {tab.label}
            </MonoLabel>
            {isActive && (
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: "20%",
                  right: "20%",
                  height: 2,
                  background: C.cyan,
                  borderRadius: 1,
                  boxShadow: `0 0 6px ${C.cyan}`,
                }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
