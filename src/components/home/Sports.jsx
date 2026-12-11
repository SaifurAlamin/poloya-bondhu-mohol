
import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import SectionHeading from "../common/SectionHeading";

export default function Sports({ t }) {
  return (
    <section id="sports" className="bg-green-950 px-5 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          tag={t.sports.tag}
          title={t.sports.title}
          description={t.sports.description}
          light
        />

        <div className="grid gap-8 md:grid-cols-2">
          {t.sports.items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              whileHover={{ y: -8 }}
              className="group overflow-hidden rounded-3xl bg-white/5"
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />

                <div className="absolute bottom-5 left-5 flex items-center gap-2 text-amber-300">
                  <Trophy size={20} />
                  <span className="font-semibold">{item.title}</span>
                </div>
              </div>

              <div className="p-7 text-white">
                <h3 className="text-2xl font-bold">{item.title}</h3>
                <p className="mt-3 leading-7 text-white/65">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
