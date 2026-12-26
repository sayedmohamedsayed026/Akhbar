"use client";
import { useState } from "react";
import { useUI } from "../../components/Shell";
import Card from "../../components/Card";
import { byType } from "../../data/works";
import { num } from "../../data/ui";

export default function Docs() {
  const { t, lang } = useUI();
  const items = byType("documentary");
  const [sort, setSort] = useState("newest");
  const [year, setYear] = useState("all");
  const years = [...new Set(items.map((i) => i.year))].sort((a, b) => b - a);
  const list = (year === "all" ? items : items.filter((i) => String(i.year) === year)).sort((a, b) => (sort === "newest" ? b.year - a.year : a.year - b.year));
  return (
    <div className="wrap">
      <div className="phead">
        <h1>{t.documentaries}</h1>
        <span className="c">{num(items.length, lang)} {t.published}</span>
      </div>
      <div className="filters">
        <span>{t.sort}</span>
        <button aria-pressed={sort === "newest"} onClick={() => setSort("newest")}>{t.newest}</button>
        <button aria-pressed={sort === "oldest"} onClick={() => setSort("oldest")}>{t.oldest}</button>
        <span style={{ marginInlineStart: 12 }}>{t.filterYear}</span>
        <button aria-pressed={year === "all"} onClick={() => setYear("all")}>{t.allYears}</button>
        {years.map((y) => <button key={y} aria-pressed={year === String(y)} onClick={() => setYear(String(y))}>{num(y, lang)}</button>)}
      </div>
      <div className="grid3">{list.map((i) => <Card key={i.slug} item={i} showYear />)}</div>
    </div>
  );
}
