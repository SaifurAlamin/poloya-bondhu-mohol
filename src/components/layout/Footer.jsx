
import { Heart } from "lucide-react";

export default function Footer({ t }) {
  return (
    <footer id="contact" className="bg-green-950 px-5 pb-8 pt-16 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
        <div>
          <h3 className="text-2xl font-extrabold">
            <span className="text-emerald-400">Poloya</span> Bondhu Mohol
          </h3>

          <p className="mt-5 max-w-sm leading-7 text-white/60">
            {t.footer.description}
          </p>
        </div>

        <div>
          <h4 className="mb-5 font-bold">{t.footer.quickLinks}</h4>

          <div className="flex flex-col gap-3 text-sm text-white/60">
            {Object.entries(t.nav).map(([key, value]) => (
              <a
                key={key}
                href={`#${key}`}
                className="transition hover:text-emerald-400"
              >
                {value}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-5 font-bold">{t.footer.follow}</h4>
          <p className="leading-7 text-white/60">
            {t.footer.description}
          </p>
        </div>
      </div>

      <div className="mx-auto mt-14 flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-sm text-white/40 md:flex-row">
        <p>
          © {new Date().getFullYear()} {t.footer.copyright}
        </p>

        <p className="flex items-center gap-1">
          Made with <Heart size={14} className="fill-rose-500 text-rose-500" /> for community.
        </p>
      </div>
    </footer>
  );
}
