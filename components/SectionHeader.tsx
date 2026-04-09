import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useColors } from "@/hooks/useColors";

interface SectionHeaderProps {
  title: string;
  accent?: string;
}

export function SectionHeader({ title, accent }: SectionHeaderProps) {
  const colors = useColors();
  return (
    <View style={styles.container}>
      <View style={[styles.line, { backgroundColor: accent ?? colors.primary }]} />
      <Text
        style={[
          styles.title,
          { color: accent ?? colors.textSecondary, fontFamily: "JetBrainsMono_400Regular" },
        ]}
      >
        {title.toUpperCase()}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
    marginTop: 24,
  },
  line: {
    width: 3,
    height: 14,
    borderRadius: 1,
  },
  title: {
    fontSize: 11,
    letterSpacing: 2,
    fontWeight: "600",
  },
});
