# Decisions

## 1. Why this approach over the obvious alternative?

The obvious version of this brief is a generic "AI travel assistant" landing page: a chat input in the hero, a gradient headline, glassmorphic cards, and stock photography. I deliberately avoided all of it.

Instead, Roam is positioned as an editorial travel *workspace* — closer to a well-designed product than an AI demo. Two decisions drove that:

- **No stock/external photography.** The hero and destination visuals are original SVG illustrations (a dusk skyline with a torii silhouette; a bamboo-grove abstraction) rendered inline instead of pulled from an image CDN. This keeps the brand visually distinct, keeps the bundle self-contained, and removes the single biggest risk to a "must build successfully and deploy" assignment: a broken or slow-loading external image at demo time.
- **The product had to be real, not decorative.** Rather than three icon cards for "the product," I built an actual tabbed dashboard (trips sidebar, Overview/Itinerary/Map, a stylized SVG map with a live route line) and a genuinely interactive 4-day itinerary switcher where selecting a day or a stop updates the timeline, the map markers, and the trip metadata together. That interaction is the thing I'd want an interviewer to click first.

## 2. What trade-off did you make under the time limit?

Only Kyoto has a fully populated 4-day itinerary with real stop-by-stop data; Lisbon and New York exist as trip entries (sidebar, dates, traveler count) but aren't built out day-by-day. I chose depth on one destination over shallow breadth on three, since the assignment's interactive itinerary requirement is explicitly day-based, not destination-based.

The map is a stylized SVG (abstract blocks, a river curve, percentage-positioned pins) rather than a real mapping library, per the brief's own guidance — but with a real week I'd add gentle pan/zoom and cluster pins when stops overlap. I'd also make the "reorder your day" feature in the Feature Showcase section actually draggable (via Framer Motion's `Reorder`) instead of a static mockup of the interaction, add a second fully-built destination to prove the data model generalizes, and do a proper screen-reader pass rather than relying on semantic markup + visible focus states alone.

## 3. Where did you use AI tools, and what did you verify?

The entire implementation — scaffolding, component/section code, the Tailwind design tokens, the SVG illustrations, and the copy adaptation from the brief — was written with Claude Code in this session. Nothing here was hand-typed separately and pasted in.

What I verified directly, not just assumed:

- **Build correctness:** `tsc -b && vite build` was run and fixed to a clean pass (it initially failed on Framer Motion's stricter `Variants`/`Easing` typing, which I resolved with explicit typing rather than loosening `tsc`).
- **Real rendering, not just types:** I started the dev server and used Playwright to screenshot the app at 390px, 768px, 1024px, and 1440px and check for horizontal overflow and console errors programmatically rather than eyeballing.
- **Caught a real bug this way:** at 390px, the site had 266px of horizontal overflow. The cause was a classic CSS grid blowout — several sections used `grid lg:grid-cols-2` (etc.) without an explicit *base* column count, so on mobile the browser's implicit auto-sized track expanded to fit its widest child (a horizontally-scrolling row of day-preview cards) instead of shrinking to the viewport. I fixed every affected container by adding an explicit `grid-cols-1` base, re-ran the check, and confirmed zero overflow at all four breakpoints with zero console errors.

I did not fabricate results I hadn't run — where something wasn't tool-verified (e.g. real screen-reader behavior), it's called out above as remaining work rather than claimed as done.
