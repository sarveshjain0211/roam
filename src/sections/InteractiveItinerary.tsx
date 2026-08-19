import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Footprints, Gauge } from "lucide-react";
import { kyotoItinerary } from "../data/itinerary";
import { Itinerary } from "../components/Itinerary";
import { MapPreview } from "../components/MapPreview";

export function InteractiveItinerary() {
  const [activeDay, setActiveDay] = useState(0);
  const [activeStop, setActiveStop] = useState(0);
  const day = kyotoItinerary[activeDay];

  function selectDay(index: number) {
    setActiveDay(index);
    setActiveStop(0);
  }

  return (
    <section className="py-20 sm:py-28">
      <div className="container-roam">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-xs font-semibold uppercase tracking-wide text-accent">Interactive itinerary</p>
          <h2 className="mt-3 font-display text-3xl font-medium text-text sm:text-4xl">
            Your trip, one day at a time.
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Select a day"
          className="mx-auto mt-10 flex max-w-full gap-2 overflow-x-auto px-1 pb-1 sm:justify-center"
        >
          {kyotoItinerary.map((d, i) => (
            <button
              key={d.id}
              role="tab"
              aria-selected={activeDay === i}
              onClick={() => selectDay(i)}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                activeDay === i
                  ? "border-accent bg-accent text-[#fbf6ee]"
                  : "border-border-strong bg-bg text-text-muted hover:text-text"
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={day.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            className="mt-10"
          >
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-medium text-text-faint">{day.label}</p>
                <h3 className="font-display text-2xl font-medium text-text sm:text-3xl">{day.title}</h3>
                <p className="mt-1 max-w-md text-sm text-text-muted">{day.summary}</p>
              </div>
              <div className="flex gap-4 text-sm text-text-muted">
                <span className="flex items-center gap-1.5">
                  <Footprints className="h-4 w-4 text-accent" aria-hidden="true" />
                  {day.walkingDistance} · {day.walkingTime}
                </span>
                <span className="flex items-center gap-1.5">
                  <Gauge className="h-4 w-4 text-accent" aria-hidden="true" />
                  {day.pace} pace
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 rounded-[28px] border border-border bg-bg-raised p-5 sm:p-7 lg:grid-cols-[1fr_380px]">
              <Itinerary stops={day.stops} activeIndex={activeStop} onSelectStop={setActiveStop} />
              <MapPreview stops={day.stops} activeIndex={activeStop} onSelectStop={setActiveStop} dayLabel={day.label} />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
