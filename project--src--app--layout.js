import localFont from "next/font/local";
import { SITE, THEMES } from "@/data/site";
import "./globals.css";
import "./postcards.css";

const crimson = localFont({
  variable: "--font-text",
  src: [
    { path: "./fonts/CrimsonPro.woff2", style: "normal", weight: "200 900" },
    {
      path: "./fonts/CrimsonPro-Italic.woff2",
      style: "italic",
      weight: "200 900",
    },
  ],
});

const pen = localFont({
  variable: "--font-pen",
  src: "./fonts/NanumPen.woff2",
  adjustFontFallback: false,
});

export const metadata = {
  metadataBase: SITE.address ? new URL(SITE.address) : undefined,
  title: SITE.title,
  description: SITE.description,
};

// Bring back the visitor's last choice before anything is drawn. "tea" is what
// Black coffee used to be called. Anything unknown leaves the first theme on.
const ids = JSON.stringify(THEMES.map(({ id }) => id));
const rememberTheme = `try{let t=localStorage.getItem("palette");if(t==="tea")t="black-coffee";if(${ids}.includes(t))document.documentElement.dataset.palette=t}catch{}`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-palette={THEMES[0].id}
      className={`${crimson.variable} ${pen.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: rememberTheme }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
