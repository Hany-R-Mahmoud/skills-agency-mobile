import { Image } from "expo-image";
import React from "react";
import {
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "@/hooks/useColors";
import {
  getDepartmentBySlug,
  getAgentsByDepartment,
  ACCENT_COLORS,
  resolveDownloadUrl,
} from "@/lib/selectors";
import { getDepartmentHeroSource } from "@/lib/assets";
import { AgentCard } from "@/components/AgentCard";
import { SectionHeader } from "@/components/SectionHeader";
import { StatCard } from "@/components/StatCard";

const HERO_BLURHASH = "L02_mQ00~q9Ft7-;ofM{9Fof9FRj";

export default function DepartmentDetailScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const colors = useColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const dept = getDepartmentBySlug(slug ?? "");
  const agents = getAgentsByDepartment(slug ?? "");
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : 0;

  if (!dept) {
    return (
      <View style={[styles.notFound, { backgroundColor: colors.surfaceVoid }]}>
        <Text style={[styles.notFoundText, { color: colors.textTertiary }]}>Department not found</Text>
      </View>
    );
  }

  const accent = ACCENT_COLORS[dept.accent];
  const heroSource = getDepartmentHeroSource(slug ?? "");

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.surfaceVoid }]}
      contentContainerStyle={{ paddingBottom: bottomPad + 90 }}
      showsVerticalScrollIndicator={false}
    >
      <View style={[styles.hero, { paddingTop: topPad }]}>
        {heroSource ? (
          <Image
            source={heroSource}
            style={StyleSheet.absoluteFill}
            contentFit="cover"
            placeholder={HERO_BLURHASH}
            transition={300}
            cachePolicy="memory-disk"
          />
        ) : (
          <View style={[StyleSheet.absoluteFill, { backgroundColor: accent + "18" }]} />
        )}
        <LinearGradient
          colors={[colors.surfaceVoid + "00", colors.surfaceVoid + "CC", colors.surfaceVoid]}
          style={StyleSheet.absoluteFill}
        />
        <Pressable
          onPress={() => router.back()}
          style={[styles.backBtn, { top: topPad + 4, backgroundColor: colors.surfaceInset + "CC", borderColor: colors.borderDefault }]}
        >
          <Feather name="arrow-left" size={18} color={colors.textPrimary} />
        </Pressable>
        <View style={styles.heroContent}>
          <View style={[styles.accentBadge, { borderColor: accent + "55", backgroundColor: accent + "18" }]}>
            <Text style={[styles.accentBadgeText, { color: accent, fontFamily: "JetBrainsMono_400Regular" }]}>
              {dept.slug.toUpperCase()}
            </Text>
          </View>
          <Text style={[styles.heroTitle, { color: colors.textPrimary, fontFamily: "Syne_700Bold" }]}>
            {dept.name}
          </Text>
          <Text style={[styles.heroTagline, { color: colors.textSecondary, fontFamily: "Manrope_400Regular" }]}>
            {dept.tagline}
          </Text>
        </View>
      </View>

      <View style={styles.body}>
        <Text style={[styles.description, { color: colors.textSecondary, fontFamily: "Manrope_400Regular" }]}>
          {dept.description}
        </Text>

        <View style={styles.metricsRow}>
          {dept.metrics.map((m) => (
            <StatCard key={m.label} label={m.label} value={m.value} unit={m.unit} accent={accent} />
          ))}
        </View>

        <SectionHeader title="Operations Feed" accent={accent} />
        {dept.feed.map((item) => (
          <View
            key={item.id}
            style={[styles.feedItem, { borderLeftColor: accent, backgroundColor: colors.surfaceLift }]}
          >
            <Text style={[styles.feedText, { color: colors.textSecondary, fontFamily: "Manrope_400Regular" }]}>
              {item.text}
            </Text>
            <Text style={[styles.feedTime, { color: colors.textTertiary, fontFamily: "JetBrainsMono_400Regular" }]}>
              {item.time}
            </Text>
          </View>
        ))}

        <SectionHeader title="Systems" accent={accent} />
        <View style={[styles.systemsCard, { backgroundColor: colors.surfaceLift, borderColor: colors.borderDefault }]}>
          {dept.systems.map((sys, idx) => (
            <View
              key={sys.label}
              style={[
                styles.systemRow,
                idx < dept.systems.length - 1 && { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.borderGhost },
              ]}
            >
              <Text style={[styles.systemLabel, { color: colors.textSecondary, fontFamily: "Manrope_400Regular" }]}>
                {sys.label}
              </Text>
              <View style={styles.systemStatus}>
                <View
                  style={[
                    styles.systemPip,
                    {
                      backgroundColor:
                        sys.status === "operational" ? colors.green :
                        sys.status === "degraded" ? colors.amber : colors.destructive,
                    },
                  ]}
                />
                <Text style={[styles.systemStatusText, { color: colors.textTertiary, fontFamily: "JetBrainsMono_400Regular" }]}>
                  {sys.status.toUpperCase()}
                </Text>
              </View>
            </View>
          ))}
        </View>

        <SectionHeader title={`Agents (${agents.length})`} accent={accent} />
        {agents.map((agent) => (
          <AgentCard
            key={agent.id}
            agent={agent}
            onPress={() => router.push(`/agent/${agent.id}`)}
            compact
          />
        ))}

        <Pressable
          onPress={() => Linking.openURL(resolveDownloadUrl(dept.downloadUrl))}
          style={({ pressed }) => [
            styles.downloadBtn,
            { borderColor: accent, backgroundColor: accent + "11", opacity: pressed ? 0.8 : 1 },
          ]}
        >
          <Feather name="download" size={16} color={accent} />
          <Text style={[styles.downloadBtnText, { color: accent, fontFamily: "Manrope_600SemiBold" }]}>
            Download {dept.name} Pack
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  notFound: { flex: 1, alignItems: "center", justifyContent: "center" },
  notFoundText: { fontSize: 16 },
  hero: { height: 300, position: "relative", justifyContent: "flex-end" },
  backBtn: {
    position: "absolute", left: 16,
    width: 36, height: 36, borderRadius: 2, borderWidth: 1,
    alignItems: "center", justifyContent: "center",
  },
  heroContent: { padding: 20, paddingBottom: 16, gap: 6 },
  accentBadge: { alignSelf: "flex-start", borderWidth: 1, borderRadius: 2, paddingHorizontal: 10, paddingVertical: 3 },
  accentBadgeText: { fontSize: 9, letterSpacing: 2 },
  heroTitle: { fontSize: 28, fontWeight: "800", lineHeight: 32 },
  heroTagline: { fontSize: 13, lineHeight: 18 },
  body: { padding: 16, gap: 2 },
  description: { fontSize: 13, lineHeight: 20, marginBottom: 8 },
  metricsRow: { flexDirection: "row", gap: 8, marginBottom: 4 },
  feedItem: { borderLeftWidth: 2, paddingLeft: 12, paddingVertical: 10, paddingRight: 12, marginBottom: 6, borderRadius: 2, gap: 4 },
  feedText: { fontSize: 13, lineHeight: 18 },
  feedTime: { fontSize: 10, letterSpacing: 0.5 },
  systemsCard: { borderWidth: 1, borderRadius: 2, overflow: "hidden", marginBottom: 4 },
  systemRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 14, paddingVertical: 12 },
  systemLabel: { fontSize: 13 },
  systemStatus: { flexDirection: "row", alignItems: "center", gap: 6 },
  systemPip: { width: 6, height: 6, borderRadius: 3 },
  systemStatusText: { fontSize: 9, letterSpacing: 1.5 },
  downloadBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, paddingVertical: 14, borderWidth: 1, borderRadius: 2, marginTop: 12 },
  downloadBtnText: { fontSize: 14, fontWeight: "600" },
});
