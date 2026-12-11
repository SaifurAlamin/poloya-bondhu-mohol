
import { motion } from "framer-motion";
import { Play, Video, ArrowRight } from "lucide-react";

export default function RecentVideo({ t }) {
  const video = t.recentVideo;

  return (
    <section id="recent-video" className="bg-white px-5 py-20">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 flex flex-wrap items-end justify-between gap-5"
        >
          <div>
            <span className="mb-3 inline-flex items-center gap-2 font-bold uppercase tracking-widest text-green-700">
              <Video size={18} />
              {video.tag}
            </span>

            <h2 className="text-3xl font-black text-gray-900 md:text-5xl">
              {video.title}
            </h2>

            <p className="mt-4 max-w-2xl leading-7 text-gray-600">
              {video.description}
            </p>
          </div>

          <a
            href="#gallery"
            className="inline-flex items-center gap-2 rounded-full border border-green-200 px-5 py-3 font-bold text-green-800 transition hover:bg-green-50"
          >
            {video.galleryButton}
            <ArrowRight size={17} />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="overflow-hidden rounded-[2rem] bg-green-950 shadow-2xl shadow-green-900/15"
        >
          <div className="grid md:grid-cols-[1.4fr_1fr]">
            {/* Video */}
            <div className="relative aspect-video bg-black">
              <video
                className="h-full w-full object-cover"
                controls
                playsInline
                preload="metadata"
                poster="https://images.unsplash.com/photo-1521412644187-c49fa049e84d?q=80&w=1200"
              >
                <source
                  src="/videos/recent-match.mp4"
                  type="video/mp4"
                />
                {video.videoFallback}
              </video>
            </div>

            {/* Details */}
            <div className="flex flex-col justify-center p-7 text-white md:p-10">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-lime-300 to-emerald-400 text-green-950">
                <Play size={25} fill="currentColor" />
              </div>

              <span className="text-sm font-bold uppercase tracking-widest text-lime-300">
                {video.matchTag}
              </span>

              <h3 className="mt-3 text-2xl font-extrabold md:text-3xl">
                {video.matchTitle}
              </h3>

              <p className="mt-4 leading-7 text-white/70">
                {video.matchDescription}
              </p>

              <a
                href="#gallery"
                className="mt-7 inline-flex w-fit items-center gap-2 font-bold text-lime-300 transition hover:gap-4"
              >
                {video.moreButton}
                <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
