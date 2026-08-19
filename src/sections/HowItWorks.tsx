import { motion } from "framer-motion";
import { MapPin, Search } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Choose",
    copy: "Tell Roam where you're going and what you enjoy.",
    visual: <ChooseVisual />,
  },
  {
    number: "02",
    title: "Shape",
    copy: "Build a flexible itinerary around your interests and pace.",
    visual: <ShapeVisual />,
  },
  {
    number: "03",
    title: "Roam",
    copy: "Keep the plan close when you need it and ignore it when you don't.",
    visual: <RoamVisual />,
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-y border-border bg-surface/40 py-20 sm:py-28">
      <div className="container-roam">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-xs font-semibold uppercase tracking-wide text-accent">How Roam works</p>
          <h2 className="mt-3 font-display text-3xl font-medium text-text sm:text-4xl">
            Three steps. No spreadsheets.
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1], delay: i * 0.1 }}
              className="flex flex-col"
            >
              <div className="mb-5 flex h-44 items-center justify-center rounded-2xl border border-border bg-bg p-5">
                {step.visual}
              </div>
              <span className="font-display text-sm text-text-faint">{step.number}</span>
              <h3 className="mt-1 font-display text-xl font-medium text-text">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-text-muted">{step.copy}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ChooseVisual() {
  return (
    <div className="w-full max-w-[220px]">
      <div className="flex items-center gap-2 rounded-full border border-border-strong bg-surface px-3.5 py-2.5">
        <Search className="h-3.5 w-3.5 text-text-faint" aria-hidden="true" />
        <span className="text-sm text-text-muted">Kyoto, Japan</span>
      </div>
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {["Culture", "Food", "Slow travel"].map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-border-strong bg-accent-soft/60 px-2.5 py-1 text-xs text-text"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

function ShapeVisual() {
  const rows = [
    { time: "09:00", label: "Fushimi Inari", active: true },
    { time: "13:00", label: "Nishiki Market", active: false },
    { time: "18:30", label: "Gion Walk", active: false },
  ];
  return (
    <div className="w-full max-w-[220px] space-y-1.5">
      {rows.map((row) => (
        <div
          key={row.label}
          className={`flex items-center gap-2.5 rounded-lg border px-2.5 py-2 text-sm ${
            row.active ? "border-accent/40 bg-accent-soft/60" : "border-border bg-surface"
          }`}
        >
          <span className="text-xs text-text-faint">{row.time}</span>
          <span className="flex-1 truncate text-text">{row.label}</span>
          <span className="flex h-4 w-4 flex-col justify-center gap-[3px]" aria-hidden="true">
            <span className="h-[2px] w-full rounded-full bg-text-faint" />
            <span className="h-[2px] w-full rounded-full bg-text-faint" />
          </span>
        </div>
      ))}
    </div>
  );
}

function RoamVisual() {
  return (
    <div className="relative flex h-full w-full max-w-[160px] items-center justify-center">
      <div className="w-full rounded-2xl border border-border-strong bg-surface p-3 shadow-[0_16px_40px_-24px_hsl(var(--shadow-color)/0.5)]">
        <div className="flex items-center gap-1.5 text-xs font-medium text-text">
          <MapPin className="h-3 w-3 text-accent" aria-hidden="true" />
          Gion District
        </div>
        <div className="mt-2 h-16 rounded-lg bg-[radial-gradient(circle_at_30%_30%,var(--color-accent-soft),var(--color-bg-raised))]" />
        <p className="mt-2 text-[11px] leading-snug text-text-muted">2 min walk to next stop</p>
      </div>
    </div>
  );
}
