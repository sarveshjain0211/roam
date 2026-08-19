import { Footprints, Landmark, Palette, ShoppingBag, Trees, UtensilsCrossed } from "lucide-react";
import type { StopCategory, ItineraryStop } from "../data/itinerary";

const categoryMeta: Record<StopCategory, { icon: typeof Landmark; label: string }> = {
  temple: { icon: Landmark, label: "Temple" },
  food: { icon: UtensilsCrossed, label: "Food" },
  market: { icon: ShoppingBag, label: "Market" },
  walk: { icon: Footprints, label: "Walk" },
  nature: { icon: Trees, label: "Nature" },
  culture: { icon: Palette, label: "Culture" },
};

interface ItineraryProps {
  stops: ItineraryStop[];
  activeIndex?: number;
  onSelectStop?: (index: number) => void;
  compact?: boolean;
}

export function Itinerary({ stops, activeIndex, onSelectStop, compact }: ItineraryProps) {
  return (
    <ol className="relative">
      {stops.map((stop, i) => {
        const { icon: Icon, label } = categoryMeta[stop.category];
        const isActive = activeIndex === i;
        const isLast = i === stops.length - 1;
        const Wrapper = onSelectStop ? "button" : "div";

        return (
          <li key={stop.title} className="relative flex gap-4 pb-6 last:pb-0">
            <div className="flex flex-col items-center">
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
                  isActive
                    ? "border-accent bg-accent text-[#fbf6ee]"
                    : "border-border-strong bg-bg text-text-muted"
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              {!isLast && <span className="mt-1 w-px flex-1 bg-border" aria-hidden="true" />}
            </div>

            <Wrapper
              {...(onSelectStop ? { onClick: () => onSelectStop(i), type: "button" } : {})}
              className={`-mt-1 flex-1 rounded-xl border p-4 text-left transition-all duration-200 ${
                isActive
                  ? "border-accent/40 bg-accent-soft/60"
                  : "border-transparent bg-transparent hover:border-border hover:bg-surface"
              } ${onSelectStop ? "cursor-pointer" : ""}`}
            >
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                <span className="text-xs font-semibold uppercase tracking-wide text-accent">
                  {stop.period} · {stop.time}
                </span>
                <span className="text-xs text-text-faint">{stop.duration}</span>
              </div>
              <h4 className="mt-1.5 font-display text-lg font-medium text-text">{stop.title}</h4>
              <p className="mt-0.5 text-sm text-text-muted">{stop.location} · {label}</p>
              {!compact && (
                <p className="mt-2 text-sm leading-relaxed text-text-muted">{stop.description}</p>
              )}
            </Wrapper>
          </li>
        );
      })}
    </ol>
  );
}
