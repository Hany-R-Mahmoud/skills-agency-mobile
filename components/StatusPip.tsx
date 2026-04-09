import React from "react";
import { StyleSheet, View } from "react-native";
import type { AgentStatus } from "@/lib/types";
import { useColors } from "@/hooks/useColors";

interface StatusPipProps {
  status: AgentStatus;
  size?: number;
}

export function StatusPip({ status, size = 8 }: StatusPipProps) {
  const colors = useColors();
  const color =
    status === "online"
      ? colors.green
      : status === "standby"
        ? colors.amber
        : colors.mutedForeground;
  return (
    <View
      style={[
        styles.pip,
        { width: size, height: size, borderRadius: size / 2, backgroundColor: color },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  pip: {},
});
