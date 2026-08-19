import { useState } from "react";
import { MapPin, Plus } from "lucide-react";
import { trips } from "../data/destinations";
import { kyotoItinerary } from "../data/itinerary";
import { Itinerary } from "./Itinerary";
import { MapPreview } from "./MapPreview";

type Tab = "Overview" | "Itinerary" | "Map";
const tabs: Tab[] = ["Overview", "Itinerary", "Map"];

const day1 = kyotoItinerary[0];

export function ProductDashboard() {
  const [activeTab, setActiveTab] = useState<Tab>("Itinerary");

  return (
    <div className="grid grid-cols-1 overflow-hidden rounded-[28px] border border-border bg-bg-raised shadow-[0_30px_80px_-40px_hsl(var(--shadow-color)/0.45)] md:grid-cols-[220px_1fr]">
      {/* Sidebar */}
      <aside className="hidden border-b border-border bg-surface/60 p-5 md:block md:border-b-0 md:border-r">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-text-faint">My Trips</h3>
          <button
            type="button"
            aria-label="Add a new trip"
            className="flex h-6 w-6 items-center justify-center rounded-full border border-border-strong text-text-muted transition-colors hover:bg-surface-hover"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        </div>
        <ul className="flex flex-col gap-1">
          {trips.map((trip) => (
            <li key={trip.id}>
              <button
                type="button"
                className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm transition-colors ${
                  trip.active
                    ? "bg-accent-soft/70 text-text font-medium"
                    : "text-text-muted hover:bg-surface-hover"
                }`}
              >
                <MapPin className={`h-3.5 w-3.5 shrink-0 ${trip.active ? "text-accent" : "text-text-faint"}`} />
                <span className="flex-1 truncate">{trip.city}</span>
              </button>
            </li>
          ))}
        </ul>
      </aside>

      {/* Main */}
      <div className="p-5 sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h3 className="font-display text-2xl font-medium text-text sm:text-3xl">Kyoto, Japan</h3>
            <p className="mt-1 text-sm text-text-muted">April 18 – 22 · 4 days · 2 travelers</p>
          </div>
          <div className="flex gap-1 rounded-full border border-border bg-bg p-1">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  activeTab === tab ? "bg-accent text-[#fbf6ee]" : "text-text-muted hover:text-text"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6">
          {activeTab === "Overview" && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[
                { label: "Best for", value: "Culture · Food · Slow travel" },
                { label: "Pace", value: "1 full day, 3 easygoing" },
                { label: "Travel style", value: "Walkable · Curious · Flexible" },
              ].map((item) => (
                <div key={item.label} className="rounded-xl border border-border bg-surface p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-text-faint">{item.label}</p>
                  <p className="mt-2 text-sm text-text">{item.value}</p>
                </div>
              ))}
              <div className="sm:col-span-3">
                <MapPreview stops={day1.stops} activeIndex={0} dayLabel={day1.label} />
              </div>
            </div>
          )}

          {activeTab === "Itinerary" && (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_320px]">
              <div>
                <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-text-faint">
                  {day1.label} · {day1.title}
                </p>
                <Itinerary stops={day1.stops} compact />
              </div>
              <div className="hidden lg:block">
                <MapPreview stops={day1.stops} activeIndex={0} dayLabel={day1.label} />
              </div>
            </div>
          )}

          {activeTab === "Map" && (
            <div className="mx-auto max-w-md">
              <MapPreview stops={day1.stops} activeIndex={0} dayLabel={day1.label} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
