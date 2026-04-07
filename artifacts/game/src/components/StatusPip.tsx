import { C } from "../lib/colors";

type PipStatus = "online" | "standby" | "offline" | "active" | "ready";

interface StatusPipProps {
  status: PipStatus;
  size?: number;
}

const PIP_COLOR: Record<PipStatus, string> = {
  online: C.green,
  standby: C.amber,
  offline: C.textMuted,
  active: C.cyan,
  ready: C.green,
};

export function StatusPip({ status, size = 8 }: StatusPipProps) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        backgroundColor: PIP_COLOR[status],
        flexShrink: 0,
        boxShadow: `0 0 ${size / 2}px ${PIP_COLOR[status]}88`,
      }}
    />
  );
}
