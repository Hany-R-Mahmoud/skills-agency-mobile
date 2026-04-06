import React from "react";
import { Platform, Pressable, ScrollView, StyleSheet, Switch, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "@/hooks/useColors";
import { useTheme, ThemeMode } from "@/context/ThemeContext";
import { SectionHeader } from "@/components/SectionHeader";
import skillsData from "@/data/skills.json";

interface SettingRowProps {
  label: string;
  sublabel?: string;
  right?: React.ReactNode;
}

function SettingRow({ label, sublabel, right }: SettingRowProps) {
  const colors = useColors();
  return (
    <View style={[styles.settingRow, { borderBottomColor: colors.borderGhost }]}>
      <View style={styles.settingLeft}>
        <Text style={[styles.settingLabel, { color: colors.textPrimary, fontFamily: "Manrope_600SemiBold" }]}>
          {label}
        </Text>
        {sublabel && (
          <Text style={[styles.settingSub, { color: colors.textTertiary, fontFamily: "Manrope_400Regular" }]}>
            {sublabel}
          </Text>
        )}
      </View>
      {right}
    </View>
  );
}

const THEME_OPTIONS: { value: ThemeMode; label: string }[] = [
  { value: "system", label: "System" },
  { value: "dark", label: "Dark" },
  { value: "light", label: "Light" },
];

export default function SettingsScreen() {
  const colors = useColors();
  const { mode, setMode } = useTheme();
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : 0;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.surfaceVoid }]}
      contentContainerStyle={{ paddingTop: topPad + 12, paddingBottom: bottomPad + 90 }}
      showsVerticalScrollIndicator={false}
    >
      <Text style={[styles.screenTitle, { color: colors.textPrimary, fontFamily: "Syne_700Bold", paddingHorizontal: 16 }]}>
        Settings
      </Text>

      <View style={{ paddingHorizontal: 16 }}>
        <SectionHeader title="Appearance" accent={colors.cyan} />
      </View>
      <View style={[styles.card, { backgroundColor: colors.surfaceLift, borderColor: colors.borderDefault, marginHorizontal: 16 }]}>
        <Text style={[styles.themeLabel, { color: colors.textTertiary, fontFamily: "JetBrainsMono_400Regular" }]}>
          THEME
        </Text>
        <View style={styles.themeRow}>
          {THEME_OPTIONS.map((opt) => {
            const active = mode === opt.value;
            return (
              <Pressable
                key={opt.value}
                onPress={() => setMode(opt.value)}
                style={[
                  styles.themeBtn,
                  {
                    backgroundColor: active ? colors.primary + "22" : "transparent",
                    borderColor: active ? colors.primary : colors.borderDefault,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.themeBtnText,
                    { color: active ? colors.primary : colors.textSecondary, fontFamily: "Manrope_600SemiBold" },
                  ]}
                >
                  {opt.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={{ paddingHorizontal: 16 }}>
        <SectionHeader title="Audio" accent={colors.amber} />
      </View>
      <View style={[styles.card, { backgroundColor: colors.surfaceLift, borderColor: colors.borderDefault, marginHorizontal: 16 }]}>
        <SettingRow
          label="Audio Enabled"
          sublabel="Coming in a future update"
          right={<Switch value={false} disabled thumbColor={colors.textTertiary} trackColor={{ false: colors.borderDefault, true: colors.primary }} />}
        />
        <SettingRow
          label="UI Sounds"
          sublabel="Tap and navigation audio cues"
          right={<Switch value={false} disabled thumbColor={colors.textTertiary} trackColor={{ false: colors.borderDefault, true: colors.primary }} />}
        />
      </View>

      <View style={{ paddingHorizontal: 16 }}>
        <SectionHeader title="About" accent={colors.green} />
      </View>
      <View style={[styles.card, { backgroundColor: colors.surfaceLift, borderColor: colors.borderDefault, marginHorizontal: 16 }]}>
        <SettingRow label="Product" right={
          <Text style={[styles.settingValue, { color: colors.textTertiary, fontFamily: "JetBrainsMono_400Regular" }]}>
            The Agency
          </Text>
        } />
        <SettingRow label="Version" right={
          <Text style={[styles.settingValue, { color: colors.textTertiary, fontFamily: "JetBrainsMono_400Regular" }]}>
            {skillsData.meta.version}
          </Text>
        } />
        <SettingRow label="Agents" right={
          <Text style={[styles.settingValue, { color: colors.textTertiary, fontFamily: "JetBrainsMono_400Regular" }]}>
            {skillsData.meta.totalAgents} public
          </Text>
        } />
        <SettingRow label="Last Updated" right={
          <Text style={[styles.settingValue, { color: colors.textTertiary, fontFamily: "JetBrainsMono_400Regular" }]}>
            {skillsData.meta.lastUpdated}
          </Text>
        } />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  screenTitle: {
    fontSize: 32,
    fontWeight: "800",
    marginBottom: 8,
  },
  card: {
    borderWidth: 1,
    borderRadius: 2,
    overflow: "hidden",
    marginBottom: 4,
  },
  themeLabel: {
    fontSize: 9,
    letterSpacing: 1.5,
    padding: 14,
    paddingBottom: 8,
  },
  themeRow: {
    flexDirection: "row",
    gap: 8,
    padding: 14,
    paddingTop: 4,
  },
  themeBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 2,
    borderWidth: 1,
    alignItems: "center",
  },
  themeBtnText: {
    fontSize: 13,
    fontWeight: "600",
  },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  settingLeft: {
    flex: 1,
    gap: 2,
  },
  settingLabel: {
    fontSize: 14,
  },
  settingSub: {
    fontSize: 11,
  },
  settingValue: {
    fontSize: 12,
  },
});
