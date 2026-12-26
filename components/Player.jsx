"use client";
import { useEffect, useRef, useState } from "react";
import { Play, Pause } from "./Icons";
import { timecode } from "../data/ui";

export default function Player({ poster, src, portrait, lang, t, seek, onTime, meta }) {
  const ref = useRef(null);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [dur, setDur] = useState(0);

  useEffect(() => {
    if (seek && ref.current) {
      ref.current.currentTime = seek.at;
      ref.current.play().catch(() => {});
      setStarted(true);
    }
  }, [seek]);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    setStarted(true);
    v.paused ? v.play().catch(() => {}) : v.pause();
  };

  const seekAt = (e) => {
    const v = ref.current;
    if (!v || !v.duration) return;
    const r = e.currentTarget.getBoundingClientRect();
    const rtl = getComputedStyle(e.currentTarget).direction === "rtl";
    const ratio = Math.min(1, Math.max(0, (rtl ? r.right - e.clientX : e.clientX - r.left) / r.width));
    v.currentTime = ratio * v.duration;
    setTime(v.currentTime);
    onTime && onTime(v.currentTime);
  };

  const pct = dur ? (time / dur) * 100 : 0;

  return (
    <div className={"player" + (portrait ? " portrait" : "")}>
      <div className="stage">
        <video ref={ref} preload="metadata" playsInline src={src}
          onPlay={() => { setPlaying(true); setStarted(true); }}
          onPause={() => setPlaying(false)}
          onLoadedMetadata={(e) => setDur(e.currentTarget.duration || 0)}
          onTimeUpdate={(e) => { setTime(e.currentTarget.currentTime); onTime && onTime(e.currentTarget.currentTime); }} />
        {!started && (
          <button className="poster" onClick={toggle} aria-label={t.play}>
            <img src={poster} alt="" />
            <span className="poster-btn"><Play s={18} /></span>
          </button>
        )}
      </div>
      <div className="pui">
        <button className="pbtn" onClick={toggle} aria-label={playing ? t.pause : t.play}>{playing ? <Pause s={16} /> : <Play s={16} />}</button>
        <span className="ptime">{timecode(time, lang)} <span className="sep">/</span> {timecode(dur, lang)}</span>
        <div className="bar" onClick={seekAt}>
          <div className="bart"><div className="barf" style={{ width: pct + "%" }} /></div>
        </div>
        {meta && <span className="pmeta">{meta}</span>}
      </div>
    </div>
  );
}
