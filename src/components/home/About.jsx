
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import SectionHeading from "../common/SectionHeading";

export default function About({ t }) {
  return (
    <section id="about" className="bg-white px-5 py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <img
            src="/images/hero/development.jpg"
            alt="Community members"
            className="h-[420px] w-full rounded-3xl object-cover shadow-xl"
          />
        </motion.div>

        <div>
          <SectionHeading
            tag={t.about.tag}
            title={t.about.title}
            description={t.about.description}
          />

          <div className="mt-8 space-y-4">
            {t.about.points.map((point, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
                className="flex items-center gap-3"
              >
                <CheckCircle2
                  size={21}
                  className="shrink-0 text-emerald-600"
                />
                <p className="font-medium text-slate-700">{point}</p>
              </motion.div>
            ))}
          </div>

          <a
            href="#activities"
            className="mt-8 inline-flex rounded-full bg-emerald-600 px-7 py-3.5 font-bold text-white transition hover:bg-emerald-700"
          >
            {t.about.button}
          </a>
        </div>
      </div>
    </section>
  );
}
