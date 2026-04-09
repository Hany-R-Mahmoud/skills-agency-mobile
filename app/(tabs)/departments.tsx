import React from "react";
import { Platform, ScrollView, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "@/hooks/useColors";
import { getAllDepartments } from "@/lib/selectors";
import { DepartmentCard } from "@/components/DepartmentCard";

export default function DepartmentsScreen() {
  const colors = useColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const departments = getAllDepartments();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : 0;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.surfaceVoid }]}
      contentContainerStyle={{ paddingTop: topPad + 12, paddingBottom: bottomPad + 90, paddingHorizontal: 16 }}
      showsVerticalScrollIndicator={false}
    >
      <Text style={[styles.screenTitle, { color: colors.textPrimary, fontFamily: "Syne_700Bold" }]}>
        Departments
      </Text>
      <Text style={[styles.screenSub, { color: colors.textSecondary, fontFamily: "Manrope_400Regular" }]}>
        {departments.length} active departments. Full operational coverage.
      </Text>
      <View style={styles.list}>
        {departments.map((dept) => (
          <DepartmentCard
            key={dept.slug}
            department={dept}
            onPress={() => router.push(`/department/${dept.slug}`)}
          />
        ))}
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
    marginBottom: 6,
  },
  screenSub: {
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 20,
  },
  list: {
    gap: 2,
  },
});
