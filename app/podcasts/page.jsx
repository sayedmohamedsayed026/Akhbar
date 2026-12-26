"use client";
import Link from "next/link";
import { useUI } from "../../components/Shell";
import { byType, hrefFor } from "../../data/works";
import { num, durationLabel } from "../../data/ui";

export default function Pods() {
  const { t, lang } = useUI();
  const items = byType("podcast");
  const shows = [...new Set(items.map((i) => i.show))];
  return (
    <div className="wrap">
      <div className="phead"><h1>{t.podcasts}</h1><span className="c">{num(items.length, lang)} {t.episodes}</span></div>
      {shows.map((show) => {
        const eps = items.filter((i) => i.show === show).sort((a, b) => a.episode - b.episode);
        return (
          <section key={show} style={{ paddingBlock: 18, borderBottom: "1px solid var(--rule)" }}>
            <div style={{ display: "flex", gap: 14, alignItems: "baseline", marginBottom: 10 }}>
              <h2 style={{ fontSize: 20, margin: 0 }}>{show}</h2>
              <span className="time">{t.season} {num(eps[0].season, lang)} · {num(eps.length, lang)} {t.episodes}</span>
            </div>
            {eps.map((e) => (
              <Link key={e.slug} href={hrefFor(e)} className="srow" style={{ gridTemplateColumns: "54px 1fr auto" }}>
                <span className="tag">{num(String(e.episode).padStart(2, "0"), lang)}</span>
                <span>
                  <h3>{e.title}</h3>
                  {e.gloss && lang !== e.lang && <p className="muted" style={{ margin: "2px 0 0", fontSize: 12.5 }}>{e.gloss}</p>}
                  <p>{e.desc[lang]}</p>
                </span>
                <span className="time">{durationLabel(e.duration, lang)}</span>
              </Link>
            ))}
          </section>
        );
      })}
    </div>
  );
}
