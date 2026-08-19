import { motion } from "framer-motion";
import { ProductDashboard } from "../components/ProductDashboard";

export function ProductShowcase() {
  return (
    <section id="showcase" className="py-20 sm:py-28">
      <div className="container-roam">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-wide text-accent">Product showcase</p>
          <h2 className="mt-3 text-balance font-display text-3xl font-medium leading-tight text-text sm:text-4xl">
            From "where should we go?" to "here's the plan."
          </h2>
          <p className="mt-4 text-balance text-base text-text-muted sm:text-lg">
            This is Roam's actual planning surface — trips on the left, a living itinerary in the middle,
            and a map that tracks every stop.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1], delay: 0.1 }}
          className="mt-12 sm:mt-16"
        >
          <ProductDashboard />
        </motion.div>
      </div>
    </section>
  );
}
