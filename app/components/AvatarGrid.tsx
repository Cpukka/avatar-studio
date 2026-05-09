"use client";

import { AVATARS } from "@/app/lib/constants";
import { Avatar } from "@/app/lib/types";

interface AvatarGridProps {
  selected: number | null;
  onSelect: (id: number) => void;
}

export default function AvatarGrid({ selected, onSelect }: AvatarGridProps) {
  return (
    <div>
      <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.25rem", fontWeight: 700, marginBottom: 6 }}>
        Choose Your Avatar
      </h2>
      <p style={{ fontSize: "0.85rem", color: "var(--text2)", marginBottom: 24 }}>
        Select the AI presenter that best fits your brand
      </p>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(130px, 1fr))",
        gap: 14,
      }}>
        {AVATARS.map((av: Avatar) => {
          const isSelected = selected === av.id;
          return (
            <button
              key={av.id}
              onClick={() => onSelect(av.id)}
              style={{
                background: isSelected ? `rgba(${hexToRgb(av.color)}, 0.1)` : "var(--surface2)",
                border: `2px solid ${isSelected ? av.color : "var(--border)"}`,
                borderRadius: "var(--radius-md)",
                padding: "18px 10px 14px",
                textAlign: "center",
                cursor: "pointer",
                transition: "all 0.25s ease",
                position: "relative",
                boxShadow: isSelected ? `0 0 24px rgba(${hexToRgb(av.color)}, 0.2)` : "none",
                transform: isSelected ? "translateY(-2px)" : "none",
              }}
              onMouseEnter={e => {
                if (!isSelected) {
                  (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--border-h)";
                  (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-2px)";
                }
              }}
              onMouseLeave={e => {
                if (!isSelected) {
                  (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--border)";
                  (e.currentTarget as HTMLButtonElement).style.transform = "none";
                }
              }}
            >
              {isSelected && (
                <span style={{
                  position: "absolute",
                  top: 8,
                  right: 10,
                  fontSize: "0.65rem",
                  color: av.color,
                  fontWeight: 700,
                  fontFamily: "var(--font-display)",
                }}>✓</span>
              )}
              <div style={{ fontSize: "2.6rem", marginBottom: 8 }}>{av.emoji}</div>
              <div style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: "0.88rem",
                color: isSelected ? av.color : "var(--text)",
              }}>{av.name}</div>
              <div style={{ fontSize: "0.7rem", color: "var(--text2)", marginTop: 3 }}>{av.style}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function hexToRgb(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
    : "56, 189, 248";
}
