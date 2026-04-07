import { getPortrait } from "../lib/portraits";
import { C, ACCENT, hexAlpha } from "../lib/colors";
import type { DepartmentAccent } from "../data/departments";

interface PortraitCardProps {
  agentId: string;
  size?: number;
  accent?: DepartmentAccent;
  trustScore?: number;
  level?: number;
  showOverlay?: boolean;
  className?: string;
  onClick?: () => void;
}

export function PortraitCard({
  agentId,
  size = 56,
  accent,
  trustScore,
  level,
  showOverlay = false,
  className = "",
  onClick,
}: PortraitCardProps) {
  const src = getPortrait(agentId);
  const accentColor = accent ? ACCENT[accent] : C.cyan;

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: 2,
        border: `1px solid ${hexAlpha(accentColor, 0.4)}`,
        backgroundColor: hexAlpha(accentColor, 0.08),
        position: "relative",
        overflow: "hidden",
        cursor: onClick ? "pointer" : "default",
        flexShrink: 0,
      }}
      className={className}
      onClick={onClick}
    >
      {src ? (
        <img
          src={src}
          alt={agentId}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "top",
            display: "block",
          }}
        />
      ) : (
        <div
          style={{
            width: "100%",
            height: "100%",
            background: `linear-gradient(135deg, ${hexAlpha(accentColor, 0.2)}, ${hexAlpha(accentColor, 0.05)})`,
          }}
        />
      )}
      {showOverlay && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(to top, ${hexAlpha(accentColor, 0.6)}, transparent 60%)`,
          }}
        />
      )}
      {level !== undefined && (
        <div
          style={{
            position: "absolute",
            top: 2,
            left: 2,
            background: hexAlpha(C.bg, 0.85),
            border: `1px solid ${hexAlpha(accentColor, 0.5)}`,
            borderRadius: 1,
            padding: "1px 3px",
            fontSize: 8,
            fontFamily: "JetBrains Mono, monospace",
            color: accentColor,
            lineHeight: 1,
          }}
        >
          L{level}
        </div>
      )}
      {trustScore !== undefined && (
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 3,
            background: hexAlpha(C.bg, 0.6),
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${trustScore}%`,
              background: accentColor,
              transition: "width 0.3s ease",
            }}
          />
        </div>
      )}
    </div>
  );
}
