import "./globals.css";

export const metadata = {
  title: "Thekiso Mokhele — Hybrid Photography & AI Direction",
  description:
    "Cape Town-based visual artist working at the intersection of lens craft and artificial intelligence. Hybrid photography, AI cinema, editorial narratives, gallery editions, and commercial direction.",
  keywords: [
    "Thekiso Mokhele",
    "hybrid photography",
    "AI art",
    "Afrofuturism",
    "Cape Town photographer",
    "South African visual artist",
    "Eyeris Media",
    "WORLDART Gallery",
  ],
  openGraph: {
    title: "Thekiso Mokhele — Hybrid Photography & AI Direction",
    description:
      "Visual work at the intersection of lens craft and artificial intelligence.",
    type: "website",
    locale: "en_ZA",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

const FORCE_DESKTOP_VIEWPORT = `(function(){try{
var w=1024;if(screen.width>w)return;
var m=document.querySelector('meta[name="viewport"]');
if(!m){m=document.createElement('meta');m.name='viewport';document.head.appendChild(m);}
m.setAttribute('content','width='+w);
}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{ __html: FORCE_DESKTOP_VIEWPORT }} />
        <link
          rel="preload"
          href="/fonts/GroutpixFlow.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
