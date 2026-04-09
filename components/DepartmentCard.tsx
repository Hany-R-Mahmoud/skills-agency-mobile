import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import type { Department } from "@/lib/types";
import { useColors } from "@/hooks/useColors";
import { ACCENT_COLORS } from "@/lib/selectors";
import { StatusPip } from "./StatusPip";

interface DepartmentCardProps {
  department: Department;
  onPress: () => void;
}

export function DepartmentCard({ department, onPress }: DepartmentCardProps) {
  const colors = useColors();
  const accent = ACCENT_COLORS[department.accent];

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
      testID={`department-card-${department.slug}`}
    >
      <View style={[styles.accentBar, { backgroundColor: accent }]} />
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={[styles.name, { color: colors.textPrimary, fontFamily: "Syne_700Bold" }]}>
            {department.name}
          </Text>
          <View style={styles.statusRow}>
            <StatusPip status="online" size={6} />
            <Text style={[styles.onlineCount, { color: accent, fontFamily: "JetBrainsMono_400Regular" }]}>
              {department.onlineCount}/{department.agentCount}
            </Text>
          </View>
        </View>
        <Text style={[styles.tagline, { color: colors.textSecondary, fontFamily: "Manrope_400Regular" }]}>
          {department.tagline}
        </Text>
        <View style={styles.footer}>
          <Text style={[styles.agentCount, { color: colors.textTertiary, fontFamily: "JetBrainsMono_400Regular" }]}>
            {department.agentCount} AGENTS
          </Text>
          <View style={[styles.badge, { borderColor: accent + "44", backgroundColor: accent + "11" }]}>
            <Text style={[styles.badgeText, { color: accent, fontFamily: "JetBrainsMono_400Regular" }]}>
              {department.slug.toUpperCase()}
            </Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    borderWidth: 1,
    borderRadius: 2,
    marginBottom: 10,
    overflow: "hidden",
  },
  accentBar: {
    width: 3,
  },
  content: {
    flex: 1,
    padding: 16,
    gap: 8,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  name: {
    fontSize: 17,
    fontWeight: "700",
    flex: 1,
    marginRight: 8,
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  onlineCount: {
    fontSize: 11,
  },
  tagline: {
    fontSize: 13,
    lineHeight: 18,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 4,
  },
  agentCount: {
    fontSize: 10,
    letterSpacing: 1.5,
  },
  badge: {
    borderWidth: 1,
    borderRadius: 2,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  badgeText: {
    fontSize: 9,
    letterSpacing: 1.5,
  },
});
