"use client";
import { useRef, useState, useEffect, useCallback } from "react";
import { useUI } from "./Shell";
import Card from "./Card";
import { Arrow } from "./Icons";

export default function Rail({ title, items, showYear }) {
  const { lang } = useUI();
  const tr = useRef(null);
  const [s, setS] = useState({ start: true, end: false });
  const measure = useCallback(() => {
    const el = tr.current; if (!el) return;
    const p = Math.abs(el.scrollLeft);
    setS({ start: p < 8, end: p + el.clientWidth >= el.scrollWidth - 8 });
  }, []);
  useEffect(() => { measure(); window.addEventListener("resize", measure); return () => window.removeEventListener("resize", measure); }, [measure]);
  const move = (f) => {
    const el = tr.current; if (!el) return;
    const rtl = getComputedStyle(el).direction === "rtl";
    el.scrollBy({ left: el.clientWidth * 0.82 * (f ? 1 : -1) * (rtl ? -1 : 1), behavior: "smooth" });
  };
  return (
    <section className="rail"><div className="wrap">
      <div className="rail-head">
        <h2>{title}</h2>
        <div className="arrows">
          <button onClick={() => move(false)} disabled={s.start} aria-label="prev"><span style={{ transform: "scaleX(-1)", display: "inline-flex" }}><Arrow /></span></button>
          <button onClick={() => move(true)} disabled={s.end} aria-label="next"><Arrow /></button>
        </div>
      </div>
      <div className="track" ref={tr} onScroll={measure} dir={lang === "ar" ? "rtl" : "ltr"}>
        {items.map((i) => <Card key={i.slug} item={i} showYear={showYear} />)}
      </div>
    </div></section>
  );
}
