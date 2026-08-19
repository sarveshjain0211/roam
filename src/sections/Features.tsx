import { motion } from "framer-motion";
import { GripVertical, MapPin, MessageSquare, X } from "lucide-react";

export function Features() {
  return (
    <section id="features" className="py-20 sm:py-28">
      <div className="container-roam">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-xs font-semibold uppercase tracking-wide text-accent">Feature showcase</p>
          <h2 className="mt-3 font-display text-3xl font-medium text-text sm:text-4xl">
            Built around how trips actually go.
          </h2>
        </div>

        <div className="mt-16 flex flex-col gap-20 sm:mt-20 sm:gap-28">
          <FeatureRow
            eyebrow="Feature 01"
            title="A plan that adapts"
            copy="Change the order, remove a stop, or slow down the day. Roam's itinerary is built to be rearranged, not rebuilt."
            visual={<AdaptVisual />}
          />
          <FeatureRow
            eyebrow="Feature 02"
            title="Everything in one place"
            copy="Places, activities, notes and timing stay connected — no more switching between a map, a spreadsheet, and a group chat."
            visual={<ConnectedVisual />}
            reverse
          />
          <FeatureRow
            eyebrow="Feature 03"
            title="Built for real travel"
            copy="Your itinerary is a guide, not a schedule you have to obey. Every stop is a suggestion you're free to skip."
            visual={<RealTravelVisual />}
          />
        </div>
      </div>
    </section>
  );
}

function FeatureRow({
  eyebrow,
  title,
  copy,
  visual,
  reverse,
}: {
  eyebrow: string;
  title: string;
  copy: string;
  visual: React.ReactNode;
  reverse?: boolean;
}) {
  return (
    <div className={`grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16 ${reverse ? "lg:[&>*:first-child]:order-2" : ""}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
      >
        <p className="text-xs font-semibold uppercase tracking-wide text-accent">{eyebrow}</p>
        <h3 className="mt-2 font-display text-2xl font-medium text-text sm:text-3xl">{title}</h3>
        <p className="mt-3 max-w-md text-base leading-relaxed text-text-muted">{copy}</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
      >
        {visual}
      </motion.div>
    </div>
  );
}

function AdaptVisual() {
  const rows = [
    { time: "09:00", title: "Fushimi Inari", state: "default" },
    { time: "12:30", title: "Nishiki Market", state: "removed" },
    { time: "15:00", title: "Kiyomizu-dera", state: "default" },
    { time: "18:30", title: "Gion Walk — moved later", state: "highlight" },
  ] as const;

  return (
    <div className="rounded-2xl border border-border bg-surface p-4 sm:p-5">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-text-faint">Day 01</p>
      <div className="space-y-1.5">
        {rows.map((row) => (
          <div
            key={row.title}
            className={`flex items-center gap-3 rounded-lg border px-3 py-2.5 text-sm ${
              row.state === "removed"
                ? "border-border bg-bg text-text-faint line-through opacity-60"
                : row.state === "highlight"
                ? "border-accent/40 bg-accent-soft/60 text-text"
                : "border-border bg-bg text-text"
            }`}
          >
            <GripVertical className="h-3.5 w-3.5 shrink-0 text-text-faint" aria-hidden="true" />
            <span className="text-xs text-text-faint">{row.time}</span>
            <span className="flex-1 truncate">{row.title}</span>
            {row.state === "removed" && <X className="h-3.5 w-3.5 shrink-0 text-text-faint" aria-hidden="true" />}
          </div>
        ))}
      </div>
    </div>
  );
}

function ConnectedVisual() {
  return (
    <div className="rounded-2xl border border-border bg-surface p-4 sm:p-5">
      <div className="flex items-start gap-3 rounded-lg border border-border bg-bg p-3.5">
        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
        <div className="flex-1">
          <p className="text-sm font-medium text-text">Nishiki Market</p>
          <p className="text-xs text-text-faint">12:30 · 1h 15m · Lunch</p>
        </div>
      </div>
      <div className="ml-2 h-4 w-px bg-border" />
      <div className="ml-2 flex items-start gap-3 rounded-lg border border-border bg-bg p-3.5">
        <MessageSquare className="mt-0.5 h-4 w-4 shrink-0 text-sage" aria-hidden="true" />
        <p className="text-sm text-text-muted">"Try the tamagoyaki stall near the east entrance."</p>
      </div>
    </div>
  );
}

function RealTravelVisual() {
  return (
    <div className="rounded-2xl border border-border bg-surface p-4 sm:p-5">
      <div className="flex items-center justify-between rounded-lg border border-border bg-bg px-3.5 py-3">
        <div>
          <p className="text-sm font-medium text-text">Arashiyama Bamboo Grove</p>
          <p className="text-xs text-text-faint">Suggested · 08:00</p>
        </div>
        <span className="rounded-full border border-sage/40 bg-sage-soft px-2.5 py-1 text-xs font-medium text-sage">
          Optional
        </span>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-text-faint">
        Skip it, swap it, or stay longer — nothing on your plan is mandatory.
      </p>
    </div>
  );
}
