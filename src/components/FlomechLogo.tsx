import React from "react";

interface FlomechLogoProps {
  className?: string;
  showTagline?: boolean;
  size?: "sm" | "md" | "lg";
}

export function FlomechLogo({
  className = "",
  showTagline = false,
  size = "md",
}: FlomechLogoProps) {
  const heightMap = {
    sm: "h-7",
    md: "h-8",
    lg: "h-11",
  };

  return (
    <div className={`inline-flex flex-col select-none ${className}`}>
      <svg
        viewBox="0 0 360 82"
        className={`${heightMap[size]} w-auto`}
        aria-label="FLOMECH Engineered Solutions"
        role="img"
      >
        <defs>
          <linearGradient id="flomechArrowTop" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#087BB5" />
            <stop offset="100%" stopColor="#00C8E8" />
          </linearGradient>
          <linearGradient id="flomechArrowBottom" x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#087BB5" />
            <stop offset="100%" stopColor="#00C8E8" />
          </linearGradient>
        </defs>

        {/* Top right-pointing flow arrow */}
        <path
          d="M 164 20 C 171 10 182 8 198 8 L 338 8 L 338 1 L 356 12.5 L 338 24 L 338 17 L 198 17 C 186 17 179 18 174 22 Z"
          fill="url(#flomechArrowTop)"
        />

        {/* Bottom left-pointing flow arrow */}
        <path
          d="M 196 62 C 189 72 178 74 162 74 L 22 74 L 22 81 L 4 69.5 L 22 58 L 22 65 L 162 65 C 174 65 181 64 186 60 Z"
          fill="url(#flomechArrowBottom)"
        />

        {/* Italic bold geometric FLOMECH wordmark */}
        <text
          x="180"
          y="54"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="var(--font-manrope), var(--font-inter), sans-serif"
          fontWeight="800"
          fontSize="43"
          fontStyle="italic"
          letterSpacing="3"
        >
          FLOMECH
        </text>
      </svg>

      {showTagline && (
        <span className="mt-1 text-[10px] font-mono tracking-[0.34em] text-[#00C8E8] uppercase">
          ENGINEERED SOLUTIONS.
        </span>
      )}
    </div>
  );
}
