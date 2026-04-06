import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import type { Agent } from "@/lib/types";
import { useColors } from "@/hooks/useColors";
import { getDepartmentBySlug, ACCENT_COLORS } from "@/lib/selectors";
import { StatusPip } from "./StatusPip";

interface AgentCardProps {
  agent: Agent;
  onPress: () => void;
  compact?: boolean;
}

export function AgentCard({ agent, onPress, compact }: AgentCardProps) {
  const colors = useColors();
  const dept = getDepartmentBySlug(agent.department);
  const accent = dept ? ACCENT_COLORS[dept.accent] : colors.primary;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: colors.surfaceLift,
          borderColor: pressed ? accent : colors.borderDefault,
          opacity: pressed ? 0.92 : 1,
        },
      ]}
      testID={`agent-card-${agent.id}`}
    >
      <View style={[styles.portraitWrapper, { borderColor: accent + "55" }]}>
        <Image
          source={{ uri: agent.portraitUrl }}
          style={styles.portrait}
          defaultSource={require("@/assets/images/icon.png")}
        />
        <View style={[styles.pipWrapper]}>
          <StatusPip status={agent.status} size={8} />
        </View>
      </View>
      <View style={styles.info}>
        <View style={styles.nameRow}>
          <Text style={[styles.name, { color: colors.textPrimary, fontFamily: "Syne_700Bold" }]}>
            {agent.name}
          </Text>
          <Text style={[styles.codename, { color: accent, fontFamily: "JetBrainsMono_400Regular" }]}>
            {agent.codename}
          </Text>
        </View>
        <Text style={[styles.role, { color: colors.textSecondary, fontFamily: "Manrope_400Regular" }]} numberOfLines={1}>
          {agent.role}
        </Text>
        {!compact && dept && (
          <Text style={[styles.dept, { color: accent, fontFamily: "JetBrainsMono_400Regular" }]}>
            {dept.name.toUpperCase()}
          </Text>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 12,
    borderWidth: 1,
    borderRadius: 2,
    marginBottom: 8,
  },
  portraitWrapper: {
    width: 52,
    height: 52,
    borderRadius: 2,
    borderWidth: 1,
    overflow: "hidden",
    position: "relative",
  },
  portrait: {
    width: 52,
    height: 52,
    resizeMode: "cover",
  },
  pipWrapper: {
    position: "absolute",
    bottom: 3,
    right: 3,
  },
  info: {
    flex: 1,
    gap: 3,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 8,
  },
  name: {
    fontSize: 15,
    fontWeight: "700",
  },
  codename: {
    fontSize: 10,
    letterSpacing: 1,
  },
  role: {
    fontSize: 12,
    lineHeight: 16,
  },
  dept: {
    fontSize: 9,
    letterSpacing: 1.5,
    marginTop: 2,
  },
});
