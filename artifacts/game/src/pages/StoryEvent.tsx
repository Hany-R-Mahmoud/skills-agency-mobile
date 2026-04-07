import { useGameStore } from "../store/gameStore";
import { GAME_EVENTS } from "../data/events";
import { DEPARTMENTS_BY_SLUG, ACCENT } from "../data/departments";
import { AGENTS_BY_ID } from "../data/agents";
import { C, hexAlpha } from "../lib/colors";
import { MonoLabel } from "../components/MonoLabel";
import { PortraitCard } from "../components/PortraitCard";
import { GlassCard } from "../components/GlassCard";

interface StoryEventProps {
  eventId: string;
  onDismiss: () => void;
}

export function StoryEvent({ eventId, onDismiss }: StoryEventProps) {
  const { dismissEvent } = useGameStore();
  const event = GAME_EVENTS.find((e) => e.id === eventId);

  if (!event) {
    onDismiss();
    return null;
  }

  const speaker = event.speakerId ? AGENTS_BY_ID[event.speakerId] : null;
  const speakerDept = speaker ? DEPARTMENTS_BY_SLUG[speaker.department] : null;
  const accentColor = speakerDept ? ACCENT[speakerDept.accent] : C.cyan;

  function handleChoice(choiceId: string) {
    dismissEvent(eventId, choiceId);
    onDismiss();
  }

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: hexAlpha(C.bg, 0.92),
        backdropFilter: "blur(12px)",
        zIndex: 1000,
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        padding: 16,
      }}
    >
      <div
        style={{
          background: C.bgCard,
          border: `1px solid ${hexAlpha(accentColor, 0.3)}`,
          borderRadius: 8,
          overflow: "hidden",
          maxWidth: 480,
          width: "100%",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            background: `linear-gradient(135deg, ${hexAlpha(accentColor, 0.15)}, ${C.bgCard})`,
            padding: 16,
            borderBottom: `1px solid ${hexAlpha(accentColor, 0.15)}`,
          }}
        >
          <MonoLabel color={accentColor} size={8}>
            {event.type === "story" ? "STORY EVENT" : event.type === "relationship" ? "RELATIONSHIP EVENT" : "DEPARTMENT EVENT"}
          </MonoLabel>
          <h2 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 18, color: C.text, margin: "4px 0 12px" }}>
            {event.title}
          </h2>

          {event.speakerId && (
            <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
              <PortraitCard
                agentId={event.speakerId}
                size={48}
                accent={speakerDept?.accent}
              />
              <div>
                <MonoLabel color={accentColor} size={8}>{event.speakerLabel}</MonoLabel>
                <div
                  style={{
                    background: hexAlpha(accentColor, 0.08),
                    border: `1px solid ${hexAlpha(accentColor, 0.15)}`,
                    borderRadius: 2,
                    padding: "8px 10px",
                    marginTop: 4,
                  }}
                >
                  <p style={{ fontFamily: "Manrope, sans-serif", fontSize: 12, color: C.text, lineHeight: 1.6, margin: 0 }}>
                    {event.narrative}
                  </p>
                </div>
              </div>
            </div>
          )}

          {!event.speakerId && (
            <p style={{ fontFamily: "Manrope, sans-serif", fontSize: 13, color: C.textSec, lineHeight: 1.6, margin: 0 }}>
              {event.narrative}
            </p>
          )}
        </div>

        <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 8 }}>
          <MonoLabel color={C.textMuted} size={8} style={{ marginBottom: 4 }}>
            YOUR RESPONSE
          </MonoLabel>
          {event.choices.map((choice) => (
            <button
              key={choice.id}
              onClick={() => handleChoice(choice.id)}
              style={{
                width: "100%",
                padding: "12px 14px",
                textAlign: "left",
                borderRadius: 4,
                border: `1px solid ${hexAlpha(accentColor, 0.25)}`,
                background: hexAlpha(accentColor, 0.06),
                cursor: "pointer",
                transition: "all 0.15s",
              }}
              onMouseOver={(e) => (e.currentTarget.style.borderColor = accentColor)}
              onMouseOut={(e) => (e.currentTarget.style.borderColor = hexAlpha(accentColor, 0.25))}
            >
              <p style={{ fontFamily: "Manrope, sans-serif", fontWeight: 600, fontSize: 13, color: C.text, margin: "0 0 4px", lineHeight: 1.4 }}>
                {choice.text}
              </p>
              <p style={{ fontFamily: "Manrope, sans-serif", fontSize: 11, color: C.textMuted, margin: 0, fontStyle: "italic", lineHeight: 1.4 }}>
                {choice.consequence}
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
