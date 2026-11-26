import React from "react";

export function BottomWaves() {
  return (
    <div className="fixed bottom-0 inset-x-0 h-[80px] sm:h-[110px] lg:h-[135px] pointer-events-none overflow-hidden z-0">
      <svg
        className="absolute bottom-0 inset-x-0 w-full h-full"
        viewBox="0 0 1600 135"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <defs>
          {/* Main Bottom-Right Turquoise Wave Gradient */}
          <linearGradient id="bottomRightGrad" x1="100%" y1="100%" x2="40%" y2="0%">
            <stop offset="0%" stopColor="#00B8BE" stopOpacity="0.35" />
            <stop offset="60%" stopColor="#26C6DA" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#80DEEA" stopOpacity="0" />
          </linearGradient>

          {/* Deep Turquoise Corner Accent */}
          <linearGradient id="bottomCornerDeep" x1="100%" y1="50%" x2="60%" y2="100%">
            <stop offset="0%" stopColor="#007D88" stopOpacity="0.3" />
            <stop offset="80%" stopColor="#00B8BE" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#E7F5FC" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Confined to bottom-right corner as explicitly requested */}
        {/* Layer 1: Main Soft Rise */}
        <path
          d="M 1600,0 C 1520,35 1420,80 1280,105 C 1140,130 960,125 800,135 L 1600,135 Z"
          fill="url(#bottomRightGrad)"
        />

        {/* Layer 2: Deeper Accent Rise at Corner */}
        <path
          d="M 1600,30 C 1530,65 1450,105 1360,120 C 1260,135 1120,132 1020,135 L 1600,135 Z"
          fill="url(#bottomCornerDeep)"
        />
      </svg>
    </div>
  );
}
