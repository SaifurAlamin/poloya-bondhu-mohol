
import { motion } from "framer-motion";

export default function SectionHeading({
  tag,
  title,
  description,
  light = false,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
      className="mx-auto mb-12 max-w-2xl text-center"
    >
      <span
        className={`mb-3 inline-block text-sm font-bold uppercase tracking-[0.2em] ${
          light ? "text-amber-300" : "text-emerald-600"
        }`}
      >
        {tag}
      </span>

      <h2
        className={`text-3xl font-extrabold leading-tight md:text-5xl ${
          light ? "text-white" : "text-slate-900"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 text-base leading-7 ${
            light ? "text-white/70" : "text-slate-600"
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
