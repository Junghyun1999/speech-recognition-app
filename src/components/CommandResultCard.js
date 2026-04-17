import React, { useEffect } from "react";
import { CheckCircle, Navigation } from "lucide-react";
import { motion } from "framer-motion";
import { useTTS } from "../hooks/useTTS";

export function CommandResultCard({
  onConfirm,
  onCancel,
  destination = "강남역",
  duration = "21분",
  distance = "8.3km",
}) {
  const { speak, stop } = useTTS();

  // TTS announcement when card appears
  useEffect(() => {
    speak(
      `${destination}으로 경로를 안내합니다. 예상 소요시간 ${duration}, 거리 ${distance}입니다.`
    );
    return () => stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [destination, duration, distance]);

  const handleConfirm = () => {
    speak(`${destination}까지 안내를 시작합니다.`);
    setTimeout(() => onConfirm(), 300);
  };

  return (
    <motion.div
      initial={{ y: 120, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 120, opacity: 0 }}
      transition={{ type: "spring", damping: 24, stiffness: 260 }}
      style={{
        position: "absolute",
        zIndex: 50,
        display: "flex",
        flexDirection: "column",
        bottom: 32,
        left: "50%",
        transform: "translateX(-50%)",
        width: 600,
        borderRadius: 20,
        backgroundColor: "#1C2B3A",
        boxShadow:
          "0 8px 40px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.06)",
        padding: "28px 32px 24px",
      }}
    >
      {/* Content row */}
      <div style={{ display: "flex", alignItems: "flex-start", gap: 20 }}>
        <div
          style={{
            flexShrink: 0,
            width: 48,
            height: 48,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "50%",
            backgroundColor: "rgba(76,175,80,0.12)",
            marginTop: 2,
          }}
        >
          <CheckCircle size={28} strokeWidth={2.2} style={{ color: "#4CAF50" }} />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <p
            style={{
              margin: 0,
              fontSize: 28,
              fontWeight: 700,
              color: "#FFFFFF",
              lineHeight: 1.3,
              letterSpacing: "-0.02em",
            }}
          >
            '{destination}'(으)로 경로를 안내합니다
          </p>
          <p
            style={{
              margin: 0,
              fontSize: 20,
              fontWeight: 400,
              color: "#A0B4C8",
              lineHeight: 1.4,
            }}
          >
            예상 {duration} / {distance}
          </p>
        </div>
      </div>

      {/* Buttons */}
      <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
        <button
          onClick={onCancel}
          style={{
            flex: 1,
            height: 52,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 12,
            backgroundColor: "rgba(255,255,255,0.07)",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "rgba(255,255,255,0.7)",
            fontSize: 18,
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          취소
        </button>
        <button
          onClick={handleConfirm}
          style={{
            flex: 1,
            height: 52,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            borderRadius: 12,
            backgroundColor: "#4FC3F7",
            border: "none",
            color: "#0D1B2A",
            fontSize: 18,
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          <Navigation size={18} />
          안내 시작
        </button>
      </div>

      {/* TTS indicator */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
          marginTop: 16,
        }}
      >
        <span style={{ fontSize: 12, color: "rgba(255,255,255,0.3)" }}>
          🔊 TTS 음성 안내가 재생됩니다
        </span>
      </div>
    </motion.div>
  );
}
