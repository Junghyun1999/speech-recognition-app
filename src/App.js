import { useState, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import { MapView } from "./components/MapView";
import { TurnGuidanceBanner } from "./components/TurnGuidanceBanner";
import { BottomInfoBar } from "./components/BottomInfoBar";
import { MicFab } from "./components/MicFab";
import { VoiceActiveOverlay } from "./components/VoiceActiveOverlay";
import { CommandResultCard } from "./components/CommandResultCard";
import { NavigatingBanner } from "./components/NavigatingBanner";
import "./App.css";

function App() {
  const [appState, setAppState] = useState("idle"); // idle | voice | result | navigating
  const [recognizedText, setRecognizedText] = useState("");

  const handleVoiceResult = useCallback((transcript) => {
    setRecognizedText(transcript);
  }, []);

  const handleVoiceClose = useCallback(() => {
    setRecognizedText((prev) => {
      if (prev) {
        setAppState("result");
      } else {
        setAppState("idle");
      }
      return prev;
    });
  }, []);

  const handleConfirm = useCallback(() => {
    setAppState("navigating");
    // Auto-reset after 6 seconds
    setTimeout(() => {
      setAppState("idle");
      setRecognizedText("");
    }, 6000);
  }, []);

  const handleCancel = useCallback(() => {
    setAppState("idle");
    setRecognizedText("");
  }, []);

  return (
    <div
      className="App"
      style={{
        position: "relative",
        margin: "0 auto",
        overflow: "hidden",
        userSelect: "none",
        width: 1280,
        height: 720,
        backgroundColor: "#0D1B2A",
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      }}
    >
      <MapView />
      <TurnGuidanceBanner />
      <BottomInfoBar
        destination={appState === "navigating" ? recognizedText : undefined}
      />

      {/* Mic FAB — visible only in idle state */}
      {appState === "idle" && (
        <MicFab
          onClick={() => {
            setRecognizedText("");
            setAppState("voice");
          }}
        />
      )}

      {/* Voice overlay */}
      {appState === "voice" && (
        <VoiceActiveOverlay
          onClose={handleVoiceClose}
          onResult={handleVoiceResult}
        />
      )}

      {/* Result confirmation card */}
      <AnimatePresence>
        {appState === "result" && (
          <CommandResultCard
            destination={recognizedText || "강남역"}
            onConfirm={handleConfirm}
            onCancel={handleCancel}
          />
        )}
      </AnimatePresence>

      {/* Navigating banner */}
      <AnimatePresence>
        {appState === "navigating" && (
          <NavigatingBanner destination={recognizedText} />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
