
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  CalendarDays,
  Trophy,
  Flame,
  Clock,
  PartyPopper,
} from "lucide-react";

const MATCH_DATE = new Date("2026-12-15T00:00:00+06:00");

function getTimeLeft() {
  const difference = MATCH_DATE.getTime() - Date.now();

  if (difference <= 0) {
    return null;
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

const countdownItems = [
  { key: "days", label: "দিন" },
  { key: "hours", label: "ঘণ্টা" },
  { key: "minutes", label: "মিনিট" },
  { key: "seconds", label: "সেকেন্ড" },
];

export default function MatchAnnouncement() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-green-50 px-5 py-14">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-green-950 via-emerald-900 to-green-700 p-6 shadow-2xl shadow-green-900/15 md:p-10"
        >
          {/* Background Effects */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-lime-300/10 blur-3xl" />

          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-emerald-300/10 blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_auto]">

            {/* Announcement Details */}
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-red-300/30 bg-red-500/15 px-4 py-2 text-sm font-bold text-red-100">
                <motion.span
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1.2, repeat: Infinity }}
                  className="h-2.5 w-2.5 rounded-full bg-red-400"
                />
                BREAKING NEWS
              </div>

              <p className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-lime-300">
                <Flame size={17} />
                আসন্ন ফাইনাল
              </p>

              <h2 className="max-w-3xl text-3xl font-black leading-tight text-white md:text-5xl">
                ফাইনালে নামছে{" "}
                <span className="bg-gradient-to-r from-lime-300 to-emerald-200 bg-clip-text text-transparent">
                  পোলইয়া বন্ধু মহল!
                </span>
              </h2>

              <p className="mt-4 text-lg font-bold text-green-100 md:text-xl">
                হেসাখাল প্রিমিয়ার লিগ ২০২৬
              </p>

              <p className="mt-3 max-w-2xl leading-8 text-white/75">
                শিরোপার লড়াইয়ে মাঠে নামছে আমাদের প্রিয় দল।
                সবাই আমাদের দলের জন্য দোয়া ও শুভকামনা রাখবেন।
              </p>

              <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-green-100">
                <CalendarDays size={18} className="text-lime-300" />
                ১৫ ডিসেম্বর ২০২৬, মঙ্গলবার
              </div>
            </div>

            {/* Countdown Card */}
            <motion.div
              whileHover={{ y: -5 }}
              className="w-full rounded-3xl border border-white/20 bg-white/10 p-5 backdrop-blur-xl lg:w-[310px]"
            >
              <div className="mb-5 flex items-center justify-center gap-2 text-lime-300">
                <Clock size={19} />
                <span className="text-sm font-extrabold tracking-wider">
                  {timeLeft ? "MATCH COUNTDOWN" : "MATCH STATUS"}
                </span>
              </div>

              {timeLeft ? (
                <div className="grid grid-cols-2 gap-3">
                  {countdownItems.map((item) => (
                    <div
                      key={item.key}
                      className="rounded-2xl border border-white/10 bg-green-950/50 p-4 text-center"
                    >
                      <motion.p
                        key={timeLeft[item.key]}
                        initial={{ opacity: 0.5, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-3xl font-black tabular-nums text-white md:text-4xl"
                      >
                        {String(timeLeft[item.key]).padStart(2, "0")}
                      </motion.p>

                      <p className="mt-1 text-xs font-semibold text-green-200">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-6 text-center">
                  <PartyPopper
                    size={38}
                    className="mx-auto mb-3 text-lime-300"
                  />
                  <p className="text-xl font-extrabold text-white">
                    ফাইনালের দিন এসে গেছে!
                  </p>
                  <p className="mt-2 text-sm text-green-100">
                    পোলইয়া বন্ধু মহলের জন্য শুভকামনা।
                  </p>
                </div>
              )}

              <div className="mt-5 flex items-center justify-center gap-2 border-t border-white/15 pt-4 text-sm font-medium text-green-100">
                <Trophy size={17} className="text-lime-300" />
                Best Wishes for Our Team
              </div>
            </motion.div>
          </div>

          {/* Bottom Message */}
          <div className="relative mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-5">
            <p className="text-sm font-semibold text-green-100">
              আমরা প্রস্তুত, ইনশাআল্লাহ! 💚
            </p>

            <span className="text-sm font-bold text-lime-300">
              #PoloyaBondhuMohol
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
