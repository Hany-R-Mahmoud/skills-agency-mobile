import { C } from "../lib/colors";

interface MonoLabelProps {
  children: React.ReactNode;
  color?: string;
  size?: number;
  style?: React.CSSProperties;
}

export function MonoLabel({ children, color = C.textMuted, size = 10, style }: MonoLabelProps) {
  return (
    <span
      style={{
        fontFamily: "JetBrains Mono, monospace",
        fontSize: size,
        color,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        ...style,
      }}
    >
      {children}
    </span>
  );
}
