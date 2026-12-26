"use client";
import Link from "next/link";
import { useUI } from "./Shell";
import { hrefFor } from "../data/works";
import { durationLabel, num } from "../data/ui";

export default function Card({ item, showYear }) {
  const { lang, t } = useUI();
  const gloss = item.gloss && lang !== (item.lang || "ar") ? item.gloss : null;
  return (
    <Link href={hrefFor(item)} className="card">
      <div className="thumb">
        <img src={item.poster} alt="" width="1200" height="675" />
        <span className="dur">{durationLabel(item.duration, lang)}</span>
      </div>
      <h3>{item.title}</h3>
      <p className="gloss">{gloss || "\u00A0"}</p>
      <div className="meta"><span>{t[item.type]}</span><span>{showYear ? num(item.year, lang) : ""}</span></div>
    </Link>
  );
}
