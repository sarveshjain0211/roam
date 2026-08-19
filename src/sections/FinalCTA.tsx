import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "../components/Button";

export function FinalCTA() {
  return (
    <section className="py-24 sm:py-32">
      <div className="container-roam">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="mx-auto flex max-w-2xl flex-col items-center rounded-[32px] border border-border bg-surface px-6 py-16 text-center sm:px-12 sm:py-20"
        >
          <h2 className="text-balance font-display text-3xl font-medium leading-tight text-text sm:text-4xl">
            Your next adventure starts with a better plan.
          </h2>
          <p className="mt-4 max-w-md text-balance text-base leading-relaxed text-text-muted">
            Build a trip that gives you direction without taking away the freedom to wander.
          </p>
          <Button className="mt-8">
            Plan your trip
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
