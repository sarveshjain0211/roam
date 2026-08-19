import { motion, type Variants } from "framer-motion";
import { ArrowRight, Compass } from "lucide-react";
import { Button } from "../components/Button";

const easeOut = [0.4, 0, 0.2, 1] as const;

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.09, delayChildren: 0.05 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut } },
};

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-14 pb-20 sm:pt-20 sm:pb-28">
      <div className="container-roam grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p
            variants={item}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-3.5 py-1.5 text-xs font-medium uppercase tracking-wide text-text-muted"
          >
            <Compass className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            Your trip, beautifully organized.
          </motion.p>

          <motion.h1
            variants={item}
            className="text-balance font-display text-[2.5rem] font-medium leading-[1.08] text-text sm:text-6xl lg:text-[3.4rem]"
          >
            Plan the trip.
            <br />
            <span className="italic text-accent">Keep the adventure.</span>
          </motion.h1>

          <motion.p variants={item} className="mt-6 max-w-lg text-balance text-lg leading-relaxed text-text-muted">
            Roam turns scattered travel ideas into a flexible day-by-day itinerary —
            so you can spend less time planning and more time going.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
            <Button>
              Plan a trip
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button variant="ghost" className="!px-2">
              Explore Roam
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
          className="relative"
        >
          <HeroVisual />
        </motion.div>
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[32px] border border-border shadow-[0_40px_100px_-50px_hsl(var(--shadow-color)/0.6)] sm:aspect-[3/4]">
      <svg viewBox="0 0 400 500" className="h-full w-full" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Editorial illustration of Kyoto at dusk, with layered hills and a torii gate silhouette">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e8956a" />
            <stop offset="45%" stopColor="#d97c52" />
            <stop offset="100%" stopColor="#bf5a34" />
          </linearGradient>
          <linearGradient id="hillFar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#a8563a" />
            <stop offset="100%" stopColor="#8a4530" />
          </linearGradient>
          <linearGradient id="hillNear" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5c3324" />
            <stop offset="100%" stopColor="#3a2018" />
          </linearGradient>
        </defs>

        <rect width="400" height="500" fill="url(#sky)" />

        <circle cx="200" cy="200" r="70" fill="#f4ecdf" opacity="0.9" />

        <path d="M0 290 C 60 250, 120 270, 180 240 C 260 200, 320 260, 400 230 L 400 500 L 0 500 Z" fill="url(#hillFar)" opacity="0.85" />
        <path d="M0 360 C 80 320, 160 350, 230 320 C 300 295, 350 330, 400 310 L 400 500 L 0 500 Z" fill="url(#hillNear)" />

        <g transform="translate(200 415)" opacity="0.92">
          <rect x="-58" y="-4" width="116" height="9" rx="1.5" fill="#2a1712" />
          <rect x="-50" y="4" width="100" height="6" rx="1.5" fill="#2a1712" />
          <rect x="-44" y="-4" width="9" height="70" fill="#2a1712" />
          <rect x="35" y="-4" width="9" height="70" fill="#2a1712" />
          <rect x="-52" y="32" width="104" height="8" rx="1.5" fill="#2a1712" />
        </g>

        <g fill="#f4ecdf" opacity="0.85">
          <circle cx="60" cy="70" r="1.6" />
          <circle cx="110" cy="50" r="1.2" />
          <circle cx="330" cy="60" r="1.6" />
          <circle cx="300" cy="100" r="1.1" />
          <circle cx="40" cy="120" r="1.1" />
        </g>
      </svg>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/15 bg-black/35 p-4 text-[#fbf6ee] backdrop-blur-md sm:bottom-6 sm:left-6 sm:right-6 sm:p-5"
      >
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] opacity-90">Kyoto</p>
          <p className="text-xs font-medium opacity-75">4 Days</p>
        </div>
        <p className="mt-2.5 font-display text-lg font-medium sm:text-xl">Day 01 — Temples + Gion</p>
        <ul className="mt-3 space-y-1.5 text-sm opacity-90">
          <li className="flex justify-between"><span>09:00</span><span className="text-right">Fushimi Inari</span></li>
          <li className="flex justify-between"><span>13:00</span><span className="text-right">Nishiki Market</span></li>
          <li className="flex justify-between"><span>18:30</span><span className="text-right">Gion Walk</span></li>
        </ul>
      </motion.div>
    </div>
  );
}
