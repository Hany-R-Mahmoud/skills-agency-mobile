import { C, hexAlpha } from "../lib/colors";

interface GlassCardProps {
  children: React.ReactNode;
  accentColor?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
  className?: string;
}

export function GlassCard({ children, accentColor, style, onClick, className }: GlassCardProps) {
  return (
    <div
      className={className}
      onClick={onClick}
      style={{
        background: `linear-gradient(135deg, ${hexAlpha(accentColor ?? C.cyan, 0.04)}, ${hexAlpha(C.bgCard, 0.95)})`,
        border: `1px solid ${accentColor ? hexAlpha(accentColor, 0.2) : C.border}`,
        borderRadius: 4,
        backdropFilter: "blur(8px)",
        cursor: onClick ? "pointer" : "default",
        transition: "border-color 0.2s",
        ...style,
      }}
    >
      {children}
    </div>
  );
}
