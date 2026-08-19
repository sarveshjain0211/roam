import { motion } from "framer-motion";
import type { ItineraryStop } from "../data/itinerary";

interface MapPreviewProps {
  stops: ItineraryStop[];
  activeIndex: number;
  onSelectStop?: (index: number) => void;
  dayLabel: string;
}

const blocks = [
  { x: 4, y: 6, w: 22, h: 16, r: 3 },
  { x: 30, y: 4, w: 18, h: 10, r: 3 },
  { x: 62, y: 6, w: 20, h: 14, r: 3 },
  { x: 4, y: 60, w: 18, h: 18, r: 3 },
  { x: 60, y: 62, w: 24, h: 20, r: 3 },
  { x: 30, y: 66, w: 16, h: 14, r: 3 },
  { x: 4, y: 26, w: 14, h: 12, r: 3 },
  { x: 80, y: 30, w: 14, h: 16, r: 3 },
];

export function MapPreview({ stops, activeIndex, onSelectStop, dayLabel }: MapPreviewProps) {
  const path = stops.map((s) => `${s.map.x},${s.map.y}`).join(" ");

  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px] border border-border bg-[radial-gradient(circle_at_30%_20%,var(--color-bg-raised),var(--color-surface))] sm:aspect-square lg:aspect-[4/5]">
      <div className="absolute left-4 top-4 z-10 rounded-full border border-border-strong/60 bg-bg/80 px-3 py-1.5 text-xs font-medium tracking-wide text-text-muted backdrop-blur-sm">
        {dayLabel} route
      </div>

      <svg viewBox="0 0 100 100" className="h-full w-full" role="img" aria-label={`Stylized map of ${dayLabel} stops in Kyoto`}>
        <defs>
          <linearGradient id="riverGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--color-sage)" stopOpacity="0.35" />
            <stop offset="100%" stopColor="var(--color-sage)" stopOpacity="0.15" />
          </linearGradient>
        </defs>

        {blocks.map((b, i) => (
          <rect
            key={i}
            x={b.x}
            y={b.y}
            width={b.w}
            height={b.h}
            rx={b.r}
            fill="var(--color-border)"
            opacity={0.35}
          />
        ))}

        <path
          d="M -5 50 C 20 45, 30 60, 50 55 C 70 50, 80 65, 105 58"
          fill="none"
          stroke="url(#riverGrad)"
          strokeWidth="6"
          strokeLinecap="round"
        />

        <motion.polyline
          key={dayLabel}
          points={path}
          fill="none"
          stroke="var(--color-accent)"
          strokeWidth="0.8"
          strokeDasharray="2.5 2"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
        />

        {stops.map((stop, i) => {
          const isActive = i === activeIndex;
          return (
            <g
              key={stop.title}
              transform={`translate(${stop.map.x} ${stop.map.y})`}
              className={onSelectStop ? "cursor-pointer" : ""}
              onClick={() => onSelectStop?.(i)}
            >
              {isActive && (
                <motion.circle
                  r="4.5"
                  fill="var(--color-accent)"
                  opacity={0.18}
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 0.18 }}
                  transition={{ duration: 0.5 }}
                />
              )}
              <circle
                r={isActive ? 2.6 : 1.8}
                fill={isActive ? "var(--color-accent)" : "var(--color-bg)"}
                stroke="var(--color-accent)"
                strokeWidth={isActive ? 0 : 0.6}
                className="transition-all duration-300"
              />
              {isActive && (
                <text
                  x="0"
                  y="-5.5"
                  textAnchor="middle"
                  fontSize="3.2"
                  fill="var(--color-text)"
                  fontFamily="Inter, sans-serif"
                  fontWeight={600}
                >
                  {i + 1}. {stop.title}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
