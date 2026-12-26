"use client";
import { useUI } from "../../../components/Shell";
import Player from "../../../components/Player";
import { bySlug } from "../../../data/works";
import { num, durationLabel } from "../../../data/ui";

export default function View({ slug }) {
  const { t, lang } = useUI();
  const a = bySlug(slug);
  if (!a) return <div className="wrap" style={{ padding: 60 }}>404</div>;
  return (
    <div>
      <div className="dst">
        <div className="dst-h" style={{ height: "min(42vh,380px)", overflow: "hidden" }}>
          <img src={a.poster} alt="" width="1400" height="788" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
      </div>
      <div className="wrap">
        <div className="dhead">
          <div>
            <span className="tag">{t.documentary}</span>
            <h1>{a.title}</h1>
            {a.gloss && lang !== a.lang && <p className="muted" style={{ margin: "4px 0 0", fontSize: 14 }}>{a.gloss}</p>}
          </div>
          <div className="sub"><span>{num(a.year, lang)}</span><span>{durationLabel(a.duration, lang)}</span></div>
        </div>
        <div className="dbody">
          <div>
            <Player poster={a.poster} src="/video/clip-16x9.mp4" lang={lang} t={t} meta={num(a.year, lang)} />
            <div className="syn">
              <h3 className="tag" style={{ marginTop: 18, display: "block" }}>{t.synopsis}</h3>
              <p>{a.desc[lang]}</p>
            </div>
          </div>
          <aside>
            <h3 className="tag" style={{ display: "block", marginBottom: 6 }}>{t.credits}</h3>
            <div className="credits">
              {a.credits.map((c) => (
                <div className="credit" key={c.role + c.name}><span className="role">{t[c.role]}</span><span className="name">{c.name}</span></div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
