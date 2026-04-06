import React from "react";
import { Image, StyleSheet, View } from "react-native";
import { useColors } from "@/hooks/useColors";
import { StatusPip } from "./StatusPip";
import type { AgentStatus } from "@/lib/types";

interface PortraitFrameProps {
  uri: string;
  status?: AgentStatus;
  size?: number;
  accent?: string;
}

export function PortraitFrame({ uri, status, size = 52, accent }: PortraitFrameProps) {
  const colors = useColors();
  return (
    <View
      style={[
        styles.wrapper,
        {
          width: size,
          height: size,
          borderColor: accent ? accent + "55" : colors.borderDefault,
        },
      ]}
    >
      <Image
        source={{ uri }}
        style={{ width: size, height: size, resizeMode: "cover" }}
        defaultSource={require("@/assets/images/icon.png")}
      />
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
  pip: {
    position: "absolute",
    bottom: 3,
    right: 3,
  },
});
