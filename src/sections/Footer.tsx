const columns = [
  {
    title: "Explore",
    links: [
      { label: "Explore", href: "#destination" },
      { label: "Planner", href: "#showcase" },
      { label: "Features", href: "#features" },
      { label: "How it works", href: "#how-it-works" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Travel guides", href: "#" },
      { label: "Help", href: "#" },
      { label: "Changelog", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border py-14">
      <div className="container-roam">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-[1.2fr_1fr_1fr_1fr]">
          <div>
            <p className="font-display text-xl font-semibold text-text">ROAM</p>
            <p className="mt-2 max-w-[220px] text-sm text-text-muted">
              Plan the trip. Keep the adventure.
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-xs font-semibold uppercase tracking-wide text-text-faint">{col.title}</h3>
              <ul className="mt-3 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-sm text-text-muted transition-colors hover:text-text">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-border pt-6">
          <p className="text-xs text-text-faint">© 2026 Roam. A concept product built for a frontend design challenge.</p>
        </div>
      </div>
    </footer>
  );
}
