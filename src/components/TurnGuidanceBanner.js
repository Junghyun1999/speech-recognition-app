import React from "react";
import { ArrowLeftFromLine } from "lucide-react";

export function TurnGuidanceBanner() {
  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 20,
        display: "flex",
        alignItems: "center",
        gap: 20,
        padding: "16px 24px",
        background:
          "linear-gradient(180deg, rgba(13,27,42,0.95) 0%, rgba(13,27,42,0.7) 70%, transparent 100%)",
      }}
    >
      <div
        style={{
          width: 64,
          height: 64,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 16,
          flexShrink: 0,
          backgroundColor: "rgba(79,195,247,0.15)",
          border: "1.5px solid rgba(79,195,247,0.4)",
        }}
      >
        <ArrowLeftFromLine size={36} strokeWidth={2.5} style={{ color: "#4FC3F7" }} />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <span style={{ color: "#4FC3F7", fontSize: 32, fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.02em" }}>
          200m
        </span>
        <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 16, fontWeight: 400, lineHeight: 1.3 }}>
          후 <span style={{ color: "#fff", fontWeight: 500 }}>좌회전</span>
        </span>
      </div>

      <div
        style={{
          marginLeft: "auto",
          borderRadius: 9999,
          padding: "8px 20px",
          backgroundColor: "rgba(255,255,255,0.08)",
          border: "1px solid rgba(255,255,255,0.12)",
        }}
      >
        <span style={{ color: "rgba(255,255,255,0.85)", fontSize: 15, fontWeight: 500 }}>
          강남대로
        </span>
      </div>
    </div>
  );
}
