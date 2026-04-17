import React from "react";

export function MapView() {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 0,
        overflow: "hidden",
        backgroundColor: "#0D1B2A",
      }}
    >
      <svg
        viewBox="0 0 1280 720"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
        }}
        preserveAspectRatio="xMidYMid slice"
      >
        <rect width="1280" height="720" fill="#0D1B2A" />

        {/* Grid roads - horizontal */}
        {[120, 200, 290, 370, 460, 540, 620].map((y) => (
          <line
            key={`h-${y}`}
            x1="0" y1={y} x2="1280" y2={y}
            stroke="rgba(255,255,255,0.04)" strokeWidth="1"
          />
        ))}

        {/* Grid roads - vertical */}
        {[160, 280, 400, 520, 640, 760, 880, 1000, 1120].map((x) => (
          <line
            key={`v-${x}`}
            x1={x} y1="0" x2={x} y2="720"
            stroke="rgba(255,255,255,0.04)" strokeWidth="1"
          />
        ))}

        {/* Major roads */}
        <line x1="640" y1="0" x2="640" y2="720" stroke="rgba(255,255,255,0.09)" strokeWidth="18" />
        <line x1="640" y1="0" x2="640" y2="720" stroke="rgba(255,255,255,0.04)" strokeWidth="12" />
        <line x1="0" y1="360" x2="1280" y2="360" stroke="rgba(255,255,255,0.09)" strokeWidth="18" />
        <line x1="0" y1="360" x2="1280" y2="360" stroke="rgba(255,255,255,0.04)" strokeWidth="12" />

        {/* Secondary roads */}
        <line x1="400" y1="0" x2="400" y2="720" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
        <line x1="880" y1="0" x2="880" y2="720" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
        <line x1="0" y1="200" x2="1280" y2="200" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
        <line x1="0" y1="520" x2="1280" y2="520" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />

        {/* Diagonal road */}
        <line x1="200" y1="150" x2="640" y2="360" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />

        {/* Building blocks */}
        {[
          { x: 170, y: 220, w: 200, h: 110 },
          { x: 430, y: 220, w: 180, h: 110 },
          { x: 670, y: 220, w: 180, h: 110 },
          { x: 910, y: 220, w: 160, h: 110 },
          { x: 170, y: 390, w: 200, h: 100 },
          { x: 430, y: 390, w: 180, h: 100 },
          { x: 670, y: 390, w: 180, h: 100 },
          { x: 910, y: 390, w: 160, h: 100 },
          { x: 170, y: 550, w: 200, h: 90 },
          { x: 430, y: 550, w: 180, h: 90 },
          { x: 670, y: 550, w: 180, h: 90 },
          { x: 910, y: 550, w: 160, h: 90 },
        ].map((b, i) => (
          <rect
            key={`b-${i}`}
            x={b.x} y={b.y} width={b.w} height={b.h}
            rx="4" fill="rgba(255,255,255,0.025)"
          />
        ))}

        {/* Route path */}
        <path d="M640 720 L640 360 L280 360" stroke="rgba(79,195,247,0.2)" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M640 720 L640 360 L280 360" stroke="#4FC3F7" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M640 720 L640 360 L280 360" stroke="rgba(79,195,247,0.6)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />

        {/* Destination marker */}
        <circle cx="280" cy="360" r="10" fill="#4FC3F7" opacity="0.3" />
        <circle cx="280" cy="360" r="6" fill="#4FC3F7" />
        <circle cx="280" cy="360" r="3" fill="#0D1B2A" />

        {/* Current position */}
        <circle cx="640" cy="520" r="16" fill="rgba(79,195,247,0.15)" />
        <circle cx="640" cy="520" r="10" fill="#4FC3F7" />
        <circle cx="640" cy="520" r="5" fill="#FFFFFF" />

        {/* Turn indicator */}
        <circle cx="640" cy="360" r="8" fill="rgba(79,195,247,0.25)" />
        <circle cx="640" cy="360" r="4" fill="rgba(79,195,247,0.6)" />

        {/* Road labels */}
        <text x="645" y="690" fill="rgba(255,255,255,0.2)" fontSize="11" fontFamily="sans-serif">강남대로</text>
        <text x="1050" y="355" fill="rgba(255,255,255,0.2)" fontSize="11" fontFamily="sans-serif">테헤란로</text>
        <text x="405" y="355" fill="rgba(255,255,255,0.2)" fontSize="11" fontFamily="sans-serif">역삼로</text>
      </svg>
    </div>
  );
}
