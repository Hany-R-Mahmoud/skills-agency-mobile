import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useColors } from "@/hooks/useColors";

interface SkillChipProps {
  label: string;
  accent?: string;
}

export function SkillChip({ label, accent }: SkillChipProps) {
  const colors = useColors();
  return (
    <View
      style={[
        styles.chip,
        {
          borderColor: accent ? accent + "44" : colors.borderDefault,
          backgroundColor: accent ? accent + "11" : colors.surfaceInset,
        },
      ]}
    >
      <Text
        style={[
          styles.label,
          { color: accent ?? colors.textSecondary, fontFamily: "JetBrainsMono_400Regular" },
        ]}
      >
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderWidth: 1,
    borderRadius: 2,
    marginRight: 6,
    marginBottom: 6,
  },
  label: {
    fontSize: 11,
    letterSpacing: 0.5,
  },
});
