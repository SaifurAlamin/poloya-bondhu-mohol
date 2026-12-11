
import { motion } from "framer-motion";
import { ArrowRight, Users } from "lucide-react";

export default function Join({ t }) {
  return (
    <section className="bg-green-700 px-5 py-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-4xl text-center text-white"
      >
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15">
          <Users size={32} />
        </div>

        <span className="font-bold tracking-widest text-emerald-200">
          {t.join.tag}
        </span>

        <h2 className="mt-4 text-3xl font-extrabold leading-tight md:text-5xl">
          {t.join.title}
        </h2>

        <p className="mx-auto mt-5 max-w-2xl leading-8 text-white/80">
          {t.join.description}
        </p>

        <a
          href="#contact"
          className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 font-bold text-emerald-800 transition hover:-translate-y-1 hover:bg-amber-300"
        >
          {t.join.button}
          <ArrowRight size={19} />
        </a>
      </motion.div>
    </section>
  );
}
