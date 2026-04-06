import React from "react";
import { Alert, Clipboard, Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import type { AgentInvocation } from "@/lib/types";
import { useColors } from "@/hooks/useColors";

interface InvocationCardProps {
  invocation: AgentInvocation;
  accent?: string;
}

export function InvocationCard({ invocation, accent }: InvocationCardProps) {
  const colors = useColors();

  const handleCopy = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (Platform.OS === "web") {
      try {
        await navigator.clipboard.writeText(invocation.command);
      } catch {
        Clipboard.setString(invocation.command);
      }
    } else {
      Clipboard.setString(invocation.command);
    }
    Alert.alert("Copied", "Invocation command copied to clipboard.");
  };

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.surfaceInset,
          borderColor: accent ? accent + "33" : colors.borderDefault,
        },
      ]}
    >
      <View style={styles.header}>
        <Text style={[styles.label, { color: accent ?? colors.primary, fontFamily: "JetBrainsMono_400Regular" }]}>
          {invocation.label.toUpperCase()}
        </Text>
        <Pressable onPress={handleCopy} style={styles.copyBtn} testID="copy-invocation">
          <Feather name="copy" size={14} color={colors.textTertiary} />
        </Pressable>
      </View>
      <Text
        style={[styles.command, { color: colors.textSecondary, fontFamily: "JetBrainsMono_400Regular" }]}
        numberOfLines={4}
      >
        {invocation.command}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 2,
    padding: 14,
    marginBottom: 10,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  label: {
    fontSize: 10,
    letterSpacing: 1.5,
  },
  copyBtn: {
    padding: 4,
  },
  command: {
    fontSize: 12,
    lineHeight: 18,
  },
});
