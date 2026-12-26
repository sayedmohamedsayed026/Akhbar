"use client";
import { useUI } from "../../components/Shell";
import Player from "../../components/Player";
import { team } from "../../data/works";

export default function About() {
  const { t, lang } = useUI();
  return (
    <div>
      <div className="ahero"><img src="/media/about-hero.jpg" alt="" width="2200" height="1238" /></div>
      <div className="wrap">
        <p className="astate">{t.statement}</p>
        <div className="agrid">
          <div>
            <h3 className="tag" style={{ display: "block", marginBottom: 8 }}>{t.storyTitle}</h3>
            {t.story.map((p) => <p key={p.slice(0, 10)}>{p}</p>)}
          </div>
          <div>
            <h3 className="tag" style={{ display: "block", marginBottom: 8 }}>{t.visionTitle}</h3>
            <p>{t.vision}</p>
          </div>
        </div>
        <div style={{ paddingBlock: 18, borderBottom: "1px solid var(--rule)" }}>
          <h3 className="tag" style={{ display: "block", marginBottom: 8 }}>{t.watchPromo}</h3>
          <Player poster="/media/hero.jpg" src="/video/clip-16x9.mp4" lang={lang} t={t} />
        </div>
        <div style={{ paddingTop: 18 }}>
          <h3 className="tag" style={{ display: "block" }}>{t.team}</h3>
          <p className="time" style={{ margin: "2px 0 0" }}>{t.teamNote}</p>
        </div>
        <div className="team">
          {team.map((m) => (
            <div key={m.name.en}>
              <img src={m.photo} alt={m.name[lang]} width="700" height="900" />
              <h3>{m.name[lang]}</h3>
              <span className="r">{m.role[lang]}</span>
            </div>
          ))}
        </div>
        <div className="socials">
          {t.socials.map((s) => <a key={s} href="#" onClick={(e) => e.preventDefault()}><span>{s}</span><span>↗</span></a>)}
        </div>
        <p className="time" style={{ paddingBottom: 20 }}>{t.contact}: <a href="mailto:studio@molakhas.example" style={{ color: "var(--red)" }}>studio@molakhas.example</a></p>
      </div>
    </div>
  );
}
