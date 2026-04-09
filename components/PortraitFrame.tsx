import { Image } from "expo-image";
import React from "react";
import { StyleSheet, View } from "react-native";
import { getPortraitSource } from "@/lib/assets";
import { useColors } from "@/hooks/useColors";
import { StatusPip } from "./StatusPip";
import type { AgentStatus } from "@/lib/types";

interface PortraitFrameProps {
  agentId: string;
  status?: AgentStatus;
  size?: number;
  accent?: string;
}

const BLURHASH = "L02_mQ00~q9Ft7-;ofM{9Fof9FRj";

export function PortraitFrame({ agentId, status, size = 52, accent }: PortraitFrameProps) {
  const colors = useColors();
  const source = getPortraitSource(agentId);

  return (
    <View
      style={[
        styles.wrapper,
        {
          width: size,
          height: size,
          borderColor: accent ? accent + "66" : colors.borderDefault,
          backgroundColor: accent ? accent + "18" : colors.surfaceInset,
        },
      ]}
    >
      {source ? (
        <Image
          source={source}
          style={{ width: size, height: size }}
          contentFit="cover"
          contentPosition="top"
          placeholder={BLURHASH}
          transition={200}
          cachePolicy="memory-disk"
        />
      ) : (
        <View style={[styles.fallback, { backgroundColor: accent ? accent + "22" : colors.surfaceInset }]} />
      )}
      {status && (
        <View style={styles.pip}>
          <StatusPip status={status} size={8} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: 2,
    borderWidth: 1,
    overflow: "hidden",
    position: "relative",
  },
  fallback: {
    flex: 1,
  },
  pip: {
    position: "absolute",
    bottom: 3,
    right: 3,
  },
});
