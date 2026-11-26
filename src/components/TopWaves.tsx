import React from "react";

interface TopWavesProps {
  variant?: "hero" | "compact";
}

export function TopWaves({ variant = "hero" }: TopWavesProps) {
  const isHero = variant === "hero";

  return (
    <div
      className={`absolute top-0 inset-x-0 pointer-events-none overflow-hidden z-0 ${
        isHero
          ? "h-[190px] sm:h-[220px] lg:h-[245px]"
          : "h-[125px] sm:h-[145px] lg:h-[160px]"
      }`}
    >
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox={isHero ? "0 0 1600 245" : "0 0 1600 160"}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <defs>
          {/* Deep Navy to Petroleum Gradient */}
          <linearGradient id="navyGrad" x1="100%" y1="0%" x2="0%" y2="80%">
            <stop offset="0%" stopColor="#073451" />
            <stop offset="55%" stopColor="#053C5E" />
            <stop offset="100%" stopColor="#034B65" />
          </linearGradient>

          {/* Vibrant Turquoise Wave Gradient */}
          <linearGradient id="turquoiseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.9" />
            <stop offset="40%" stopColor="#00B8BE" stopOpacity="0.95" />
            <stop offset="85%" stopColor="#007D88" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#034B65" stopOpacity="0.8" />
          </linearGradient>

          {/* Soft Cyan Ambient Layer */}
          <linearGradient id="cyanSoftGrad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#80DEEA" stopOpacity="0.5" />
            <stop offset="60%" stopColor="#26C6DA" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#E7F5FC" stopOpacity="0.05" />
          </linearGradient>
        </defs>

        {isHero ? (
          /* === UPLOAD SCREEN ORGANIC WAVES (IMAGE 1) === */
          <>
            {/* Soft Ambient Cyan Rim */}
            <path
              d="M 0,0 L 1600,0 L 1600,195 C 1320,235 1040,185 760,225 C 480,265 240,190 0,245 Z"
              fill="url(#cyanSoftGrad)"
            />

            {/* Layer 2: Vibrant Turquoise Wave swooping from left across to right */}
            <path
              d="M 0,0 L 1600,0 L 1600,165 C 1300,205 1020,155 740,195 C 460,235 220,160 0,220 Z"
              fill="url(#turquoiseGrad)"
            />

            {/* Layer 3: Solid Dark Navy Mass (Starts with rising curve on left, gracefully dips and spans across right for logo) */}
            <path
              d="M 0,0 L 1600,0 L 1600,140 C 1300,175 1040,125 760,165 C 500,205 240,120 0,185 Z"
              fill="url(#navyGrad)"
            />
          </>
        ) : (
          /* === RESULTS SCREEN WAVES (IMAGE 2 & 3) === */
          <>
            {/* Soft Ambient Cyan Rim */}
            <path
              d="M 0,0 L 1600,0 L 1600,135 C 1280,165 980,115 680,145 C 400,175 180,120 0,160 Z"
              fill="url(#cyanSoftGrad)"
            />

            {/* Turquoise Swooping Wave */}
            <path
              d="M 0,0 L 1600,0 L 1600,115 C 1260,145 960,95 660,125 C 380,155 160,100 0,140 Z"
              fill="url(#turquoiseGrad)"
            />

            {/* Navy Solid Mass */}
            <path
              d="M 0,0 L 1600,0 L 1600,95 C 1240,125 940,80 640,105 C 360,135 150,85 0,120 Z"
              fill="url(#navyGrad)"
            />
          </>
        )}
      </svg>
    </div>
  );
}
