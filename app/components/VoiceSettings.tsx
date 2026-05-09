"use client";

import { VOICES, LANGUAGES } from "@/app/lib/constants";
import { VoiceStyle } from "@/app/lib/types";

interface VoiceSettingsProps {
  voice: VoiceStyle;
  language: string;
  speed: number;
  onVoiceChange: (v: VoiceStyle) => void;
  onLanguageChange: (l: string) => void;
  onSpeedChange: (s: number) => void;
}

const VOICE_ICONS: Record<VoiceStyle, string> = {
  Friendly:      "😊",
  Formal:        "👔",
  Energetic:     "⚡",
  Calm:          "🌊",
  Authoritative: "🎯",
};

export default function VoiceSettings({
  voice, language, speed,
  onVoiceChange, onLanguageChange, onSpeedChange,
}: VoiceSettingsProps) {
  return (
    <div>
      <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.25rem", fontWeight: 700, marginBottom: 6 }}>
        Voice &amp; Style
      </h2>
      <p style={{ fontSize: "0.85rem", color: "var(--text2)", marginBottom: 28 }}>
        Customize how your avatar sounds and delivers the script
      </p>

      {/* Voice chips */}
      <div style={{ marginBottom: 28 }}>
        <label style={{ fontSize: "0.72rem", fontWeight: 600, color: "var(--text2)", textTransform: "uppercase", letterSpacing: "0.8px", display: "block", marginBottom: 12 }}>
          Voice Style
        </label>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          {VOICES.map(v => {
            const isActive = voice === v;
            return (
              <button
                key={v}
                onClick={() => onVoiceChange(v)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                  padding: "9px 16px",
                  borderRadius: 40,
                  border: `1px solid ${isActive ? "var(--accent)" : "var(--border)"}`,
                  background: isActive ? "rgba(56,189,248,0.1)" : "var(--surface2)",
                  color: isActive ? "var(--accent)" : "var(--text2)",
                  fontFamily: "var(--font-body)",
                  fontWeight: 500,
                  fontSize: "0.84rem",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  boxShadow: isActive ? "0 0 14px rgba(56,189,248,0.2)" : "none",
                }}
              >
                <span>{VOICE_ICONS[v]}</span>
                {v}
              </button>
            );
          })}
        </div>
      </div>

      {/* Language + Speed row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* Language */}
        <div>
          <label style={{ fontSize: "0.72rem", fontWeight: 600, color: "var(--text2)", textTransform: "uppercase", letterSpacing: "0.8px", display: "block", marginBottom: 10 }}>
            Language
          </label>
          <div style={{ position: "relative" }}>
            <select
              value={language}
              onChange={e => onLanguageChange(e.target.value)}
              style={{
                width: "100%",
                background: "var(--surface2)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-sm)",
                color: "var(--text)",
                fontFamily: "var(--font-body)",
                fontSize: "0.88rem",
                padding: "11px 36px 11px 14px",
                appearance: "none",
                cursor: "pointer",
                outline: "none",
                transition: "border-color 0.2s",
              }}
              onFocus={e => (e.target.style.borderColor = "rgba(56,189,248,0.4)")}
              onBlur={e  => (e.target.style.borderColor = "var(--border)")}
            >
              {LANGUAGES.map(l => (
                <option key={l} value={l} style={{ background: "#1e293b" }}>{l}</option>
              ))}
            </select>
            <span style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", color: "var(--text2)", pointerEvents: "none", fontSize: "0.7rem" }}>▾</span>
          </div>
        </div>

        {/* Speed */}
        <div>
          <label style={{ fontSize: "0.72rem", fontWeight: 600, color: "var(--text2)", textTransform: "uppercase", letterSpacing: "0.8px", display: "block", marginBottom: 10 }}>
            Speaking Speed — <span style={{ color: "var(--accent)", fontVariantNumeric: "tabular-nums" }}>{speed.toFixed(1)}×</span>
          </label>
          <div style={{ display: "flex", alignItems: "center", gap: 12, paddingTop: 4 }}>
            <span style={{ fontSize: "0.72rem", color: "var(--text2)" }}>0.5×</span>
            <input
              type="range"
              min={0.5}
              max={2}
              step={0.1}
              value={speed}
              onChange={e => onSpeedChange(parseFloat(e.target.value))}
              style={{ flex: 1, accentColor: "var(--accent)", cursor: "pointer", height: 4 }}
            />
            <span style={{ fontSize: "0.72rem", color: "var(--text2)" }}>2×</span>
          </div>
        </div>
      </div>

      {/* Preview card */}
      <div style={{
        marginTop: 28,
        padding: "16px 20px",
        background: "var(--surface2)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-md)",
        display: "flex",
        alignItems: "center",
        gap: 16,
      }}>
        <div style={{ fontSize: "2rem" }}>{VOICE_ICONS[voice]}</div>
        <div>
          <div style={{ fontSize: "0.82rem", fontWeight: 600, color: "var(--text)", marginBottom: 2 }}>
            {voice} · {language} · {speed.toFixed(1)}× speed
          </div>
          <div style={{ fontSize: "0.75rem", color: "var(--text2)" }}>
            Your avatar will speak with this configuration
          </div>
        </div>
      </div>
    </div>
  );
}
