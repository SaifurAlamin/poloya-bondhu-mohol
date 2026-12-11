import { useState } from "react";
import { content } from "./data/content";

import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";

import Hero from "./components/home/Hero";
import BreakingNewsTicker from "./components/home/BreakingNewsTicker";
import MatchAnnouncement from "./components/home/MatchAnnouncement";
import About from "./components/home/About";
import Activities from "./components/home/Activities";
import Sports from "./components/home/Sports";
import RecentVideo from "./components/home/RecentVideo";
import Gallery from "./components/home/Gallery";
import Join from "./components/home/Join";

export default function App() {
  const [lang, setLang] = useState("bn");

  const t = content[lang] || content.bn;

  return (
<div
  className={`min-h-screen ${
    lang === "bn" ? "font-bangla" : "font-english"
  }`}
>
      <Header lang={lang} setLang={setLang} t={t} />

      <main>
        <Hero t={t} />
        <BreakingNewsTicker t={t} />
        <MatchAnnouncement t={t} />
        <About t={t} />
        <Activities t={t} />
        <Sports t={t} />
        <RecentVideo t={t} />
        <Gallery t={t} />
        <Join t={t} />
      </main>

      <Footer t={t} />
    </div>
  );
}