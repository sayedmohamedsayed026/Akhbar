"use client";
import { useState, useMemo } from "react";
import Link from "next/link";
import { useUI } from "../../components/Shell";
import { published, hrefFor } from "../../data/works";
import { num, durationLabel } from "../../data/ui";

const norm = (s) => (s || "").toLowerCase().replace(/[\u064B-\u0652\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/[ىي]/g, "ي").replace(/ة/g, "ه");

function match(i, q, lang) {
  const n = norm(q).trim();
  if (!n) return null;
  const t = { ar: i.title, en: i.title };
  if (norm(i.title).includes(n) || (i.gloss && norm(i.gloss).includes(n))) return "title";
  if ((i.credits || []).some((c) => norm(c.name).includes(n))) return "crew";
  if (i.show && norm(i.show).includes(n)) return "show";
  if (norm(i.desc.ar).includes(n) || norm(i.desc.en).includes(n)) return "description";
  return null;
}

export default function View() {
  const { t, lang } = useUI();
  const [q, setQ] = useState("");
  const [type, setType] = useState("all");
  const res = useMemo(
    () => published().map((i) => ({ i, w: match(i, q, lang) })).filter((r) => r.w && (type === "all" || r.i.type === type)),
    [q, type, lang]
  );
  return (
    <div className="wrap">
      <div className="phead"><h1>{t.search}</h1><span className="c">{num(res.length, lang)} {t.results}</span></div>
      <div className="sbox">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.searchPlaceholder} aria-label={t.search} autoFocus />
        <p className="time" style={{ margin: "8px 0 0" }}>{t.searchHint}</p>
      </div>
      <div className="filters">
        <span>{t.typeAll}</span>
        {[["all", t.all], ["documentary", t.documentary], ["podcast", t.podcast], ["sketch", t.sketch]].map(([k, l]) => (
          <button key={k} aria-pressed={type === k} onClick={() => setType(k)}>{l}</button>
        ))}
      </div>
      {res.length === 0 ? (
        <p className="muted" style={{ padding: "22px 0" }}>{q ? t.noResults : t.searchHint}</p>
      ) : (
        res.map(({ i, w }) => (
          <Link key={i.slug} href={hrefFor(i)} className="srow">
            <span className="tag">{t[i.type]}</span>
            <span>
              <h3>{i.title}</h3>
              <p>{t.matchedIn[w]} · {durationLabel(i.duration, lang)} · {num(i.year, lang)}</p>
            </span>
          </Link>
        ))
      )}
    </div>
  );
}
