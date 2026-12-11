
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Users,
  PlayCircle,
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

export default function Hero({ t }) {
  const heroImages = t.hero.images;
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    if (!heroImages.length) return;

    const interval = setInterval(() => {
      setActiveImage((prev) => (prev + 1) % heroImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [heroImages.length]);

  const nextImage = () => {
    setActiveImage((prev) => (prev + 1) % heroImages.length);
  };

  const prevImage = () => {
    setActiveImage(
      (prev) => (prev - 1 + heroImages.length) % heroImages.length
    );
  };

  const currentImage = heroImages[activeImage];

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[90vh] items-center overflow-hidden bg-gradient-to-br from-green-950 via-emerald-950 to-green-800 px-5 pb-20 pt-32 text-white"
    >
      <div className="absolute inset-0 -z-20 bg-gradient-to-r from-green-950 via-green-950/90 to-emerald-950/50" />

      <motion.div
        animate={{
          x: [0, 40, 0],
          y: [0, -30, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -right-32 top-10 -z-10 h-96 w-96 rounded-full bg-emerald-400/20 blur-[100px]"
      />

      <motion.div
        animate={{
          x: [0, -30, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-40 -left-20 -z-10 h-96 w-96 rounded-full bg-lime-400/10 blur-[100px]"
      />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 md:grid-cols-2">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 45 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-300/10 px-4 py-2 text-sm font-semibold text-emerald-200 backdrop-blur-md"
          >
            <Sparkles size={16} />
            {t.hero.tag}
          </motion.div>

          <h1 className="max-w-2xl text-4xl font-black leading-tight tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            <span className="bg-gradient-to-r from-white via-green-100 to-emerald-300 bg-clip-text text-transparent">
              {t.brandName}
            </span>
          </h1>

          <h2 className="mt-5 max-w-xl text-xl font-bold leading-snug text-green-100 md:text-2xl">
            {t.hero.title}
          </h2>

          <p className="mt-6 max-w-xl text-base leading-8 text-white/75 md:text-lg">
            {t.hero.description}
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <motion.a
              href="#contact"
              whileHover={{ y: -4, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-lime-400 to-emerald-500 px-7 py-4 font-bold text-green-950 shadow-lg shadow-green-950/30 transition hover:shadow-emerald-400/20"
            >
              {t.hero.primary}
              <ArrowRight size={19} />
            </motion.a>

            <motion.a
              href="#recent-video"
              whileHover={{ y: -4, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-4 font-bold text-white backdrop-blur-md transition hover:border-emerald-300 hover:bg-white/20"
            >
              <PlayCircle size={19} />
              {t.hero.secondary}
            </motion.a>
          </div>

          <div className="mt-12 flex items-center gap-3 text-sm text-green-100/80">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
              <Users size={20} />
            </div>

            <span>{t.hero.values}</span>
          </div>
        </motion.div>

        {/* Right Image Carousel */}
        <motion.div
          initial={{ opacity: 0, x: 50, scale: 0.94 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative mx-auto w-full max-w-md"
        >
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative"
          >
            <div className="absolute -inset-3 rounded-[2.5rem] bg-gradient-to-br from-lime-400/50 via-emerald-400/20 to-transparent blur-xl" />

            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/20 shadow-2xl">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentImage.id}
                  src={currentImage.image}
                  alt={currentImage.alt}
                  initial={{ opacity: 0, scale: 1.08, x: 20 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.96, x: -20 }}
                  transition={{
                    duration: 0.7,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </AnimatePresence>

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-green-950/85 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 z-10 p-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`caption-${currentImage.id}`}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4 }}
                  >
                    <p className="text-xl font-bold text-white md:text-2xl">
                      {currentImage.title}
                    </p>

                    <p className="mt-1 text-sm leading-6 text-green-100">
                      {currentImage.subtitle}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {heroImages.map((image, index) => (
                      <button
                        key={image.id}
                        onClick={() => setActiveImage(index)}
                        aria-label={`Show image ${index + 1}`}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          activeImage === index
                            ? "w-9 bg-lime-400"
                            : "w-2 bg-white/60 hover:bg-white"
                        }`}
                      />
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={prevImage}
                      aria-label="Previous image"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md transition hover:bg-white hover:text-green-950"
                    >
                      <ChevronLeft size={19} />
                    </button>

                    <button
                      onClick={nextImage}
                      aria-label="Next image"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md transition hover:bg-white hover:text-green-950"
                    >
                      <ChevronRight size={19} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
