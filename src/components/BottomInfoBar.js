import React from "react";
import { Navigation, Clock, MapPin } from "lucide-react";

export function BottomInfoBar({ destination }) {
  return (
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 20,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 24px",
        height: 88,
        background:
          "linear-gradient(0deg, rgba(13,27,42,0.97) 0%, rgba(13,27,42,0.85) 70%, transparent 100%)",
      }}
    >
      {/* Speed */}
      <div style={{ display: "flex", alignItems: "flex-end", gap: 6 }}>
        <span style={{ fontSize: 52, fontWeight: 700, color: "#FFFFFF", lineHeight: 1, letterSpacing: "-0.03em", fontVariantNumeric: "tabular-nums" }}>
          62
        </span>
        <span style={{ fontSize: 14, color: "rgba(255,255,255,0.45)", fontWeight: 500, paddingBottom: 8 }}>
          km/h
        </span>
      </div>

      {/* Destination info */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <MapPin size={16} style={{ color: "#4FC3F7" }} />
          <span style={{ fontSize: 18, fontWeight: 600, color: "#FFFFFF", letterSpacing: "-0.01em" }}>
            {destination || "강남역"}
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <Navigation size={13} style={{ color: "rgba(255,255,255,0.4)" }} />
          <span style={{ fontSize: 14, color: "rgba(255,255,255,0.55)", fontWeight: 500, fontVariantNumeric: "tabular-nums" }}>
            8.3km
          </span>
        </div>
      </div>

      {/* Time & ETA */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 2 }}>
        <span style={{ fontSize: 28, fontWeight: 700, color: "#4FC3F7", lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>
          21분
        </span>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <Clock size={12} style={{ color: "rgba(255,255,255,0.35)" }} />
          <span style={{ fontSize: 14, color: "rgba(255,255,255,0.45)", fontWeight: 500, fontVariantNumeric: "tabular-nums" }}>
            22:14 도착
          </span>
        </div>
      </div>
    </div>
  );
}
