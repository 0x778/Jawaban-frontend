import React from "react";

interface ScoreGaugeProps {
  score: number; // 0 to 100
  size?: number;
}

export function ScoreGauge({ score, size = 140 }: ScoreGaugeProps) {
  const clampedScore = Math.max(0, Math.min(100, Math.round(score)));

  // Proportional strokeWidth
  const strokeWidth = Math.round(size * 0.092); // ~13px at 140px
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (clampedScore / 100) * circumference;

  return (
    <div
      className="relative flex flex-col items-center justify-center select-none flex-shrink-0"
      style={{ width: size, height: size }}
    >
      <svg
        className="transform -rotate-90"
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
      >
        <defs>
          <linearGradient id="scoreGaugeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00E5FF" />
            <stop offset="40%" stopColor="#00B8BE" />
            <stop offset="100%" stopColor="#007D88" />
          </linearGradient>
        </defs>

        {/* Track Circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#E2EDF3"
          strokeWidth={strokeWidth}
          fill="none"
        />

        {/* Progress Arc */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="url(#scoreGaugeGrad)"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          fill="none"
          className="transition-all duration-700 ease-out"
        />
      </svg>

      {/* Centered Numbers and Label */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-1">
        <span
          className="font-extrabold text-[#073451] leading-none tracking-tight"
          style={{ fontSize: Math.round(size * 0.27) }}
        >
          {clampedScore}%
        </span>
        <span
          className="font-bold text-[#073451]/80 mt-1 whitespace-nowrap"
          style={{ fontSize: Math.round(size * 0.088) }}
        >
          مستوى الوضوح
        </span>
      </div>
    </div>
  );
}
