import React from "react";
import { ActionSheetIOS, Alert, Linking, Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useColors } from "@/hooks/useColors";

interface PackRowProps {
  label: string;
  description: string;
  url: string;
  size?: string;
  accent?: string;
}

export function PackRow({ label, description, url, size, accent }: PackRowProps) {
  const colors = useColors();

  const handlePress = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (Platform.OS === "ios") {
      ActionSheetIOS.showActionSheetWithOptions(
        {
          options: ["Open in Browser", "Share URL", "Cancel"],
          cancelButtonIndex: 2,
          title: label,
        },
        async (idx) => {
          if (idx === 0) await Linking.openURL(url);
          if (idx === 1) await Linking.openURL(url);
        }
      );
    } else {
      Alert.alert(label, description, [
        { text: "Open in Browser", onPress: () => Linking.openURL(url) },
        { text: "Cancel", style: "cancel" },
      ]);
    }
  };

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [
        styles.row,
        {
          backgroundColor: colors.surfaceLift,
          borderColor: pressed ? (accent ?? colors.primary) : colors.borderDefault,
          opacity: pressed ? 0.9 : 1,
        },
      ]}
      testID={`pack-row-${label}`}
    >
      <View style={[styles.iconWrap, { backgroundColor: (accent ?? colors.primary) + "18" }]}>
        <Feather name="archive" size={18} color={accent ?? colors.primary} />
      </View>
      <View style={styles.info}>
        <Text style={[styles.label, { color: colors.textPrimary, fontFamily: "Manrope_600SemiBold" }]}>
          {label}
        </Text>
        <Text style={[styles.desc, { color: colors.textTertiary, fontFamily: "Manrope_400Regular" }]} numberOfLines={1}>
          {description}
        </Text>
        {size && (
          <Text style={[styles.size, { color: colors.textTertiary, fontFamily: "JetBrainsMono_400Regular" }]}>
            {size}
          </Text>
        )}
      </View>
      <Feather name="download" size={16} color={accent ?? colors.primary} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 14,
    borderWidth: 1,
    borderRadius: 2,
    marginBottom: 8,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  info: {
    flex: 1,
    gap: 2,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
  },
  desc: {
    fontSize: 12,
  },
  size: {
    fontSize: 10,
    letterSpacing: 0.5,
  },
});
