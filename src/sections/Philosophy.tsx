import { motion } from "framer-motion";

export function Philosophy() {
  return (
    <section className="border-y border-border py-28 sm:py-36">
      <div className="container-roam">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="text-balance font-display text-3xl font-medium leading-[1.15] text-text sm:text-5xl">
            The best itinerary isn't the fullest one.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-balance text-base leading-relaxed text-text-muted sm:text-lg">
            Roam helps you find the balance between having a plan and leaving space
            for the places you didn't know you'd love.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
