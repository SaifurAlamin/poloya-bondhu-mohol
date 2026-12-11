
import { motion } from "framer-motion";
import { Heart, Users, Handshake } from "lucide-react";
import SectionHeading from "../common/SectionHeading";

const iconMap = {
  heart: Heart,
  users: Users,
  handshake: Handshake,
};

export default function Activities({ t }) {
  return (
  <section id="activities" className="bg-green-50 px-5 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          tag={t.activities.tag}
          title={t.activities.title}
          description={t.activities.description}
        />

        <div className="grid gap-6 md:grid-cols-3">
          {t.activities.items.map((item, index) => {
            const Icon = iconMap[item.icon] || Heart;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
                whileHover={{ y: -8 }}
                className="rounded-3xl border border-slate-100 bg-white p-8 shadow-sm transition hover:shadow-xl"
              >
                <div className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl ${item.color}`}>
                  <Icon size={27} />
                </div>

                <h3 className="text-xl font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
