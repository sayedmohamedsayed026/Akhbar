"use client";
import { useUI } from "../../../components/Shell";
import Player from "../../../components/Player";
import { bySlug } from "../../../data/works";
import { num, durationLabel } from "../../../data/ui";

export default function View({ slug }) {
  const { t, lang } = useUI();
  const a = bySlug(slug);
  if (!a) return <div className="wrap" style={{ padding: 60 }}>404</div>;
  const portrait = a.orientation === "portrait";
  return (
    <div className="wrap">
      <div className="phead">
        <div>
          <span className="tag">{a.series} · {t.sketch}</span>
          <h1>{a.title}</h1>
        </div>
        <span className="c">{portrait ? "9:16" : "16:9"} · {durationLabel(a.duration, lang)}</span>
      </div>
      <div className="ep" style={{ gridTemplateColumns: portrait ? "0.8fr 1.2fr" : "1.55fr .95fr" }}>
        <div>
          <Player poster={a.poster} src={portrait ? "/video/clip-9x16.mp4" : "/video/clip-16x9.mp4"} portrait={portrait} lang={lang} t={t} meta={portrait ? "9:16" : "16:9"} />
        </div>
        <aside>
          <h3 className="tag" style={{ display: "block", marginBottom: 6 }}>{t.synopsis}</h3>
          <p className="syn" style={{ fontSize: 16.5 }}>{a.desc[lang]}</p>
          <div className="credits" style={{ marginTop: 16 }}>
            {a.credits.map((c) => (
              <div className="credit" key={c.role + c.name}><span className="role">{t[c.role]}</span><span className="name">{c.name}</span></div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
