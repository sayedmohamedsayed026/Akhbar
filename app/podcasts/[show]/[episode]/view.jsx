"use client";
import { useState } from "react";
import Link from "next/link";
import { useUI } from "../../../../components/Shell";
import Player from "../../../../components/Player";
import { bySlug, byType, hrefFor } from "../../../../data/works";
import { num, timecode, durationLabel } from "../../../../data/ui";

export default function View({ slug }) {
  const { t, lang } = useUI();
  const a = bySlug(slug);
  const [seek, setSeek] = useState(null);
  const [now, setNow] = useState(0);
  if (!a) return <div className="wrap" style={{ padding: 60 }}>404</div>;
  const earlier = byType("podcast").filter((e) => e.show === a.show && e.episode < a.episode).sort((x, y) => y.episode - x.episode);
  const active = [...(a.topics || [])].reverse().find((x) => now >= x.at);
  return (
    <div className="wrap">
      <div className="phead">
        <div>
          <span className="tag">{a.show} · {t.season} {num(a.season, lang)} · {num(a.episode, lang)}</span>
          <h1>{a.title}</h1>
        </div>
        <span className="c">{durationLabel(a.duration, lang)}</span>
      </div>
      <div className="ep">
        <div>
          <Player poster={a.poster} src="/video/clip-16x9.mp4" lang={lang} t={t} seek={seek} onTime={setNow} meta={a.show} />
          <div className="syn">
            <h3 className="tag" style={{ marginTop: 16, display: "block" }}>{t.synopsis}</h3>
            <p>{a.desc[lang]}</p>
          </div>
        </div>
        <aside>
          <h3 className="tag" style={{ display: "block", marginBottom: 6 }}>{t.topics}</h3>
          <div style={{ borderTop: "1px solid var(--rule)" }}>
            {a.topics.map((tp) => (
              <button key={tp.at} className="topic" aria-current={active && active.at === tp.at ? "true" : undefined}
                onClick={() => setSeek({ at: tp.at, n: Date.now() })}>
                <span className="tc">{timecode(tp.at, lang)}</span>
                <span className="tl">{tp.label[lang]}</span>
              </button>
            ))}
          </div>
          <p className="time" style={{ marginTop: 8 }}>{t.seekHint}</p>
          {earlier.length > 0 && (
            <div className="eprev">
              <h3 className="tag" style={{ display: "block", marginBottom: 6 }}>{t.prevEpisodes}</h3>
              {earlier.map((e) => (
                <Link key={e.slug} href={hrefFor(e)}><span className="tag">{num(e.episode, lang)}</span>{e.title}</Link>
              ))}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
