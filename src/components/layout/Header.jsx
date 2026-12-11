
import { useState } from "react";
import { Menu, X } from "lucide-react";

const navItems = [
  { key: "home", href: "#home" },
  { key: "about", href: "#about" },
  { key: "activities", href: "#activities" },
  { key: "sports", href: "#sports" },
  { key: "gallery", href: "#gallery" },
  { key: "contact", href: "#contact" },
];

export default function Header({ t, lang, setLang }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-green-100 bg-white/90 text-gray-800 shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <a href="#home" className="text-xl font-extrabold tracking-tight">
          <span className="text-green-700">Poloya</span>{" "}
          <span className="text-gray-800">Bondhu Mohol</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a
              key={item.key}
              href={item.href}
              className="text-sm font-semibold text-gray-600 transition hover:text-green-700"
            >
              {t.nav[item.key]}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <button
            onClick={() => setLang(lang === "en" ? "bn" : "en")}
            className="rounded-full border border-green-200 px-4 py-2 text-sm font-bold text-green-800 transition hover:bg-green-50"
          >
            {lang === "en" ? "বাংলা" : "English"}
          </button>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-green-800 md:hidden"
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {menuOpen && (
        <nav className="border-t border-green-100 bg-white px-5 py-5 md:hidden">
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-semibold text-gray-700 hover:text-green-700"
              >
                {t.nav[item.key]}
              </a>
            ))}

            <button
              onClick={() => {
                setLang(lang === "en" ? "bn" : "en");
                setMenuOpen(false);
              }}
              className="w-fit rounded-full border border-green-200 px-4 py-2 text-sm font-bold text-green-800"
            >
              {lang === "en" ? "বাংলা" : "English"}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}