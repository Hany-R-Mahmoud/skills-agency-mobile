import { useState } from "react";
import { useGameStore } from "../store/gameStore";
import { C, hexAlpha } from "../lib/colors";
import { HQ_HERO } from "../lib/portraits";
import { MonoLabel } from "../components/MonoLabel";

const STEPS = [
  {
    title: "WELCOME TO\nTHE AGENCY",
    body: "You have been appointed Command Director of The Agency — the most advanced AI operations team in existence. 19 specialized agents across 6 departments await your leadership.",
    cta: "BEGIN BRIEFING",
  },
  {
    title: "YOUR MISSION",
    body: "Deploy agents on operations. Manage department health. Navigate narrative decisions. Build trust. Rise from Junior Recruit to Director through achievement — not luck.",
    cta: "UNDERSTOOD",
  },
  {
    title: "THE GAME LOOP",
    body: "Review HQ state → Choose an operation → Assemble your squad → Make decisions under pressure → Apply consequences → Upgrade the Agency → Repeat.",
    cta: "READY TO COMMAND",
  },
  {
    title: "FIRST OPERATION",
    body: "Your first operation — OPERATION: First Contact — is already in your queue. Deploy Co-Pilot and Pilot. Trust the briefing. Make calls with confidence.",
    cta: "ENTER COMMAND FLOOR",
  },
];

export function Onboarding() {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("Commander");
  const { completeOnboarding, setPlayerName, player } = useGameStore();

  const current = STEPS[step];
  const isLast = step === STEPS.length - 1;

  function handleNext() {
    if (isLast) {
      setPlayerName(name);
      completeOnboarding();
    } else {
      setStep((s) => s + 1);
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: C.bg,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${HQ_HERO})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.12,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(to bottom, ${C.bg}88, ${C.bg}DD, ${C.bg})`,
        }}
      />

      <div
        style={{
          position: "relative",
          maxWidth: 480,
          width: "100%",
          textAlign: "center",
        }}
      >
        <MonoLabel color={C.cyan} size={10}>
          THE AGENCY: COMMAND OPS
        </MonoLabel>

        <div style={{ marginTop: 32, marginBottom: 8 }}>
          <MonoLabel color={C.textMuted} size={9}>
            STEP {step + 1} / {STEPS.length}
          </MonoLabel>
        </div>

        <h1
          style={{
            fontFamily: "Syne, sans-serif",
            fontWeight: 700,
            fontSize: 36,
            color: C.text,
            whiteSpace: "pre-line",
            lineHeight: 1.1,
            marginBottom: 24,
          }}
        >
          {current.title}
        </h1>

        <p
          style={{
            fontFamily: "Manrope, sans-serif",
            fontSize: 15,
            color: C.textSec,
            lineHeight: 1.6,
            marginBottom: 40,
          }}
        >
          {current.body}
        </p>

        {step === 0 && (
          <div style={{ marginBottom: 32 }}>
            <MonoLabel color={C.textMuted} size={9} style={{ display: "block", marginBottom: 8 }}>
              YOUR DESIGNATION
            </MonoLabel>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Commander"
              style={{
                width: "100%",
                padding: "12px 16px",
                background: C.bgLift,
                border: `1px solid ${hexAlpha(C.cyan, 0.3)}`,
                borderRadius: 2,
                color: C.text,
                fontFamily: "Manrope, sans-serif",
                fontSize: 15,
                outline: "none",
                boxSizing: "border-box",
              }}
            />
          </div>
        )}

        <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 32 }}>
          {STEPS.map((_, i) => (
            <div
              key={i}
              style={{
                width: i === step ? 24 : 6,
                height: 6,
                borderRadius: 3,
                background: i === step ? C.cyan : hexAlpha(C.cyan, 0.25),
                transition: "all 0.3s",
              }}
            />
          ))}
        </div>

        <button
          onClick={handleNext}
          style={{
            width: "100%",
            padding: "16px 32px",
            background: hexAlpha(C.cyan, 0.12),
            border: `1px solid ${hexAlpha(C.cyan, 0.4)}`,
            borderRadius: 2,
            color: C.cyan,
            fontFamily: "JetBrains Mono, monospace",
            fontSize: 12,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            cursor: "pointer",
            transition: "all 0.2s",
          }}
          onMouseOver={(e) => {
            (e.target as HTMLButtonElement).style.background = hexAlpha(C.cyan, 0.2);
          }}
          onMouseOut={(e) => {
            (e.target as HTMLButtonElement).style.background = hexAlpha(C.cyan, 0.12);
          }}
        >
          {current.cta}
        </button>
      </div>
    </div>
  );
}
