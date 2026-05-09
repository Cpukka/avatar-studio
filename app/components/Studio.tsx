"use client";

import { useState } from "react";
import { StudioState, Step } from "@/app/lib/types";
import Stepper from "./Stepper";
import AvatarGrid from "./AvatarGrid";
import ScriptEditor from "./ScriptEditor";
import VoiceSettings from "./VoiceSettings";
import PreviewPlayer from "./PreviewPlayer";

const INITIAL_STATE: StudioState = {
  selectedAvatar: null,
  script: "",
  topic: "",
  voice: "Friendly",
  language: "English",
  speed: 1.0,
};

function canProceed(step: Step, state: StudioState): boolean {
  if (step === 0) return state.selectedAvatar !== null;
  if (step === 1) return state.script.trim().length > 10;
  return true;
}

export default function Studio() {
  const [step, setStep]   = useState<Step>(0);
  const [state, setState] = useState<StudioState>(INITIAL_STATE);

  const update = <K extends keyof StudioState>(key: K, val: StudioState[K]) =>
    setState(prev => ({ ...prev, [key]: val }));

  const next = () => setStep(s => Math.min(s + 1, 3) as Step);
  const back = () => setStep(s => Math.max(s - 1, 0) as Step);

  return (
    <div style={{ minHeight: "100dvh", background: "var(--bg)", backgroundImage: "radial-gradient(ellipse 70% 50% at 15% -5%, rgba(56,189,248,0.07), transparent 55%), radial-gradient(ellipse 55% 40% at 85% 105%, rgba(129,140,248,0.06), transparent 55%)" }}>

      {/* ── Header ── */}
      <header style={{
        padding: "16px 24px",
        borderBottom: "1px solid var(--border)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        backdropFilter: "blur(14px)",
        position: "sticky",
        top: 0,
        zIndex: 100,
        background: "rgba(7,11,18,0.82)",
      }}>
        <div style={{
          fontFamily: "var(--font-display)",
          fontWeight: 800,
          fontSize: "1.35rem",
          background: "linear-gradient(130deg, var(--accent), var(--accent2))",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          letterSpacing: "-0.5px",
        }}>
          ✦ AvatarStudio
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{
            background: "rgba(56,189,248,0.1)",
            border: "1px solid rgba(56,189,248,0.22)",
            color: "var(--accent)",
            fontSize: "0.67rem",
            fontWeight: 700,
            padding: "3px 10px",
            borderRadius: 20,
            letterSpacing: "0.8px",
            textTransform: "uppercase",
            fontFamily: "var(--font-display)",
          }}>Beta</span>
        </div>
      </header>

      {/* ── Main ── */}
      <main style={{ maxWidth: 860, margin: "0 auto", padding: "36px 16px 100px" }}>

        <Stepper current={step} />

        {/* Card */}
        <div style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius-lg)",
          padding: "clamp(20px, 4vw, 36px)",
          animation: "fadeUp 0.35s ease both",
        }}>
          {step === 0 && (
            <AvatarGrid
              selected={state.selectedAvatar}
              onSelect={id => update("selectedAvatar", id)}
            />
          )}

          {step === 1 && (
            <ScriptEditor
              script={state.script}
              topic={state.topic}
              voice={state.voice}
              language={state.language}
              onScriptChange={s => update("script", s)}
              onTopicChange={t => update("topic", t)}
            />
          )}

          {step === 2 && (
            <VoiceSettings
              voice={state.voice}
              language={state.language}
              speed={state.speed}
              onVoiceChange={v => update("voice", v)}
              onLanguageChange={l => update("language", l)}
              onSpeedChange={s => update("speed", s)}
            />
          )}

          {step === 3 && (
            <PreviewPlayer
              avatarId={state.selectedAvatar}
              script={state.script}
              voice={state.voice}
              language={state.language}
              speed={state.speed}
            />
          )}

          {/* ── Navigation ── */}
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: 32,
            paddingTop: 24,
            borderTop: "1px solid var(--border)",
          }}>
            {/* Back */}
            {step > 0 ? (
              <button
                onClick={back}
                style={{
                  display: "flex", alignItems: "center", gap: 6,
                  padding: "10px 20px",
                  borderRadius: "var(--radius-sm)",
                  border: "1px solid var(--border)",
                  background: "var(--surface2)",
                  color: "var(--text)",
                  fontFamily: "var(--font-display)",
                  fontWeight: 600,
                  fontSize: "0.85rem",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
              >
                ← Back
              </button>
            ) : <div />}

            {/* Next / step indicator */}
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <span style={{ fontSize: "0.75rem", color: "var(--text2)" }}>
                Step {step + 1} of 4
              </span>

              {step < 3 && (
                <button
                  onClick={next}
                  disabled={!canProceed(step, state)}
                  style={{
                    display: "flex", alignItems: "center", gap: 8,
                    padding: "10px 22px",
                    borderRadius: "var(--radius-sm)",
                    border: "none",
                    background: canProceed(step, state)
                      ? "linear-gradient(135deg, var(--accent), #0ea5e9)"
                      : "var(--surface3)",
                    color: canProceed(step, state) ? "#04111f" : "var(--text2)",
                    fontFamily: "var(--font-display)",
                    fontWeight: 700,
                    fontSize: "0.85rem",
                    cursor: canProceed(step, state) ? "pointer" : "not-allowed",
                    boxShadow: canProceed(step, state) ? "0 4px 18px rgba(56,189,248,0.25)" : "none",
                    transition: "all 0.2s",
                  }}
                >
                  {step === 2 ? "Go to Preview" : "Next"} →
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Bottom hint */}
        <p style={{ textAlign: "center", fontSize: "0.73rem", color: "var(--text2)", marginTop: 24, opacity: 0.6 }}>
          AvatarStudio uses the Anthropic API for AI script generation · All processing is server-side
        </p>
      </main>
    </div>
  );
}
