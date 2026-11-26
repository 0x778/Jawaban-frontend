import React from "react";

export function Illustration() {
  return (
    <div className="relative w-full max-w-[250px] sm:max-w-[290px] lg:max-w-[330px] xl:max-w-[360px] aspect-square flex items-center justify-center select-none">
      {/* Background Soft Ambient Radial Glow */}
      <div className="absolute inset-2 rounded-full bg-gradient-to-tr from-[#C8F0F7]/80 via-[#DCF5FA]/85 to-[#EDF9FC]/60 blur-xl transform scale-95" />

      {/* SVG Canvas */}
      <svg
        viewBox="0 0 460 460"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full relative z-10 drop-shadow-lg"
      >
        <defs>
          {/* Depth / 3D Shadow Gradients */}
          <linearGradient id="illusDocDepth" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0B549E" />
            <stop offset="100%" stopColor="#023059" />
          </linearGradient>

          <linearGradient id="illusBookTeal" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00A89D" />
            <stop offset="60%" stopColor="#00B8BE" />
            <stop offset="100%" stopColor="#26C6DA" />
          </linearGradient>

          <linearGradient id="illusBookBlue" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0B549E" />
            <stop offset="60%" stopColor="#023E8A" />
            <stop offset="100%" stopColor="#03254C" />
          </linearGradient>

          <linearGradient id="illusGlassRim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00B8BE" />
            <stop offset="50%" stopColor="#0077B6" />
            <stop offset="100%" stopColor="#03045E" />
          </linearGradient>

          <linearGradient id="illusGlassLens" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#E0F7FA" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#B2EBF2" stopOpacity="0.35" />
          </linearGradient>

          {/* Soft Filter for Drop Shadow */}
          <filter id="illusShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#023B5C" floodOpacity="0.16" />
          </filter>
        </defs>

        {/* Ambient Soft Circle Base */}
        <circle cx="225" cy="235" r="175" fill="#E7F5FC" opacity="0.85" />

        {/* Dynamic Sparkle Accents (Top-Right of Document) */}
        <g stroke="#00B8BE" strokeWidth="3.5" strokeLinecap="round">
          <line x1="330" y1="100" x2="346" y2="78" />
          <line x1="358" y1="120" x2="384" y2="114" />
          <line x1="340" y1="135" x2="360" y2="148" />
        </g>

        {/* Stack of Two 3D Books at Bottom */}
        {/* Bottom Book (Deep Royal Blue) */}
        <g id="bottomBookGroup" filter="url(#illusShadow)">
          <rect x="65" y="340" width="220" height="34" rx="17" fill="url(#illusBookBlue)" />
          <rect x="65" y="340" width="30" height="34" rx="15" fill="#012440" opacity="0.5" />
          <rect x="100" y="344" width="180" height="26" rx="4" fill="#FFFFFF" />
          <line x1="110" y1="352" x2="272" y2="352" stroke="#E2E8F0" strokeWidth="2" strokeLinecap="round" />
          <line x1="110" y1="360" x2="272" y2="360" stroke="#E2E8F0" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* Top Book (Turquoise / Teal) */}
        <g id="topBookGroup" filter="url(#illusShadow)">
          <rect x="78" y="304" width="215" height="32" rx="16" fill="url(#illusBookTeal)" />
          <rect x="78" y="304" width="28" height="32" rx="14" fill="#007D88" opacity="0.5" />
          <rect x="112" y="308" width="176" height="24" rx="4" fill="#FFFFFF" />
          <line x1="122" y1="316" x2="280" y2="316" stroke="#E2E8F0" strokeWidth="2" strokeLinecap="round" />
          <line x1="122" y1="324" x2="280" y2="324" stroke="#E2E8F0" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* Tilted 3D White Document Sheet */}
        <g transform="translate(195, 230) rotate(-7.5) translate(-195, -230)" filter="url(#illusShadow)">
          <rect
            x="94"
            y="94"
            width="200"
            height="245"
            rx="22"
            fill="url(#illusDocDepth)"
          />

          <rect
            x="105"
            y="90"
            width="200"
            height="245"
            rx="20"
            fill="#FFFFFF"
            stroke="#BEE3F8"
            strokeWidth="2.5"
          />

          <rect x="130" y="118" width="105" height="11" rx="5.5" fill="#90E0EF" />

          {/* Row 1 */}
          <rect
            x="130"
            y="152"
            width="22"
            height="22"
            rx="6"
            fill="#E0F7FA"
            stroke="#00B8BE"
            strokeWidth="2.5"
          />
          <path
            d="M135 163 L139 167 L147 157"
            stroke="#00B8BE"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="162" y="157" width="118" height="11" rx="5.5" fill="#CAF0F8" />

          {/* Row 2 */}
          <rect
            x="130"
            y="190"
            width="22"
            height="22"
            rx="6"
            fill="#E0F7FA"
            stroke="#00B8BE"
            strokeWidth="2.5"
          />
          <path
            d="M135 201 L139 205 L147 195"
            stroke="#00B8BE"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="162" y="195" width="98" height="11" rx="5.5" fill="#CAF0F8" />

          {/* Row 3 */}
          <rect
            x="130"
            y="228"
            width="22"
            height="22"
            rx="6"
            fill="#E0F7FA"
            stroke="#00B8BE"
            strokeWidth="2.5"
          />
          <path
            d="M135 239 L139 243 L147 233"
            stroke="#00B8BE"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="162" y="233" width="82" height="11" rx="5.5" fill="#CAF0F8" />
        </g>

        {/* Large 3D Magnifying Glass with Cyan Checkmark */}
        <g id="illusMagnifyingGlass" filter="url(#illusShadow)">
          <path
            d="M305 305 L355 375"
            stroke="#073451"
            strokeWidth="22"
            strokeLinecap="round"
          />
          <path
            d="M332 342 L350 368"
            stroke="#00B8BE"
            strokeWidth="10"
            strokeLinecap="round"
          />

          <circle
            cx="265"
            cy="255"
            r="60"
            fill="url(#illusGlassLens)"
            stroke="url(#illusGlassRim)"
            strokeWidth="10"
          />

          <circle
            cx="265"
            cy="255"
            r="52"
            fill="#E0F7FA"
            fillOpacity="0.4"
          />

          <path
            d="M242 255 L259 272 L292 236"
            stroke="#00B8BE"
            strokeWidth="8.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <path
            d="M232 230 C242 214 260 208 280 210"
            stroke="#FFFFFF"
            strokeWidth="4.5"
            strokeLinecap="round"
            opacity="0.85"
          />
        </g>
      </svg>
    </div>
  );
}
