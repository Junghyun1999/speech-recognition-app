import { useCallback, useRef } from "react";

/**
 * Text-to-Speech hook using Web Speech Synthesis API.
 */
export function useTTS() {
  const utteranceRef = useRef(null);

  const speak = useCallback((text, lang = "ko-KR") => {
    window.speechSynthesis?.cancel();

    if (!window.speechSynthesis) return;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utteranceRef.current = utterance;

    window.speechSynthesis.speak(utterance);
  }, []);

  const stop = useCallback(() => {
    window.speechSynthesis?.cancel();
  }, []);

  return { speak, stop };
}
