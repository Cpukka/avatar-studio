"use client";

import { useState, useEffect, useRef } from "react";
import { Avatar, VoiceStyle } from "@/app/lib/types";
import { AVATARS } from "@/app/lib/constants";

interface PreviewPlayerProps {
  avatarId: number | null;
  script: string;
  voice: VoiceStyle;
  language: string;
  speed: number;
}

export default function PreviewPlayer({ avatarId, script, voice, language, speed }: PreviewPlayerProps) {
  const [progress, setProgress]   = useState(0);
  const [generating, setGenerating] = useState(false);
  const [ready, setReady]         = useState(false);
  const [playing, setPlaying]     = useState(false);
  const [typeText, setTypeText]   = useState("");
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const typeRef     = useRef<ReturnType<typeof setInterval> | null>(null);

  const avatar: Avatar | undefined = AVATARS.find(a => a.id === avatarId);

  // Typewriter
  useEffect(() => {
    if (!playing || !script) return;
    setTypeText("");
    let i = 0;
    const delay = Math.max(20, 60 / speed);
    typeRef.current = setInterval(() => {
      if (i < script.length) {
        setTypeText(script.slice(0, ++i));
      } else {
        clearInterval(typeRef.current!);
      }
    }, delay);
    return () => { if (typeRef.current) clearInterval(typeRef.current); };
  }, [playing, script, speed]);

  const handleGenerate = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setGenerating(true);
    setReady(false);
    setPlaying(false);
    setProgress(0);
    setTypeText("");
    let p = 0;
    intervalRef.current = setInterval(() => {
      p += Math.random() * 7 + 2;
      if (p >= 100) {
        clearInterval(intervalRef.current!);
        setProgress(100);
        setGenerating(false);
        setReady(true);
        setPlaying(true);
      } else {
        setProgress(Math.round(p));
      }
    }, 220);
  };

  const handleReplay = () => {
    setPlaying(false);
    setTimeout(() => setPlaying(true), 80);
  };

  useEffect(() => () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (typeRef.current)     clearInterval(typeRef.current);
  }, []);

  const PROGRESS_LABELS = [
    [0,  20,  "Initialising avatar..."],
    [20, 45,  "Syncing lip movements..."],
    [45, 70,  "Rendering frames..."],
    [70, 90,  "Encoding audio..."],
    [90, 100, "Finalising export..."],
  ] as const;

  const progressLabel = PROGRESS_LABELS.find(([min, max]) => progress >= min && progress < max)?.[2] ?? "Finalising...";

  return (
    <div>
      <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.25rem", fontWeight: 700, marginBottom: 6 }}>
        Preview &amp; Export
      </h2>
      <p style={{ fontSize: "0.85rem", color: "var(--text2)", marginBottom: 20 }}>
        Generate your video and download it when ready
      </p>

      {/* Meta chips */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
        {[
          [`${avatar?.emoji ?? "🤖"} ${avatar?.name ?? "—"}`, "Avatar"],
          [voice, "Voice"],
          [language, "Language"],
          [`${speed.toFixed(1)}×`, "Speed"],
        ].map(([val, lbl]) => (
          <div key={lbl} style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            background: "var(--surface2)",
            border: "1px solid var(--border)",
            borderRadius: 8,
            padding: "5px 12px",
            fontSize: "0.77rem",
            color: "var(--text2)",
          }}>
            {lbl}: <span style={{ color: "var(--text)", fontWeight: 600 }}>{val}</span>
          </div>
        ))}
      </div>

      {/* Video player */}
      <div style={{
        background: "#000",
        borderRadius: "var(--radius-lg)",
        aspectRatio: "16/9",
        position: "relative",
        overflow: "hidden",
        border: "1px solid var(--border)",
        marginBottom: 20,
      }}>
        {/* Glow bg */}
        <div style={{
          position: "absolute", inset: 0,
          background: `radial-gradient(ellipse at 50% 30%, rgba(${avatar ? "56,189,248" : "56,189,248"},0.07), transparent 70%)`,
        }} />

        {/* Scanline overlay */}
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.08) 2px, rgba(0,0,0,0.08) 4px)",
          zIndex: 2,
        }} />

        {/* Avatar */}
        <div style={{
          position: "absolute",
          top: "50%", left: "50%",
          transform: "translate(-50%, -60%)",
          fontSize: "clamp(3rem, 10vw, 5.5rem)",
          animation: playing ? "float 3s ease-in-out infinite" : "none",
          zIndex: 3,
          filter: playing ? "drop-shadow(0 0 20px rgba(56,189,248,0.4))" : "none",
          transition: "filter 0.5s",
        }}>
          {avatar?.emoji ?? "🤖"}
        </div>

        {/* Status overlay when idle */}
        {!ready && !generating && (
          <div style={{
            position: "absolute", inset: 0, display: "flex",
            alignItems: "center", justifyContent: "center",
            flexDirection: "column", gap: 8, zIndex: 4,
          }}>
            <div style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.3)", fontFamily: "var(--font-display)" }}>
              ▶ Click Generate to preview
            </div>
          </div>
        )}

        {/* Subtitles */}
        <div style={{
          position: "absolute",
          bottom: 14, left: 14, right: 14,
          background: "rgba(0,0,0,0.72)",
          borderRadius: 8,
          padding: "10px 14px",
          fontSize: "clamp(0.75rem, 2.2vw, 0.9rem)",
          lineHeight: 1.45,
          color: "#fff",
          backdropFilter: "blur(6px)",
          minHeight: 44,
          zIndex: 5,
        }}>
          {playing ? (
            <>
              {typeText}
              {typeText.length < script.length && (
                <span style={{
                  display: "inline-block",
                  width: 2, height: "1em",
                  background: "var(--accent)",
                  marginLeft: 2,
                  verticalAlign: "text-bottom",
                  animation: "blink 0.8s infinite",
                }} />
              )}
            </>
          ) : ready ? (
            <span style={{ color: "rgba(255,255,255,0.45)" }}>↺ Press Replay to watch again</span>
          ) : (
            <span style={{ color: "rgba(255,255,255,0.3)" }}>Subtitles will appear here...</span>
          )}
        </div>
      </div>

      {/* Progress bar */}
      {generating && (
        <div style={{ marginBottom: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.77rem", color: "var(--text2)", marginBottom: 8 }}>
            <span>{progressLabel}</span>
            <span style={{ fontVariantNumeric: "tabular-nums", color: "var(--accent)", fontWeight: 600 }}>{progress}%</span>
          </div>
          <div style={{ height: 5, background: "var(--surface2)", borderRadius: 6, overflow: "hidden" }}>
            <div style={{
              height: "100%",
              width: `${progress}%`,
              background: "linear-gradient(90deg, var(--accent), var(--accent2))",
              borderRadius: 6,
              transition: "width 0.3s ease",
              animation: "progressPulse 1.5s ease-in-out infinite",
            }} />
          </div>
        </div>
      )}

      {/* Success */}
      {ready && (
        <div style={{
          background: "rgba(52,211,153,0.08)",
          border: "1px solid rgba(52,211,153,0.22)",
          borderRadius: "var(--radius-md)",
          padding: "14px 18px",
          display: "flex",
          alignItems: "center",
          gap: 10,
          color: "var(--accent3)",
          fontSize: "0.85rem",
          fontWeight: 500,
          marginBottom: 20,
        }}>
          <span style={{ fontSize: "1.1rem" }}>✦</span>
          Video generated successfully! Download it below.
        </div>
      )}

      {/* Action buttons */}
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <button
          onClick={handleGenerate}
          disabled={generating}
          style={{
            display: "flex", alignItems: "center", gap: 8,
            padding: "11px 22px",
            borderRadius: "var(--radius-sm)",
            border: "none",
            background: generating ? "var(--surface3)" : "linear-gradient(135deg, var(--accent), #0ea5e9)",
            color: generating ? "var(--text2)" : "#04111f",
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: "0.88rem",
            cursor: generating ? "not-allowed" : "pointer",
            boxShadow: generating ? "none" : "0 4px 18px rgba(56,189,248,0.28)",
            transition: "all 0.2s",
          }}
        >
          {generating ? (
            <>
              <span style={{ display:"inline-block", width:14, height:14, border:"2px solid rgba(255,255,255,0.2)", borderTopColor:"#fff", borderRadius:"50%", animation:"spin 0.7s linear infinite" }} />
              Generating...
            </>
          ) : ready ? "↺ Regenerate" : "▶ Generate Video"}
        </button>

        {ready && (
          <>
            <button
              onClick={handleReplay}
              style={{
                padding: "11px 20px",
                borderRadius: "var(--radius-sm)",
                border: "1px solid var(--border)",
                background: "var(--surface2)",
                color: "var(--text)",
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: "0.88rem",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
            >
              ▷ Replay
            </button>
            <button
              style={{
                padding: "11px 20px",
                borderRadius: "var(--radius-sm)",
                border: "1px solid rgba(56,189,248,0.35)",
                background: "transparent",
                color: "var(--accent)",
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: "0.88rem",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
            >
              ⬇ Download MP4
            </button>
          </>
        )}
      </div>
    </div>
  );
}
