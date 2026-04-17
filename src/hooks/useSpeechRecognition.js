import { useState, useCallback, useEffect, useRef } from "react";
import SpeechRecognition, {
  useSpeechRecognition as useReactSpeechRecognition,
} from "react-speech-recognition";

/**
 * Real speech recognition hook using react-speech-recognition.
 * Wraps the library to match the interface expected by VoiceActiveOverlay.
 */

export function useSpeechRecognitionHook() {
  const {
    transcript,
    resetTranscript,
    listening,
    browserSupportsSpeechRecognition,
  } = useReactSpeechRecognition();

  const [status, setStatus] = useState("idle"); // idle | listening | processing | success | error
  const prevTranscriptRef = useRef("");

  useEffect(() => {
    if (listening) {
      setStatus("listening");
    }
  }, [listening]);

  // Track transcript changes
  useEffect(() => {
    if (transcript && transcript !== prevTranscriptRef.current) {
      prevTranscriptRef.current = transcript;
    }
  }, [transcript]);

  const startListening = useCallback(() => {
    resetTranscript();
    prevTranscriptRef.current = "";
    setStatus("listening");
    SpeechRecognition.startListening({ language: "ko-KR", continuous: true });
  }, [resetTranscript]);

  const stopListening = useCallback(() => {
    SpeechRecognition.stopListening();
    setStatus((prev) => (prev === "listening" ? "idle" : prev));
  }, []);

  return {
    transcript,
    setTranscript: () => {}, // react-speech-recognition manages transcript internally
    status,
    setStatus,
    isSupported: browserSupportsSpeechRecognition,
    startListening,
    stopListening,
    resetTranscript,
  };
}
