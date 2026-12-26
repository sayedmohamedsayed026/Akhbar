import "./globals.css";
import Shell from "../components/Shell";

export const metadata = {
  title: "الملخص — أرشيف أكاديمية الإعلام",
  description: "أفلام وثائقية وبودكاست واسكتشات من دفعة أكاديمية الإعلام.",
};

const boot = `(function(){try{var p=new URLSearchParams(location.search);var l=p.get('lang')||localStorage.getItem('ml-lang')||'ar';var t=p.get('theme')||localStorage.getItem('ml-theme')||'dark';var e=document.documentElement;e.lang=l;e.dir=l==='ar'?'rtl':'ltr';e.dataset.theme=t;}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl" data-theme="dark">
      <head>
        <link rel="stylesheet" href="/fonts/fonts.css" />
        <link rel="stylesheet" href="/fonts/kufi.css" />
        <link rel="stylesheet" href="/fonts/ar.css" />
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body><Shell>{children}</Shell></body>
    </html>
  );
}
