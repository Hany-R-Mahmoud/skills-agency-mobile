import { C, hexAlpha } from "../lib/colors";

interface ProgressBarProps {
  value: number;
  max?: number;
  color?: string;
  height?: number;
  label?: string;
  showValue?: boolean;
}

export function ProgressBar({
  value,
  max = 100,
  color = C.cyan,
  height = 4,
  label,
  showValue = false,
}: ProgressBarProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div style={{ width: "100%" }}>
      {(label || showValue) && (
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
          {label && (
            <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 9, color: C.textMuted, textTransform: "uppercase", letterSpacing: "0.08em" }}>
              {label}
            </span>
          )}
          {showValue && (
            <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 9, color: color }}>
              {value}/{max}
            </span>
          )}
        </div>
      )}
      <div
        style={{
          width: "100%",
          height,
          background: hexAlpha(color, 0.15),
          borderRadius: 2,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${pct}%`,
            background: color,
            borderRadius: 2,
            transition: "width 0.4s ease",
            boxShadow: `0 0 8px ${hexAlpha(color, 0.4)}`,
          }}
        />
      </div>
    </div>
  );
}
