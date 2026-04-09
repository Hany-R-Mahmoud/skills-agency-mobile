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
  getAgentById,
  getDepartmentBySlug,
  getRelatedAgents,
  ACCENT_COLORS,
  resolveDownloadUrl,
} from "@/lib/selectors";
import { getPortraitSource } from "@/lib/assets";
import { AgentCard } from "@/components/AgentCard";
import { InvocationCard } from "@/components/InvocationCard";
import { SectionHeader } from "@/components/SectionHeader";
import { SkillChip } from "@/components/SkillChip";
import { StatusPip } from "@/components/StatusPip";

const PORTRAIT_BLURHASH = "L02_mQ00~q9Ft7-;ofM{9Fof9FRj";

export default function AgentDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colors = useColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const agent = getAgentById(id ?? "");
  const dept = agent ? getDepartmentBySlug(agent.department) : undefined;
  const related = agent ? getRelatedAgents(agent.id) : [];
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : 0;

  if (!agent) {
    return (
      <View style={[styles.notFound, { backgroundColor: colors.surfaceVoid }]}>
        <Text style={[styles.notFoundText, { color: colors.textTertiary }]}>Agent not found</Text>
      </View>
    );
  }

  const accent = dept ? ACCENT_COLORS[dept.accent] : colors.primary;
  const portraitSource = getPortraitSource(agent.id);

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.surfaceVoid }]}
      contentContainerStyle={{ paddingBottom: bottomPad + 90 }}
      showsVerticalScrollIndicator={false}
    >
      <View style={[styles.heroWrapper, { paddingTop: topPad }]}>
        {portraitSource ? (
          <Image
            source={portraitSource}
            style={StyleSheet.absoluteFill}
            contentFit="cover"
            contentPosition="top"
            placeholder={PORTRAIT_BLURHASH}
            transition={300}
            cachePolicy="memory-disk"
          />
        ) : (
          <View style={[StyleSheet.absoluteFill, { backgroundColor: accent + "22" }]} />
        )}
        <LinearGradient
          colors={[colors.surfaceVoid + "00", colors.surfaceVoid + "99", colors.surfaceVoid]}
          style={StyleSheet.absoluteFill}
        />
        <Pressable
          onPress={() => router.back()}
          style={[styles.backBtn, { top: topPad + 4, backgroundColor: colors.surfaceInset + "CC", borderColor: colors.borderDefault }]}
        >
          <Feather name="arrow-left" size={18} color={colors.textPrimary} />
        </Pressable>
        <View style={styles.heroContent}>
          <View style={styles.deptRow}>
            {dept && (
              <Pressable onPress={() => router.push(`/department/${dept.slug}`)}>
                <Text style={[styles.deptLabel, { color: accent, fontFamily: "JetBrainsMono_400Regular" }]}>
                  {dept.name.toUpperCase()}
                </Text>
              </Pressable>
            )}
          </View>
          <Text style={[styles.agentName, { color: colors.textPrimary, fontFamily: "Syne_700Bold" }]}>
            {agent.name}
          </Text>
          <View style={styles.codenameRow}>
            <View style={[styles.codeBadge, { borderColor: accent + "55", backgroundColor: accent + "11" }]}>
              <Text style={[styles.codeText, { color: accent, fontFamily: "JetBrainsMono_400Regular" }]}>
                {agent.codename}
              </Text>
            </View>
            <StatusPip status={agent.status} size={8} />
            <Text style={[styles.statusText, { color: colors.textTertiary, fontFamily: "JetBrainsMono_400Regular" }]}>
              {agent.status.toUpperCase()}
            </Text>
          </View>
          <Text style={[styles.role, { color: colors.textSecondary, fontFamily: "Manrope_400Regular" }]}>
            {agent.role}
          </Text>
        </View>
      </View>

      <View style={styles.body}>
        <View style={[styles.voiceCard, { backgroundColor: colors.surfaceLift, borderColor: accent + "44", borderLeftColor: accent }]}>
          <Feather name="mic" size={12} color={accent} style={{ marginRight: 6 }} />
          <Text style={[styles.voiceLine, { color: colors.textSecondary, fontFamily: "Manrope_400Regular" }]}>
            "{agent.voiceLine}"
          </Text>
        </View>

        <SectionHeader title="About" accent={accent} />
        <Text style={[styles.aboutText, { color: colors.textSecondary, fontFamily: "Manrope_400Regular" }]}>
          {agent.about}
        </Text>

        <SectionHeader title="Skills" accent={accent} />
        <View style={styles.skillsRow}>
          {agent.skills.map((s) => (
            <SkillChip key={s} label={s} accent={accent} />
          ))}
        </View>

        <SectionHeader title="Best Used When" accent={accent} />
        {agent.bestUsedWhen.map((item, idx) => (
          <View key={idx} style={[styles.bestWhenItem, { borderLeftColor: accent }]}>
            <Text style={[styles.bestWhenText, { color: colors.textSecondary, fontFamily: "Manrope_400Regular" }]}>
              {item}
            </Text>
          </View>
        ))}

        <SectionHeader title="Invocations" accent={accent} />
        {agent.invocations.map((inv) => (
          <InvocationCard key={inv.label} invocation={inv} accent={accent} />
        ))}

        <SectionHeader title="Playbooks" accent={accent} />
        {agent.playbooks.map((pb) => (
          <View
            key={pb.title}
            style={[styles.playbookCard, { backgroundColor: colors.surfaceLift, borderColor: colors.borderDefault }]}
          >
            <Text style={[styles.playbookTitle, { color: colors.textPrimary, fontFamily: "Syne_700Bold" }]}>
              {pb.title}
            </Text>
            <Text style={[styles.playbookDesc, { color: colors.textSecondary, fontFamily: "Manrope_400Regular" }]}>
              {pb.description}
            </Text>
          </View>
        ))}

        {agent.achievements.length > 0 && (
          <>
            <SectionHeader title="Achievements" accent={accent} />
            {agent.achievements.map((ach) => (
              <View
                key={ach.title}
                style={[styles.achCard, { backgroundColor: accent + "11", borderColor: accent + "44" }]}
              >
                <Feather name="award" size={14} color={accent} />
                <View style={styles.achInfo}>
                  <Text style={[styles.achTitle, { color: accent, fontFamily: "Manrope_600SemiBold" }]}>
                    {ach.title}
                  </Text>
                  <Text style={[styles.achDesc, { color: colors.textSecondary, fontFamily: "Manrope_400Regular" }]}>
                    {ach.description}
                  </Text>
                </View>
              </View>
            ))}
          </>
        )}

        {related.length > 0 && (
          <>
            <SectionHeader title="Related Agents" accent={accent} />
            {related.map((ra) => (
              <AgentCard
                key={ra.id}
                agent={ra}
                onPress={() => router.push(`/agent/${ra.id}`)}
              />
            ))}
          </>
        )}

        <Pressable
          onPress={() => Linking.openURL(resolveDownloadUrl(agent.downloadUrl))}
          style={({ pressed }) => [
            styles.downloadBtn,
            { borderColor: accent, backgroundColor: accent + "11", opacity: pressed ? 0.8 : 1 },
          ]}
        >
          <Feather name="download" size={16} color={accent} />
          <Text style={[styles.downloadBtnText, { color: accent, fontFamily: "Manrope_600SemiBold" }]}>
            Download {agent.name} Pack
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
  heroWrapper: { height: 360, position: "relative", justifyContent: "flex-end" },
  backBtn: {
    position: "absolute", left: 16,
    width: 36, height: 36, borderRadius: 2, borderWidth: 1,
    alignItems: "center", justifyContent: "center",
  },
  heroContent: { padding: 20, paddingBottom: 16, gap: 6 },
  deptRow: { flexDirection: "row", alignItems: "center" },
  deptLabel: { fontSize: 9, letterSpacing: 2 },
  agentName: { fontSize: 34, fontWeight: "800", lineHeight: 38 },
  codenameRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  codeBadge: { borderWidth: 1, borderRadius: 2, paddingHorizontal: 8, paddingVertical: 3 },
  codeText: { fontSize: 10, letterSpacing: 1.5 },
  statusText: { fontSize: 10, letterSpacing: 1.5 },
  role: { fontSize: 13, lineHeight: 18 },
  body: { padding: 16, gap: 2 },
  voiceCard: { flexDirection: "row", alignItems: "flex-start", padding: 14, borderWidth: 1, borderLeftWidth: 3, borderRadius: 2, marginBottom: 4 },
  voiceLine: { flex: 1, fontSize: 13, lineHeight: 20, fontStyle: "italic" },
  aboutText: { fontSize: 13, lineHeight: 20 },
  skillsRow: { flexDirection: "row", flexWrap: "wrap" },
  bestWhenItem: { borderLeftWidth: 2, paddingLeft: 12, paddingVertical: 8, marginBottom: 6 },
  bestWhenText: { fontSize: 13, lineHeight: 18 },
  playbookCard: { borderWidth: 1, borderRadius: 2, padding: 14, marginBottom: 8, gap: 6 },
  playbookTitle: { fontSize: 15, fontWeight: "700" },
  playbookDesc: { fontSize: 13, lineHeight: 18 },
  achCard: { flexDirection: "row", alignItems: "flex-start", gap: 10, borderWidth: 1, borderRadius: 2, padding: 14, marginBottom: 8 },
  achInfo: { flex: 1, gap: 4 },
  achTitle: { fontSize: 13, fontWeight: "600" },
  achDesc: { fontSize: 12, lineHeight: 17 },
  downloadBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, paddingVertical: 14, borderWidth: 1, borderRadius: 2, marginTop: 12 },
  downloadBtnText: { fontSize: 14, fontWeight: "600" },
});
