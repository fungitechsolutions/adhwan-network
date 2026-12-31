"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";

const TEETH = [0, 60, 120, 180, 240, 300];

/** Rewind Fest's tape. `progress` 0 to 1 winds it back onto the left reel. */
export function Cassette({
  progress,
  children,
}: {
  progress: MotionValue<number>;
  /** Written on the label. */
  children: React.ReactNode;
}) {
  const turn = useTransform(progress, [0, 1], [0, -1800]);
  const left = useTransform(progress, [0, 1], [52, 92]);
  const right = useTransform(progress, [0, 1], [92, 52]);

  return (
    <div className="@container relative aspect-[8/5] w-full">
      <svg aria-hidden viewBox="0 0 640 400" className="absolute inset-0 size-full">
        <defs>
          <linearGradient id="tape-shell" x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0" stopColor="#3552b4" />
            <stop offset="1" stopColor="#182a6b" />
          </linearGradient>
          <linearGradient id="tape-label" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#d3e94a" />
            <stop offset="1" stopColor="var(--brand-green)" />
          </linearGradient>
          <clipPath id="tape-window">
            <rect x="136" y="176" width="368" height="96" rx="48" />
          </clipPath>
        </defs>

        <rect x="4" y="4" width="632" height="392" rx="26" fill="url(#tape-shell)" />
        <rect x="4" y="4" width="632" height="392" rx="26" fill="none" stroke="#fff" strokeOpacity="0.22" strokeWidth="2" />
        {[
          [28, 28],
          [612, 28],
          [28, 372],
          [612, 372],
        ].map(([cx, cy]) => (
          <g key={`${cx}-${cy}`}>
            <circle cx={cx} cy={cy} r="9" fill="#0f1c4c" />
            <path d={`M${cx - 5} ${cy}h10M${cx} ${cy - 5}v10`} stroke="#6f86d6" strokeWidth="2" />
          </g>
        ))}

        <rect x="48" y="36" width="544" height="270" rx="16" fill="url(#tape-label)" />
        <path d="M48 282h544v8a16 16 0 0 1-16 16H64a16 16 0 0 1-16-16z" fill="var(--brand-blue)" />

        <rect x="128" y="168" width="384" height="112" rx="56" fill="#24398a" />
        <rect x="136" y="176" width="368" height="96" rx="48" fill="#0b0f1f" />
        <g clipPath="url(#tape-window)">
          <motion.circle cx="196" cy="224" r={left} fill="#3a241b" />
          <motion.circle cx="444" cy="224" r={right} fill="#3a241b" />
        </g>
        {[196, 444].map((cx) => (
          <g key={cx} transform={`translate(${cx} 224)`}>
            <motion.g style={{ rotate: turn, transformBox: "fill-box", transformOrigin: "center" }} className="motion-reduce:transform-none!">
              <circle r="40" fill="#f4f6ff" />
              <circle r="33" fill="none" stroke="var(--brand-blue)" strokeWidth="8" strokeDasharray="17.3 17.3" />
              <circle r="21" fill="#0b0f1f" />
              {TEETH.map((a) => (
                <rect key={a} x="-3" y="-22" width="6" height="10" fill="#f4f6ff" transform={`rotate(${a})`} />
              ))}
            </motion.g>
          </g>
        ))}

        <path d="M150 396l22-66h296l22 66z" fill="#22388c" stroke="#fff" strokeOpacity="0.16" strokeWidth="2" />
        {[212, 428].map((cx) => (
          <circle key={cx} cx={cx} cy="366" r="11" fill="#060a1a" />
        ))}
        {[268, 372].map((cx) => (
          <rect key={cx} x={cx - 8} y="360" width="16" height="16" rx="3" fill="#060a1a" />
        ))}
      </svg>
      <div className="absolute inset-x-[11%] top-[11.5%] flex h-[28%] flex-col justify-center border-b-2 border-[#182a6b]/40 text-center text-[#101c4d]">
        {children}
      </div>
    </div>
  );
}
