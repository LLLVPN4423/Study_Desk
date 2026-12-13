import type { Metadata } from "next";
import { Figtree, Fraunces, JetBrains_Mono, Noto_Sans_JP } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Providers } from "@/components/Providers";

const figtree = Figtree({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ui",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600"],
  variable: "--font-mono",
  display: "swap",
});

const notoJp = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jp",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Study Desk",
  description:
    "Bàn học song ngữ JP/EN — desk, SRS, culture. Unofficial practice. Chạy local miễn phí.",
};

const themeBoot = `(function(){try{var k="studydesk.theme";var t=localStorage.getItem(k);if(!t){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"night":"paper";}if(t!=="paper"&&t!=="moss"&&t!=="night")t="paper";var d=document.documentElement;d.dataset.theme=t;if(t==="night"){d.dataset.bgTone="dark";d.dataset.colorMode="dark";}else{d.dataset.colorMode="light";}var dens=localStorage.getItem("studydesk.companionDensity")||"auto";var mem=navigator.deviceMemory;var cores=navigator.hardwareConcurrency||0;var save=!!(navigator.connection&&navigator.connection.saveData);var narrow=false;try{narrow=window.matchMedia("(max-width:720px)").matches||window.matchMedia("(max-height:520px)").matches;}catch(e){}var low=save||(mem!=null&&mem<=2)||(cores>0&&cores<=2)||narrow;var lite=dens==="lite"||(dens!=="full"&&low);d.dataset.companionLite=lite?"1":"0";d.dataset.deviceTier=save||(mem!=null&&mem<=2)||(cores>0&&cores<=2)?"low":(mem!=null&&mem<=4)||(cores>0&&cores<=4)?"mid":"high";}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="vi"
      className={`${figtree.variable} ${fraunces.variable} ${jetbrains.variable} ${notoJp.variable}`}
      suppressHydrationWarning
    >
      <body className="app-root">
        <Script
          id="theme-boot"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: themeBoot }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
