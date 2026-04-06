import React from "react";
import {
  Dimensions,
  FlatList,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "@/hooks/useColors";
import { getAllDepartments, getSiteStats, ACCENT_COLORS } from "@/lib/selectors";
import { DepartmentCard } from "@/components/DepartmentCard";
import { StatCard } from "@/components/StatCard";

const { width } = Dimensions.get("window");

export default function HomeScreen() {
  const colors = useColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const stats = getSiteStats();
  const departments = getAllDepartments();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : 0;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.surfaceVoid }]}
      contentContainerStyle={{ paddingBottom: bottomPad + 90 }}
      showsVerticalScrollIndicator={false}
    >
      <LinearGradient
        colors={[colors.surfaceVoid, colors.surfaceInset, colors.surfaceVoid]}
        style={[styles.hero, { paddingTop: topPad + 20 }]}
      >
        <View style={styles.heroInner}>
          <View style={[styles.versionBadge, { borderColor: colors.primary + "44", backgroundColor: colors.primary + "11" }]}>
            <Text style={[styles.versionText, { color: colors.primary, fontFamily: "JetBrainsMono_400Regular" }]}>
              THE AGENCY v{stats.version}
            </Text>
          </View>
          <Text style={[styles.heroTitle, { color: colors.textPrimary, fontFamily: "Syne_700Bold" }]}>
            COMMAND{"\n"}FLOOR
          </Text>
          <Text style={[styles.heroSub, { color: colors.textSecondary, fontFamily: "Manrope_400Regular" }]}>
            {stats.onlineAgents} agents online across {stats.totalDepartments} departments. Mission ready.
          </Text>
          <View style={[styles.divider, { backgroundColor: colors.primary }]} />
        </View>
        <View style={[styles.gridLines, { borderColor: colors.borderGhost }]} />
      </LinearGradient>

      <View style={styles.statsRow}>
        <StatCard label="Agents" value={String(stats.totalAgents)} accent={colors.primary} />
        <StatCard label="Depts" value={String(stats.totalDepartments)} accent={colors.amber} />
        <StatCard label="Playbooks" value={String(stats.totalPlaybooks)} accent={colors.green} />
        <StatCard label="Online" value={String(stats.onlineAgents)} accent={colors.cyan} />
      </View>

      <View style={styles.section}>
        <View style={[styles.sectionHeader]}>
          <View style={[styles.sectionLine, { backgroundColor: colors.amber }]} />
          <Text style={[styles.sectionTitle, { color: colors.textSecondary, fontFamily: "JetBrainsMono_400Regular" }]}>
            DEPARTMENTS
          </Text>
        </View>
        {departments.map((dept) => (
          <DepartmentCard
            key={dept.slug}
            department={dept}
            onPress={() => router.push(`/department/${dept.slug}`)}
          />
        ))}
      </View>

      <View style={[styles.ctaBlock, { backgroundColor: colors.surfaceLift, borderColor: colors.borderDefault }]}>
        <Text style={[styles.ctaTitle, { color: colors.textPrimary, fontFamily: "Syne_700Bold" }]}>
          Full Agency Pack
        </Text>
        <Text style={[styles.ctaSub, { color: colors.textSecondary, fontFamily: "Manrope_400Regular" }]}>
          All 19 agents, all playbooks, complete invocation library.
        </Text>
        <Pressable
          onPress={() => router.push("/downloads")}
          style={({ pressed }) => [
            styles.ctaBtn,
            { backgroundColor: colors.primary, opacity: pressed ? 0.8 : 1 },
          ]}
        >
          <Text style={[styles.ctaBtnText, { color: colors.surfaceVoid, fontFamily: "Manrope_600SemiBold" }]}>
            Download Packs
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  hero: {
    paddingHorizontal: 20,
    paddingBottom: 32,
    position: "relative",
    overflow: "hidden",
  },
  heroInner: {
    zIndex: 1,
  },
  gridLines: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderWidth: 0,
    opacity: 0.15,
  },
  versionBadge: {
    alignSelf: "flex-start",
    borderWidth: 1,
    borderRadius: 2,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginBottom: 16,
  },
  versionText: {
    fontSize: 10,
    letterSpacing: 2,
  },
  heroTitle: {
    fontSize: 52,
    fontWeight: "800",
    lineHeight: 54,
    letterSpacing: -1,
    marginBottom: 14,
  },
  heroSub: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 20,
    maxWidth: width * 0.72,
  },
  divider: {
    width: 40,
    height: 2,
    borderRadius: 1,
  },
  statsRow: {
    flexDirection: "row",
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  section: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
    marginTop: 8,
  },
  sectionLine: {
    width: 3,
    height: 14,
    borderRadius: 1,
  },
  sectionTitle: {
    fontSize: 11,
    letterSpacing: 2,
    fontWeight: "600",
  },
  ctaBlock: {
    margin: 16,
    marginTop: 8,
    padding: 20,
    borderWidth: 1,
    borderRadius: 2,
    gap: 8,
  },
  ctaTitle: {
    fontSize: 18,
    fontWeight: "700",
  },
  ctaSub: {
    fontSize: 13,
    lineHeight: 18,
  },
  ctaBtn: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 2,
    alignItems: "center",
    marginTop: 8,
  },
  ctaBtnText: {
    fontSize: 14,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
});
