"use client";
import { useState } from "react";
import { useUI } from "../components/Shell";
import Rail from "../components/Rail";
import { published, byType } from "../data/works";
import { num } from "../data/ui";
import { Play } from "../components/Icons";

export default function Home() {
  const { t, lang } = useUI();
  const [promo, setPromo] = useState(false);
  const all = published();
  const latest = [...all].sort((a, b) => b.year - a.year).slice(0, 8);
  return (
    <>
      <section className="hero">
        {promo ? (
          <video src="/video/clip-16x9.mp4" poster="/media/hero.jpg" controls autoPlay playsInline style={{ width: "100%", height: "min(62vh,560px)", objectFit: "cover" }} />
        ) : (
          <>
            <img src="/media/hero.jpg" alt="" width="2200" height="1238" />
            <div className="hero-copy">
              <span className="tag">{lang === "ar" ? "أكاديمية الإعلام" : "Media Academy"}</span>
              <h1>{t.promoTitle}</h1>
              <p>{t.promoIntro}</p>
              <button className="watch" onClick={() => setPromo(true)}><Play />{t.watchPromo}</button>
            </div>
          </>
        )}
      </section>
      <Rail title={t.latest} items={latest} showYear />
      <Rail title={t.documentaries} items={byType("documentary")} showYear />
      <Rail title={t.podcasts} items={byType("podcast")} showYear />
      <Rail title={t.sketches} items={byType("sketch")} showYear />
    </>
  );
}
