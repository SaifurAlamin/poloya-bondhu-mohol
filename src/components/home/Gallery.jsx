
import { motion } from "framer-motion";
import SectionHeading from "../common/SectionHeading";

const galleryImages = [
  "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=900",
  "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=900",
  "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=900",
  "https://images.unsplash.com/photo-1529390079861-591de354faf5?w=900",
  "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=900",
  "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=900",
];

export default function Gallery({ t }) {
  return (
   <section id="gallery" className="bg-white px-5 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          tag={t.gallery.tag}
          title={t.gallery.title}
          description={t.gallery.description}
        />

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`group overflow-hidden rounded-2xl ${
                index === 0 ? "row-span-2" : ""
              }`}
            >
              <img
                src={image}
                alt={`Community memory ${index + 1}`}
                loading="lazy"
                className="h-full min-h-48 w-full object-cover transition duration-700 group-hover:scale-110"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
