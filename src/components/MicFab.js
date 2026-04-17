import React from "react";
import { Mic } from "lucide-react";

export function MicFab({ onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        position: "absolute",
        zIndex: 30,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "50%",
        border: "none",
        cursor: "pointer",
        width: 64,
        height: 64,
        bottom: 104,
        right: 28,
        backgroundColor: "#4FC3F7",
        boxShadow: "0 4px 24px rgba(79,195,247,0.35), 0 0 0 4px rgba(79,195,247,0.12)",
        transition: "transform 0.2s",
      }}
      aria-label="음성 인식"
      onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.95)")}
      onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      <Mic size={28} strokeWidth={2.2} style={{ color: "#0D1B2A" }} />
    </button>
  );
}
