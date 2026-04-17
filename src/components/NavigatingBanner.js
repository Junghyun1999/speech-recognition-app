import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Navigation, Volume2 } from "lucide-react";

export function NavigatingBanner({ destination }) {
  const [dots, setDots] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? "" : prev + "."));
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -80, opacity: 0 }}
      transition={{ type: "spring", damping: 20, stiffness: 200 }}
      style={{
        position: "absolute",
        top: 80,
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 40,
        display: "flex",
        alignItems: "center",
        gap: 16,
        padding: "16px 24px",
        borderRadius: 16,
        backgroundColor: "rgba(79,195,247,0.12)",
        border: "1px solid rgba(79,195,247,0.3)",
        backdropFilter: "blur(12px)",
      }}
    >
      <div
        style={{
          width: 40,
          height: 40,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "50%",
          backgroundColor: "rgba(79,195,247,0.2)",
        }}
      >
        <Navigation size={20} style={{ color: "#4FC3F7" }} />
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <span style={{ fontSize: 18, fontWeight: 600, color: "#FFFFFF" }}>
          '{destination}' 안내 중{dots}
        </span>
        <span style={{ fontSize: 14, color: "rgba(255,255,255,0.5)" }}>
          경로를 따라 이동하세요
        </span>
      </div>
      <Volume2 size={18} style={{ color: "#4FC3F7", marginLeft: 8 }} />
    </motion.div>
  );
}
