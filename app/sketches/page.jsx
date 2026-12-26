"use client";
import { useState } from "react";
import { useUI } from "../../components/Shell";
import Card from "../../components/Card";
import { byType } from "../../data/works";
import { num } from "../../data/ui";

export default function Sketches() {
  const { t, lang } = useUI();
  const items = byType("sketch");
  const series = [...new Set(items.map((i) => i.series))];
  const [pick, setPick] = useState("all");
  const list = pick === "all" ? items : items.filter((i) => i.series === pick);
  return (
    <div className="wrap">
      <div className="phead">
        <h1>{t.sketches}</h1>
        <span className="c">{num(items.filter((i) => i.orientation === "portrait").length, lang)} × 9:16 · {num(items.filter((i) => i.orientation === "landscape").length, lang)} × 16:9</span>
      </div>
      <div className="filters">
        <span>{t.filterSeries}</span>
        <button aria-pressed={pick === "all"} onClick={() => setPick("all")}>{t.allSeries}</button>
        {series.map((s) => <button key={s} aria-pressed={pick === s} onClick={() => setPick(s)}>{s}</button>)}
      </div>
      <div className="wall">
        {list.map((i) => <div key={i.slug} className={"card " + i.orientation}><Card item={i} showYear /></div>)}
      </div>
    </div>
  );
}
