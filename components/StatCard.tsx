import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useColors } from "@/hooks/useColors";

interface StatCardProps {
  label: string;
  value: string;
  unit?: string;
  accent?: string;
}

export function StatCard({ label, value, unit, accent }: StatCardProps) {
  const colors = useColors();
  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.surfaceLift,
          borderColor: colors.borderDefault,
        },
      ]}
    >
      <Text style={[styles.value, { color: accent ?? colors.primary, fontFamily: "Syne_700Bold" }]}>
        {value}
        {unit && <Text style={[styles.unit, { color: colors.textTertiary }]}>{unit}</Text>}
      </Text>
      <Text style={[styles.label, { color: colors.textTertiary, fontFamily: "JetBrainsMono_400Regular" }]}>
        {label.toUpperCase()}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    padding: 14,
    borderWidth: 1,
    borderRadius: 2,
    minWidth: 80,
  },
  value: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 4,
  },
  unit: {
    fontSize: 12,
  },
  label: {
    fontSize: 9,
    letterSpacing: 1.5,
  },
});
