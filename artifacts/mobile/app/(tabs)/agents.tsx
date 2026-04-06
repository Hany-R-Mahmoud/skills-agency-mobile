import React, { useState } from "react";
import {
  FlatList,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "@/hooks/useColors";
import { getAllDepartments, searchAgents, ACCENT_COLORS } from "@/lib/selectors";
import { AgentCard } from "@/components/AgentCard";

const STATUS_OPTS: { value: string; label: string }[] = [
  { value: "", label: "ALL" },
  { value: "online", label: "ONLINE" },
  { value: "standby", label: "STANDBY" },
];

export default function AgentsScreen() {
  const colors = useColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState("");
  const [deptFilter, setDeptFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const departments = getAllDepartments();
  const results = searchAgents(query, deptFilter || undefined, statusFilter || undefined);
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : 0;

  return (
    <View style={[styles.container, { backgroundColor: colors.surfaceVoid }]}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <Text style={[styles.screenTitle, { color: colors.textPrimary, fontFamily: "Syne_700Bold" }]}>
          Agents
        </Text>
        <View
          style={[
            styles.searchBox,
            { backgroundColor: colors.surfaceLift, borderColor: colors.borderDefault },
          ]}
        >
          <Feather name="search" size={15} color={colors.textTertiary} />
          <TextInput
            style={[styles.searchInput, { color: colors.textPrimary, fontFamily: "Manrope_400Regular" }]}
            placeholder="Search agents, skills, playbooks..."
            placeholderTextColor={colors.textTertiary}
            value={query}
            onChangeText={setQuery}
            testID="agent-search"
          />
          {query.length > 0 && (
            <Pressable onPress={() => setQuery("")}>
              <Feather name="x" size={15} color={colors.textTertiary} />
            </Pressable>
          )}
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterScroll}
          contentContainerStyle={styles.filterRow}
        >
          {[{ slug: "", name: "All Depts" }, ...departments].map((d) => {
            const active = deptFilter === d.slug;
            const accent =
              "accent" in d ? ACCENT_COLORS[d.accent as keyof typeof ACCENT_COLORS] : colors.primary;
            return (
              <Pressable
                key={d.slug}
                onPress={() => setDeptFilter(d.slug)}
                style={[
                  styles.filterChip,
                  {
                    borderColor: active ? accent : colors.borderDefault,
                    backgroundColor: active ? accent + "18" : colors.surfaceLift,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.filterLabel,
                    { color: active ? accent : colors.textTertiary, fontFamily: "JetBrainsMono_400Regular" },
                  ]}
                >
                  {d.slug === "" ? "ALL" : d.slug.toUpperCase()}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={[styles.filterScroll, { marginTop: 6 }]}
          contentContainerStyle={styles.filterRow}
        >
          {STATUS_OPTS.map((opt) => {
            const active = statusFilter === opt.value;
            const statusColor =
              opt.value === "online" ? colors.green :
              opt.value === "standby" ? colors.amber : colors.primary;
            return (
              <Pressable
                key={opt.value}
                onPress={() => setStatusFilter(opt.value)}
                style={[
                  styles.filterChip,
                  {
                    borderColor: active ? statusColor : colors.borderDefault,
                    backgroundColor: active ? statusColor + "18" : colors.surfaceLift,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.filterLabel,
                    { color: active ? statusColor : colors.textTertiary, fontFamily: "JetBrainsMono_400Regular" },
                  ]}
                >
                  {opt.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <FlatList
        data={results}
        keyExtractor={(a) => a.id}
        contentContainerStyle={{ padding: 16, paddingBottom: bottomPad + 90 }}
        ListHeaderComponent={
          <Text style={[styles.resultCount, { color: colors.textTertiary, fontFamily: "JetBrainsMono_400Regular" }]}>
            {results.length} AGENT{results.length !== 1 ? "S" : ""}
          </Text>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Feather name="user-x" size={32} color={colors.textTertiary} />
            <Text style={[styles.emptyText, { color: colors.textTertiary, fontFamily: "Manrope_400Regular" }]}>
              No agents match your search
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <AgentCard
            agent={item}
            onPress={() => router.push(`/agent/${item.id}`)}
          />
        )}
        scrollEnabled={results.length > 0}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  screenTitle: {
    fontSize: 32,
    fontWeight: "800",
    marginBottom: 12,
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    borderRadius: 2,
    marginBottom: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
  },
  filterScroll: {
    marginHorizontal: -16,
  },
  filterRow: {
    paddingHorizontal: 16,
    gap: 6,
  },
  filterChip: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderWidth: 1,
    borderRadius: 2,
  },
  filterLabel: {
    fontSize: 9,
    letterSpacing: 1.5,
  },
  resultCount: {
    fontSize: 9,
    letterSpacing: 1.5,
    marginBottom: 12,
  },
  empty: {
    alignItems: "center",
    paddingTop: 40,
    gap: 10,
  },
  emptyText: {
    fontSize: 14,
  },
});
