import { motion } from "framer-motion";
import { kyotoProfile } from "../data/destinations";
import { kyotoItinerary } from "../data/itinerary";

export function DestinationSection() {
  return (
    <section id="destination" className="py-20 sm:py-28">
      <div className="container-roam grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        >
          <DestinationVisual />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1], delay: 0.1 }}
          className="flex flex-col justify-center"
        >
          <p className="text-xs font-semibold uppercase tracking-wide text-accent">Destination experience</p>
          <h2 className="mt-3 text-balance font-display text-3xl font-medium leading-tight text-text sm:text-4xl">
            A plan should leave room for the unexpected.
          </h2>

          <p className="mt-4 max-w-md text-balance text-base leading-relaxed text-text-muted">
            {kyotoProfile.description}
          </p>

          <dl className="mt-8 grid grid-cols-1 gap-5 border-t border-border pt-6 sm:grid-cols-3">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-text-faint">Best for</dt>
              <dd className="mt-1.5 text-sm text-text">{kyotoProfile.bestFor.join(" · ")}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-text-faint">Trip length</dt>
              <dd className="mt-1.5 text-sm text-text">{kyotoProfile.tripLength}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-text-faint">Travel style</dt>
              <dd className="mt-1.5 text-sm text-text">{kyotoProfile.travelStyle.join(" · ")}</dd>
            </div>
          </dl>

          <div className="mt-8 flex gap-3 overflow-x-auto pb-1">
            {kyotoItinerary.map((day) => (
              <div
                key={day.id}
                className="w-[150px] shrink-0 rounded-xl border border-border bg-surface p-3.5"
              >
                <p className="text-xs font-semibold text-accent">{day.label}</p>
                <p className="mt-1 font-display text-sm font-medium text-text">{day.title}</p>
                <p className="mt-1 text-xs text-text-faint">{day.stops.length} stops</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function DestinationVisual() {
  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px] border border-border sm:aspect-[3/4] lg:aspect-[4/5]">
      <svg viewBox="0 0 400 500" className="h-full w-full" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Editorial illustration of a bamboo grove in Arashiyama, Kyoto">
        <defs>
          <linearGradient id="groveSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#dfe6c9" />
            <stop offset="100%" stopColor="#b8c397" />
          </linearGradient>
        </defs>
        <rect width="400" height="500" fill="url(#groveSky)" />
        {Array.from({ length: 14 }).map((_, i) => {
          const x = 10 + i * 29 + (i % 2 === 0 ? 4 : -4);
          const depth = i % 3;
          const width = depth === 0 ? 14 : depth === 1 ? 10 : 7;
          const color = depth === 0 ? "#4a5233" : depth === 1 ? "#5f6a40" : "#7c8355";
          return (
            <g key={i}>
              <rect x={x} y="60" width={width} height="440" rx={width / 2} fill={color} opacity={depth === 0 ? 0.95 : 0.75} />
              {Array.from({ length: 6 }).map((__, j) => (
                <rect key={j} x={x - 1.5} y={90 + j * 62} width={width + 3} height="3" rx="1.5" fill="#2f3520" opacity="0.4" />
              ))}
            </g>
          );
        })}
        <rect y="420" width="400" height="80" fill="#4a4530" opacity="0.35" />
      </svg>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/5" />
    </div>
  );
}
