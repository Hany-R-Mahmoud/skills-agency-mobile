import React from "react";
import { Platform, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "@/hooks/useColors";
import {
  getDepartmentDownloads,
  getAgentDownloads,
  ACCENT_COLORS,
  getDepartmentBySlug,
  resolveDownloadUrl,
} from "@/lib/selectors";
import { PackRow } from "@/components/PackRow";
import { SectionHeader } from "@/components/SectionHeader";
import skillsData from "@/data/skills.json";

export default function DownloadsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const deptDownloads = getDepartmentDownloads();
  const agentDownloads = getAgentDownloads();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : 0;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.surfaceVoid }]}
      contentContainerStyle={{ paddingTop: topPad + 12, paddingBottom: bottomPad + 90, paddingHorizontal: 16 }}
      showsVerticalScrollIndicator={false}
    >
      <Text style={[styles.screenTitle, { color: colors.textPrimary, fontFamily: "Syne_700Bold" }]}>
        Packs
      </Text>
      <Text style={[styles.screenSub, { color: colors.textSecondary, fontFamily: "Manrope_400Regular" }]}>
        Download and deploy agent packs to your tools and workflows.
      </Text>

      <SectionHeader title="Full Agency Pack" accent={colors.primary} />
      <PackRow
        label={skillsData.downloads.agencyPack.label}
        description={skillsData.downloads.agencyPack.description}
        url={resolveDownloadUrl(skillsData.downloads.agencyPack.url)}
        size={skillsData.downloads.agencyPack.size}
        accent={colors.primary}
      />

      <SectionHeader title="Department Packs" accent={colors.amber} />
      {deptDownloads.map((d) => (
        <PackRow
          key={d.slug}
          label={d.label}
          description={d.description}
          url={d.url}
          size={d.size}
          accent={ACCENT_COLORS[d.accent]}
        />
      ))}

      <SectionHeader title="Individual Agent Packs" accent={colors.green} />
      {agentDownloads.map((a) => {
        const dept = getDepartmentBySlug(a.department);
        const accent = dept ? ACCENT_COLORS[dept.accent] : colors.green;
        return (
          <PackRow
            key={a.agentId}
            label={a.label}
            description={`${a.codename} · ${a.description}`}
            url={a.url}
            accent={accent}
          />
        );
      })}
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
    marginBottom: 6,
  },
  screenSub: {
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 8,
  },
});
