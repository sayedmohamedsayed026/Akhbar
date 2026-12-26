"use client";
import { createContext, useContext, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ui, dg } from "../data/ui";
import { SearchIcon, Arrow, Sun, Moon } from "./Icons";

const Ctx = createContext(null);
export const useUI = () => useContext(Ctx);

export default function Shell({ children }) {
  const path = usePathname() || "/";
  const [lang, setLang] = useState("ar");
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    try {
      const p = new URLSearchParams(location.search);
      setLang(p.get("lang") || localStorage.getItem("ml-lang") || "ar");
      setTheme(p.get("theme") || localStorage.getItem("ml-theme") || "dark");
    } catch (e) {}
  }, []);
  useEffect(() => {
    const el = document.documentElement;
    el.lang = lang;
    el.dir = lang === "ar" ? "rtl" : "ltr";
    el.dataset.theme = theme;
    try { localStorage.setItem("ml-lang", lang); localStorage.setItem("ml-theme", theme); } catch (e) {}
  }, [lang, theme]);

  const t = ui[lang];
  const links = [["/", t.nav.home], ["/documentaries", t.nav.documentaries], ["/podcasts", t.nav.podcasts], ["/sketches", t.nav.sketches], ["/about", t.nav.about]];
  const cur = (h) => (h === "/" ? path === "/" : path.startsWith(h));

  return (
    <Ctx.Provider value={{ lang, t, theme, toggleLang: () => setLang(lang === "ar" ? "en" : "ar"), toggleTheme: () => setTheme(theme === "dark" ? "light" : "dark") }}>
      <div className="topbar"><div className="wrap in">
        <span>{lang === "ar" ? "أكاديمية الإعلام · القاهرة" : "Media Academy · Cairo"}</span>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <Link href="/search" className="iconbtn" aria-label={t.search}><SearchIcon /></Link>
          <button className="edbtn" onClick={() => setLang(lang === "ar" ? "en" : "ar")}>{lang === "ar" ? "English" : "العربية"}</button>
          <button className="iconbtn" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label="theme">{theme === "dark" ? <Sun /> : <Moon />}</button>
        </div>
      </div></div>

      <div className="wrap">
        <div className="mast">
          <div>
            <Link href="/" className="brand">{t.brand}<span>.</span></Link>
            <div className="tagline">{t.tagline}</div>
          </div>
        </div>
        <nav className="navrow">
          {links.map(([h, l]) => <Link key={h} href={h} className={cur(h) ? "on" : ""}>{l}</Link>)}
        </nav>
      </div>

      {children}

      <footer className="foot"><div className="wrap in">
        <div>
          <div className="brand" style={{ fontSize: 20, marginBottom: 4 }}>{t.brand}<span style={{ color: "var(--red)" }}>.</span></div>
          <div>{t.footerNote}</div>
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          <Link href="/about">{t.nav.about}</Link>
          <a href="mailto:studio@molakhas.example">studio@molakhas.example</a>
          <span>© {dg(2026, lang)}</span>
        </div>
      </div></footer>
    </Ctx.Provider>
  );
}
