"use client";

import { STEPS } from "@/app/lib/constants";
import { Step } from "@/app/lib/types";

interface StepperProps {
  current: Step;
}

export default function Stepper({ current }: StepperProps) {
  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      marginBottom: "36px",
      padding: "0 4px",
    }}>
      {STEPS.map((label, i) => {
        const isDone   = i < current;
        const isActive = i === current;

        return (
          <div key={i} style={{ display: "flex", alignItems: "center", flex: i < STEPS.length - 1 ? 1 : "initial" }}>
            {/* Circle */}
            <div style={{
              width: 34,
              height: 34,
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "0.78rem",
              flexShrink: 0,
              transition: "all 0.35s ease",
              border: `2px solid ${isDone ? "var(--accent3)" : isActive ? "var(--accent)" : "var(--border)"}`,
              background: isDone
                ? "rgba(52,211,153,0.12)"
                : isActive
                ? "rgba(56,189,248,0.12)"
                : "var(--surface2)",
              color: isDone ? "var(--accent3)" : isActive ? "var(--accent)" : "var(--text2)",
              boxShadow: isActive ? "0 0 16px rgba(56,189,248,0.3)" : "none",
            }}>
              {isDone ? "✓" : i + 1}
            </div>

            {/* Label — hidden on very small screens via inline responsive trick */}
            <span style={{
              marginLeft: 8,
              fontSize: "0.75rem",
              fontWeight: 500,
              color: isDone ? "var(--accent3)" : isActive ? "var(--accent)" : "var(--text2)",
              transition: "color 0.3s",
              whiteSpace: "nowrap",
            }}
              className="step-label"
            >
              {label}
            </span>

            {/* Connector line */}
            {i < STEPS.length - 1 && (
              <div style={{
                flex: 1,
                height: 1,
                margin: "0 10px",
                background: isDone ? "var(--accent3)" : "var(--border)",
                transition: "background 0.4s",
              }} />
            )}
          </div>
        );
      })}

      <style>{`
        @media (max-width: 500px) {
          .step-label { display: none !important; }
        }
      `}</style>
    </div>
  );
}
