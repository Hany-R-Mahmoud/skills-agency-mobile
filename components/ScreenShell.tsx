import React from "react";
import { Platform, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "@/hooks/useColors";

interface ScreenShellProps {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  scrollable?: boolean;
  paddingHorizontal?: number;
}

export function ScreenShell({
  title,
  subtitle,
  children,
  scrollable = true,
  paddingHorizontal = 16,
}: ScreenShellProps) {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : 0;

  const header =
    title || subtitle ? (
      <View style={[styles.header, { paddingHorizontal }]}>
        {title && (
          <Text
            style={[styles.title, { color: colors.textPrimary, fontFamily: "Syne_700Bold" }]}
          >
            {title}
          </Text>
        )}
        {subtitle && (
          <Text
            style={[styles.subtitle, { color: colors.textSecondary, fontFamily: "Manrope_400Regular" }]}
          >
            {subtitle}
          </Text>
        )}
      </View>
    ) : null;

  if (!scrollable) {
    return (
      <View
        style={[
          styles.container,
          {
            backgroundColor: colors.surfaceVoid,
            paddingTop: topPad + 12,
            paddingBottom: bottomPad,
          },
        ]}
      >
        {header}
        {children}
      </View>
    );
  }

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.surfaceVoid }]}
      contentContainerStyle={{
        paddingTop: topPad + 12,
        paddingBottom: bottomPad + 90,
        paddingHorizontal,
      }}
      showsVerticalScrollIndicator={false}
    >
      {header}
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    gap: 4,
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
  },
  subtitle: {
    fontSize: 13,
    lineHeight: 18,
  },
});
