import React, { useState, useEffect } from "react";
import { useGameStore } from "./store/gameStore";
import { C } from "./lib/colors";

import { BottomNav, type GameTab } from "./components/BottomNav";
import { Onboarding } from "./pages/Onboarding";
import { HQCommandFloor } from "./pages/HQCommandFloor";
import { OperationsBoard } from "./pages/OperationsBoard";
import { AgentRoster } from "./pages/AgentRoster";
import { AgentDetail } from "./pages/AgentDetail";
import { DepartmentView } from "./pages/DepartmentView";
import { MissionPrep } from "./pages/MissionPrep";
import { MissionResolution } from "./pages/MissionResolution";
import { HQUpgrades } from "./pages/HQUpgrades";
import { Profile } from "./pages/Profile";
import { StoryEvent } from "./pages/StoryEvent";

interface NavState {
  tab: GameTab;
  screen: string;
  params?: Record<string, string>;
  history: Array<{ screen: string; params?: Record<string, string> }>;
}

export default function App() {
  const { player, pendingEvent, activeOperation, checkAndQueueEvents } = useGameStore();
  const [nav, setNav] = useState<NavState>({
    tab: "hq",
    screen: "hq",
    params: {},
    history: [],
  });

  useEffect(() => {
    checkAndQueueEvents();
  }, []);

  function navigateTo(screen: string, params?: Record<string, string>) {
    setNav((prev) => ({
      ...prev,
      screen,
      params: params ?? {},
      history: [...prev.history, { screen: prev.screen, params: prev.params }],
    }));
  }

  function goBack() {
    setNav((prev) => {
      const history = [...prev.history];
      const last = history.pop();
      return {
        ...prev,
        screen: last?.screen ?? prev.tab,
        params: last?.params ?? {},
        history,
      };
    });
  }

  function selectTab(tab: GameTab) {
    setNav({
      tab,
      screen: tab,
      params: {},
      history: [],
    });
  }

  if (!player.onboardingComplete) {
    return (
      <PhoneFrame>
        <Onboarding />
      </PhoneFrame>
    );
  }

  function renderScreen() {
    const { screen, params } = nav;

    if (screen === "hq") {
      return <HQCommandFloor onNavigate={navigateTo} />;
    }
    if (screen === "ops") {
      return <OperationsBoard onNavigate={navigateTo} />;
    }
    if (screen === "agents") {
      return <AgentRoster onNavigate={navigateTo} />;
    }
    if (screen === "agent-detail" && params?.agentId) {
      return <AgentDetail agentId={params.agentId} onBack={goBack} onNavigate={navigateTo} />;
    }
    if (screen === "departments" || screen?.startsWith("department-")) {
      const slug = screen.startsWith("department-") ? screen.replace("department-", "") : undefined;
      return <DepartmentView departmentSlug={slug} onNavigate={navigateTo} onBack={slug ? goBack : undefined} />;
    }
    if (screen === "mission-prep" && params?.operationId) {
      return (
        <MissionPrep
          operationId={params.operationId}
          onDeploy={() => navigateTo("resolution")}
          onBack={goBack}
        />
      );
    }
    if (screen === "resolution") {
      return <MissionResolution onComplete={() => selectTab("hq")} />;
    }
    if (screen === "upgrades") {
      return <HQUpgrades onNavigate={navigateTo} />;
    }
    if (screen === "profile") {
      return <Profile onNavigate={navigateTo} />;
    }

    return <HQCommandFloor onNavigate={navigateTo} />;
  }

  const currentTab = (() => {
    const { screen } = nav;
    if (screen === "hq" || screen.startsWith("department-")) return "hq";
    if (screen === "ops" || screen === "mission-prep" || screen === "resolution") return "ops";
    if (screen === "agents" || screen === "agent-detail") return "agents";
    if (screen === "departments") return "departments";
    if (screen === "upgrades") return "upgrades";
    if (screen === "profile") return "profile";
    return nav.tab;
  })();

  return (
    <PhoneFrame>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {renderScreen()}
      </div>
      <BottomNav
        active={currentTab as GameTab}
        onSelect={selectTab}
        hasActiveOp={!!activeOperation}
        hasPendingEvent={!!pendingEvent}
      />
      {pendingEvent && (
        <StoryEvent
          eventId={pendingEvent}
          onDismiss={() => {}}
        />
      )}
    </PhoneFrame>
  );
}

function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        width: "min(430px, 100vw)",
        height: "min(932px, 100dvh)",
        display: "flex",
        flexDirection: "column",
        background: C.bg,
        fontFamily: "Manrope, sans-serif",
        overflow: "hidden",
        position: "relative",
        borderRadius: "min(2.5vw, 12px)",
        boxShadow: "0 0 0 1px rgba(0,212,255,0.08), 0 0 60px rgba(0,0,0,0.8), 0 0 120px rgba(0,0,0,0.6)",
      }}
    >
      {children}
    </div>
  );
}
