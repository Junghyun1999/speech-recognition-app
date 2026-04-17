import React, { useEffect, useRef, useCallback, useState } from "react";
import { Mic, X, Search, Keyboard } from "lucide-react";
import { useSpeechRecognitionHook } from "../hooks/useSpeechRecognition";

const STATE_CONFIG = {
  idle: {
    micColor: "#4FC3F7",
    glowColor: "rgba(79,195,247,0.35)",
    statusText: "마이크를 눌러 말씀하세요",
    waveActive: false,
  },
  listening: {
    micColor: "#4FC3F7",
    glowColor: "rgba(79,195,247,0.5)",
    statusText: "듣는 중...",
    waveActive: true,
  },
  processing: {
    micColor: "#FFC107",
    glowColor: "rgba(255,193,7,0.35)",
    statusText: "처리 중...",
    waveActive: false,
  },
  success: {
    micColor: "#4CAF50",
    glowColor: "rgba(76,175,80,0.35)",
    statusText: "인식 완료!",
    waveActive: false,
  },
  error: {
    micColor: "#FF5252",
    glowColor: "rgba(255,82,82,0.35)",
    statusText: "다시 말씀해주세요",
    waveActive: false,
  },
};

export function VoiceActiveOverlay({ onClose, onResult }) {
  const {
    transcript,
    status,
    setStatus,
    startListening,
    stopListening,
    isSupported,
  } = useSpeechRecognitionHook();

  const [isTypingMode, setIsTypingMode] = useState(false);
  const [manualText, setManualText] = useState("");
  const silenceTimerRef = useRef(null);
  const searchInputRef = useRef(null);

  // Start listening on mount
  useEffect(() => {
    if (isSupported) {
      startListening();
    } else {
      setIsTypingMode(true);
    }
    return () => {
      stopListening();
      if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Auto-complete after 2s of no new text
  useEffect(() => {
    if (!transcript || isTypingMode) return;

    if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);

    silenceTimerRef.current = setTimeout(() => {
      if (transcript.trim().length > 0) {
        handleComplete(transcript.trim());
      }
    }, 2000);

    return () => {
      if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [transcript, isTypingMode]);

  const handleComplete = useCallback(
    (text) => {
      stopListening();
      setStatus("processing");

      setTimeout(() => {
        setStatus("success");
        onResult?.(text);

        setTimeout(() => {
          onClose();
        }, 800);
      }, 600);
    },
    [stopListening, setStatus, onResult, onClose]
  );

  const handleClose = () => {
    stopListening();
    onClose();
  };

  const handleMicClick = () => {
    if (status === "processing" || status === "success") return;
    setIsTypingMode(false);
    setManualText("");
    startListening();
  };

  const handleTypingMode = () => {
    stopListening();
    setIsTypingMode(true);
    setStatus("idle");
    setTimeout(() => searchInputRef.current?.focus(), 100);
  };

  const handleSearchSubmit = () => {
    const text = isTypingMode ? manualText.trim() : transcript.trim();
    if (text) {
      handleComplete(text);
    }
  };

  const config = STATE_CONFIG[status] || STATE_CONFIG.idle;
  const displayText = isTypingMode ? manualText : transcript;

  const statusColor =
    status === "error" ? "#FF5252" : status === "success" ? "#4CAF50" : "#A0B4C8";

  const statusText =
    isTypingMode && status === "idle"
      ? "목적지를 입력 후 Enter를 눌러주세요"
      : !isSupported
      ? "이 브라우저는 음성 인식을 지원하지 않습니다. Chrome을 사용해주세요."
      : config.statusText;

  const rings = [
    { size: 160, baseOpacity: 0.12, delay: "0s" },
    { size: 136, baseOpacity: 0.2, delay: "0.4s" },
    { size: 116, baseOpacity: 0.3, delay: "0.8s" },
  ];

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 50,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "rgba(0,0,0,0.88)",
      }}
    >
      {/* Close button */}
      <button
        onClick={handleClose}
        style={{
          position: "absolute",
          top: 20,
          right: 20,
          width: 48,
          height: 48,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "50%",
          border: "none",
          cursor: "pointer",
          backgroundColor: "rgba(255,255,255,0.1)",
        }}
        aria-label="닫기"
      >
        <X size={24} style={{ color: "rgba(255,255,255,0.7)" }} />
      </button>

      {/* Mic icon with pulse rings */}
      <button
        onClick={handleMicClick}
        style={{
          position: "relative",
          width: 160,
          height: 160,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "none",
          border: "none",
          cursor: "pointer",
        }}
        aria-label="음성 인식 시작"
      >
        {rings.map((ring, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              width: ring.size,
              height: ring.size,
              borderRadius: "50%",
              border: `1.5px solid ${config.micColor}`,
              opacity: config.waveActive ? ring.baseOpacity * 3 : ring.baseOpacity,
              animation: config.waveActive
                ? `pulse-ring 2.4s ease-out ${ring.delay} infinite`
                : "none",
              transition: "opacity 0.3s, border-color 0.3s",
            }}
          />
        ))}
        <div
          style={{
            position: "relative",
            zIndex: 10,
            width: 100,
            height: 100,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "50%",
            backgroundColor: config.micColor,
            boxShadow: `0 0 40px ${config.glowColor}`,
            transition: "background-color 0.3s, box-shadow 0.3s",
          }}
        >
          <Mic size={44} strokeWidth={2} style={{ color: "#0D1B2A" }} />
        </div>
      </button>

      {/* Waveform bars */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          marginTop: 40,
          height: 48,
        }}
      >
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            style={{
              width: 6,
              height: config.waveActive ? undefined : 8,
              borderRadius: 9999,
              backgroundColor: config.micColor,
              opacity: config.waveActive ? 1 : 0.25,
              animation: config.waveActive
                ? `wave-bar 1.2s ease-in-out ${i * 0.1}s infinite alternate`
                : "none",
              transition: "opacity 0.3s, background-color 0.3s",
            }}
          />
        ))}
      </div>

      {/* Status text */}
      <p
        style={{
          marginTop: 16,
          textAlign: "center",
          padding: "0 32px",
          fontSize: 20,
          fontWeight: 400,
          color: statusColor,
          transition: "color 0.3s",
        }}
      >
        {statusText}
      </p>

      {/* Search input */}
      <div style={{ position: "relative", marginTop: 32, width: 560 }}>
        <div
          style={{
            position: "absolute",
            left: 16,
            top: "50%",
            transform: "translateY(-50%)",
            color: "#4FC3F7",
            pointerEvents: "none",
            display: "flex",
            alignItems: "center",
          }}
        >
          <Search size={22} />
        </div>
        <input
          ref={searchInputRef}
          type="text"
          value={displayText}
          onChange={(e) => {
            if (isTypingMode) setManualText(e.target.value);
          }}
          readOnly={!isTypingMode}
          placeholder={
            isTypingMode ? "목적지를 입력하세요..." : "음성으로 목적지를 말씀하세요..."
          }
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSearchSubmit();
          }}
          style={{
            width: "100%",
            height: 56,
            paddingLeft: 48,
            paddingRight: 56,
            borderRadius: 16,
            backgroundColor: "rgba(255,255,255,0.07)",
            border: `1.5px solid ${
              status === "listening"
                ? "rgba(79,195,247,0.5)"
                : status === "success"
                ? "rgba(76,175,80,0.5)"
                : status === "error"
                ? "rgba(255,82,82,0.5)"
                : isTypingMode
                ? "rgba(79,195,247,0.3)"
                : "rgba(255,255,255,0.1)"
            }`,
            fontSize: 22,
            fontWeight: 500,
            color: "#FFFFFF",
            letterSpacing: "-0.01em",
            outline: "none",
            transition: "border-color 0.3s",
            caretColor: "#4FC3F7",
            boxSizing: "border-box",
          }}
        />

        {/* Keyboard mode toggle */}
        {!isTypingMode && status !== "processing" && status !== "success" && (
          <button
            onClick={handleTypingMode}
            style={{
              position: "absolute",
              right: 12,
              top: "50%",
              transform: "translateY(-50%)",
              width: 40,
              height: 40,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 8,
              border: "none",
              cursor: "pointer",
              backgroundColor: "rgba(255,255,255,0.08)",
            }}
            title="직접 입력"
            aria-label="키보드 입력 전환"
          >
            <Keyboard size={20} style={{ color: "rgba(255,255,255,0.5)" }} />
          </button>
        )}
      </div>

      {/* Hint text */}
      <p style={{ marginTop: 16, fontSize: 14, color: "rgba(255,255,255,0.3)" }}>
        {isTypingMode
          ? "🎤 마이크 버튼을 눌러 음성 입력으로 전환"
          : "⌨️ 키보드 아이콘을 눌러 직접 입력"}
      </p>

      {/* Keyframes */}
      <style>{`
        @keyframes pulse-ring {
          0% { transform: scale(0.85); opacity: 1; }
          100% { transform: scale(1.25); opacity: 0; }
        }
        @keyframes wave-bar {
          0% { height: 8px; opacity: 0.5; }
          100% { height: 48px; opacity: 1; }
        }
      `}</style>
    </div>
  );
}
