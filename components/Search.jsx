"use client";
import { useState, useMemo } from "react";
import Link from "next/link";
import { useUI, H } from "./Shell";
import { items, sections } from "../data/news";
import { ago, clock, dg } from "../data/ui";

const norm = (s) => (s || "").toLowerCase().replace(/[\u064B-\u0652\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/[ىي]/g, "ي").replace(/ة/g, "ه");

export default function Search() {
  const { lang, t } = useUI();
  const [q, setQ] = useState("");
  const [sec, setSec] = useState("all");
  const [when, setWhen] = useState("all");

  const res = useMemo(() => {
    const needle = norm(q).trim();
    return items
      .filter((i) => (sec === "all" ? true : i.sec === sec))
      .filter((i) => (when === "day" ? i.min <= 1440 : when === "week" ? i.min <= 10080 : true))
      .map((i) => {
        const secName = sections.find((s) => s.id === i.sec);
        const bodyText = i.body ? [i.body.ar, i.body.en].join(" ") : "";
        const hay = [i.t[lang], i.t.ar, i.t.en, i.d ? i.d.ar : "", i.d ? i.d.en : "", bodyText, i.synopsis ? i.synopsis.ar : "", i.synopsis ? i.synopsis.en : "", secName[lang], secName.ar, secName.en].join(" ");
        return { i, hit: needle ? norm(hay).includes(needle) : true };
      })
      .filter((r) => r.hit)
      .sort((a, b) => a.i.min - b.i.min);
  }, [q, sec, when, lang]);

  return (
    <div className="wrap">
      <div className="sechead">
        <h1>{t.search}</h1>
        <span className="count">{dg(res.length, lang)} {lang === "ar" ? "نتيجة" : "results"}</span>
      </div>
      <div className="searchbar">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={lang === "ar" ? "ابحث في العناوين والمقدمات والأقسام" : "Search headlines, decks and sections"} aria-label={t.search} autoFocus />
      </div>
      <div className="fbar">
        <button aria-pressed={sec === "all"} onClick={() => setSec("all")}>{lang === "ar" ? "كل الأقسام" : "All sections"}</button>
        {sections.filter((s) => !s.media).map((s) => (
          <button key={s.id} aria-pressed={sec === s.id} onClick={() => setSec(s.id)}>{s[lang]}</button>
        ))}
      </div>
      <div className="fbar" style={{ marginBottom: 6 }}>
        <button aria-pressed={when === "all"} onClick={() => setWhen("all")}>{lang === "ar" ? "كل التواريخ" : "Any date"}</button>
        <button aria-pressed={when === "day"} onClick={() => setWhen("day")}>{lang === "ar" ? "آخر ٢٤ ساعة" : "Last 24h"}</button>
        <button aria-pressed={when === "week"} onClick={() => setWhen("week")}>{lang === "ar" ? "آخر ٧ أيام" : "Last 7 days"}</button>
      </div>
      {res.map(({ i }) => (
        <article className="srow" key={i.id}>
          <div>
            <Link href={H(lang, `/section/${i.sec}`)} className="tag">{sections.find((s) => s.id === i.sec)[lang]}</Link>
            <div className="time" style={{ marginTop: 3 }}>{clock(i.min, lang)}</div>
            <div className="time">{ago(i.min, lang)}</div>
          </div>
          <div>
            <h3><Link href={H(lang, `/article/${i.id}`)}>{i.t[lang]}</Link></h3>
            {i.d && <p>{i.d[lang]}</p>}
          </div>
        </article>
      ))}
      {res.length === 0 && <p className="muted" style={{ padding: "24px 0" }}>{lang === "ar" ? "لا نتائج. جرّب كلمة أقصر." : "No results. Try a shorter word."}</p>}
    </div>
  );
}
