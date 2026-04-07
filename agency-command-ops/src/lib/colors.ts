import type { DepartmentAccent } from "../data/departments";

export const C = {
  bg: "#080A0E",
  bgCard: "#0F1218",
  bgInset: "#0A0D13",
  bgLift: "#141820",
  bgMid: "#1A1F28",

  text: "#E8ECF4",
  textSec: "#9AAABB",
  textMuted: "#5A6B80",

  border: "#1E2530",
  borderGhost: "#141820",

  cyan: "#00D4FF",
  amber: "#F5A623",
  coral: "#FF6B6B",
  green: "#4CAF82",
  purple: "#B07FD4",
  gold: "#D4A017",
  red: "#FF4444",
} as const;

export const ACCENT: Record<DepartmentAccent, string> = {
  cyan: C.cyan,
  amber: C.amber,
  coral: C.coral,
  green: C.green,
  purple: C.purple,
  gold: C.gold,
};

export function hexAlpha(hex: string, alpha: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}
