import type { Metadata, Viewport } from "next";
import { Caveat, Public_Sans, Sofia_Sans_Extra_Condensed } from "next/font/google";
import "./globals.css";

const display = Sofia_Sans_Extra_Condensed({ variable: "--font-sofia", subsets: ["latin"], display: "swap" });
const body = Public_Sans({ variable: "--font-public", subsets: ["latin"], display: "swap" });
const hand = Caveat({ variable: "--font-caveat", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "FlowPoint Drainage | Blocked drain? Fixed today.",
  description: "FlowPoint Drainage. Blocked drain? Fixed today. A fictional drainage company made for a website demo. Design concept.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  openGraph: { title: "FlowPoint Drainage | Blocked drain? Fixed today.", description: "A fictional drainage company made for a website demo. Design concept.", siteName: "FlowPoint Drainage", type: "website", locale: "en_GB" },
};

export const viewport: Viewport = { themeColor: "#ffd400", width: "device-width", initialScale: 1 };

// Adds "js" only when motion is allowed, so nothing is hidden for reduced-motion users.
// Failsafe: if the animation script never reports in, everything is shown after 5s.
const bootScript = `(function(){var d=document.documentElement;if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('js');setTimeout(function(){if(!window.__animReady)d.classList.remove('js')},5000)})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${display.variable} ${body.variable} ${hand.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
          <filter id="rough" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="3" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="3" />
          </filter>
        </svg>
        {children}
      </body>
    </html>
  );
}
