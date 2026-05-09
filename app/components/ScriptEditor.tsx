"use client";

import { useState } from "react";
import { VoiceStyle, GenerateScriptResponse } from "@/app/lib/types";
import { MAX_SCRIPT_LENGTH } from "@/app/lib/constants";

interface ScriptEditorProps {
  script: string;
  topic: string;
  voice: VoiceStyle;
  language: string;
  onScriptChange: (s: string) => void;
  onTopicChange: (t: string) => void;
}

export default function ScriptEditor({
  script,
  topic,
  voice,
  language,
  onScriptChange,
  onTopicChange,
}: ScriptEditorProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generateScript = async () => {
    if (!topic.trim()) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/generate-script", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, voice, language }),
      });
      const data: GenerateScriptResponse = await res.json();
      if (data.error) {
        setError(data.error);
      } else {
        onScriptChange(data.script);
      }
    } catch {
      setError("Network error — please try again.");
    }
    setLoading(false);
  };

  const charPct = script.length / MAX_SCRIPT_LENGTH;
  const isWarn  = charPct > 0.85;

  return (
    <div>
      <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.25rem", fontWeight: 700, marginBottom: 6 }}>
        Write Your Script
      </h2>
      <p style={{ fontSize: "0.85rem", color: "var(--text2)", marginBottom: 24 }}>
        Type manually or let AI write it from a topic
      </p>

      {/* Topic row */}
      <div style={{ display: "flex", gap: 10, marginBottom: 14 }}>
        <input
          type="text"
          placeholder="Enter a topic — e.g. 'product launch', 'AI trends'..."
          value={topic}
          onChange={e => onTopicChange(e.target.value)}
          onKeyDown={e => e.key === "Enter" && generateScript()}
          style={{
            flex: 1,
            background: "var(--surface2)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius-sm)",
            color: "var(--text)",
            fontFamily: "var(--font-body)",
            fontSize: "0.88rem",
            padding: "10px 14px",
            outline: "none",
            transition: "border-color 0.2s",
          }}
          onFocus={e => (e.target.style.borderColor = "rgba(56,189,248,0.45)")}
          onBlur={e  => (e.target.style.borderColor = "var(--border)")}
        />
        <button
          onClick={generateScript}
          disabled={loading || !topic.trim()}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            padding: "10px 18px",
            borderRadius: "var(--radius-sm)",
            border: "1px solid rgba(56,189,248,0.35)",
            background: "transparent",
            color: loading ? "var(--text2)" : "var(--accent)",
            fontFamily: "var(--font-display)",
            fontWeight: 600,
            fontSize: "0.82rem",
            cursor: loading || !topic.trim() ? "not-allowed" : "pointer",
            opacity: !topic.trim() ? 0.5 : 1,
            whiteSpace: "nowrap",
            transition: "all 0.2s",
          }}
        >
          {loading ? (
            <>
              <span style={{
                display: "inline-block",
                width: 13,
                height: 13,
                border: "2px solid var(--border)",
                borderTopColor: "var(--accent)",
                borderRadius: "50%",
                animation: "spin 0.7s linear infinite",
              }} />
              Writing...
            </>
          ) : "✦ AI Write"}
        </button>
      </div>

      {/* Error */}
      {error && (
        <p style={{ fontSize: "0.8rem", color: "var(--danger)", marginBottom: 10 }}>⚠ {error}</p>
      )}

      {/* Textarea */}
      <textarea
        rows={7}
        placeholder="Your script will appear here, or start typing directly..."
        value={script}
        onChange={e => onScriptChange(e.target.value.slice(0, MAX_SCRIPT_LENGTH))}
        style={{
          width: "100%",
          background: "var(--surface2)",
          border: `1px solid ${isWarn ? "rgba(248,113,113,0.4)" : "var(--border)"}`,
          borderRadius: "var(--radius-md)",
          color: "var(--text)",
          fontFamily: "var(--font-body)",
          fontSize: "0.9rem",
          lineHeight: 1.65,
          padding: "14px 16px",
          resize: "none",
          outline: "none",
          transition: "border-color 0.2s",
        }}
        onFocus={e => !isWarn && (e.target.style.borderColor = "rgba(56,189,248,0.4)")}
        onBlur={e  => !isWarn && (e.target.style.borderColor = "var(--border)")}
      />

      {/* Char counter */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 8,
      }}>
        <span style={{ fontSize: "0.75rem", color: "var(--text2)" }}>
          Press Enter in the topic box to generate
        </span>
        <span style={{ fontSize: "0.75rem", color: isWarn ? "var(--danger)" : "var(--text2)", fontVariantNumeric: "tabular-nums" }}>
          {script.length} / {MAX_SCRIPT_LENGTH}
        </span>
      </div>
    </div>
  );
}
