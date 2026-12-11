
import { motion } from "framer-motion";
import { Radio, Flame } from "lucide-react";

export default function BreakingNewsTicker({ t }) {
  const news = t.breakingNews;

  return (
    <section className="overflow-hidden bg-green-950">
      <div className="flex h-14 items-center">
        <div className="relative z-10 flex h-full shrink-0 items-center gap-2 bg-red-700 px-4 text-white shadow-lg md:px-7">
          <motion.span
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            <Radio size={19} />
          </motion.span>

          <span className="whitespace-nowrap text-sm font-extrabold tracking-wide">
            {news.label}
          </span>
        </div>

        <div className="relative flex-1 overflow-hidden">
          <div className="news-marquee flex w-max items-center">
            {[0, 1, 2, 3].map((item) => (
              <div
                key={item}
                className="flex shrink-0 items-center gap-5 px-6"
              >
                <Flame
                  className="shrink-0 text-lime-400"
                  size={18}
                />

                <p className="whitespace-nowrap text-sm font-semibold text-white md:text-base">
                  {news.news}
                </p>

                <span className="text-lime-400">◆</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
