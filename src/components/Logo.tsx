import React from "react";

interface LogoProps {
  variant?: "hero" | "compact";
  className?: string;
}

export function Logo({ variant = "hero", className = "" }: LogoProps) {
  const isCompact = variant === "compact";

  return (
    <div className={`flex flex-col items-start select-none ${className}`}>
      {/* Top Row: Icon on the Right, 'جوابان' on the Left (in RTL) */}
      <div className="flex items-center gap-2.5 sm:gap-3 lg:gap-3.5">
        {/* Logo Icon Mark (Right side in RTL) */}
        <div
          className={`relative flex-shrink-0 ${
            isCompact
              ? "w-[36px] h-[42px] sm:w-[42px] sm:h-[50px]"
              : "w-[52px] h-[60px] sm:w-[62px] sm:h-[72px] lg:w-[68px] lg:h-[78px]"
          }`}
        >
          <svg
            viewBox="0 0 100 115"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full drop-shadow-sm"
          >
            {/* Document sheet */}
            <rect
              x="8"
              y="6"
              width="68"
              height="86"
              rx="16"
              stroke="#FFFFFF"
              strokeWidth="7.5"
              fill="none"
            />
            {/* Document internal lines */}
            <line
              x1="24"
              y1="28"
              x2="60"
              y2="28"
              stroke="#FFFFFF"
              strokeWidth="6.5"
              strokeLinecap="round"
            />
            <line
              x1="24"
              y1="44"
              x2="60"
              y2="44"
              stroke="#FFFFFF"
              strokeWidth="6.5"
              strokeLinecap="round"
            />
            <line
              x1="24"
              y1="60"
              x2="45"
              y2="60"
              stroke="#FFFFFF"
              strokeWidth="6.5"
              strokeLinecap="round"
            />

            {/* Magnifying Glass with Checkmark (Overlapping bottom-right in icon) */}
            <circle
              cx="64"
              cy="74"
              r="24"
              fill="#073451"
              stroke="#00B8BE"
              strokeWidth="7.5"
            />
            {/* Checkmark inside */}
            <path
              d="M53 74 L61 82 L76 65"
              stroke="#00B8BE"
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Handle pointing down-right */}
            <line
              x1="81"
              y1="91"
              x2="95"
              y2="105"
              stroke="#00B8BE"
              strokeWidth="8"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Logo Text 'جوابان' (Left of Icon in RTL) */}
        <h1
          className={`font-bold text-white tracking-wide leading-none ${
            isCompact
              ? "text-[24px] sm:text-[28px] lg:text-[32px]"
              : "text-[38px] sm:text-[46px] lg:text-[52px]"
          }`}
        >
          جوابان
        </h1>
      </div>

      {/* Subtitle / Tagline under the logo */}
      <p
        className={`text-white font-bold tracking-normal leading-snug drop-shadow-xs ${
          isCompact
            ? "text-[11px] sm:text-xs mt-0.5"
            : "text-xs sm:text-sm lg:text-[15px] mt-1"
        }`}
      >
        {isCompact
          ? "نحو أسئلة تعليمية أكثر وضوحاً"
          : "تحليل الأسئلة التعليمية وكشف الغموض لتحسين الصياغة"}
      </p>
    </div>
  );
}
