import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { ArticleMosaicFilter } from "@/components/article/ArticleMosaicFilter";
import { site } from "@/site.config";
import { siteTheme } from "@/theme.config";
import "./globals.css";
import "./article.css";

// The six web fonts are self-hosted from ./fonts (Latin subsets, SIL OFL; see
// ./fonts/README.md), so builds never download from Google Fonts. Next.js 15.5's
// next/font/google crashes when Google returns a font URL without an extension.
// Inter and Fira Code are variable files declared per weight, exactly as Google
// declares them, so the browser picks the same weights as before.
const pressStart = localFont({
  src: "./fonts/press-start-2p-latin-400.woff2",
  weight: "400",
  variable: "--font-press-start",
  display: "swap",
});

const vt323 = localFont({
  src: "./fonts/vt323-latin-400.woff2",
  weight: "400",
  variable: "--font-vt323",
  display: "swap",
});

// (next/font options must be literals, so the per-weight lists are written out.)
const inter = localFont({
  src: [
    { path: "./fonts/inter-latin-var.woff2", weight: "400", style: "normal" },
    { path: "./fonts/inter-latin-var.woff2", weight: "600", style: "normal" },
    { path: "./fonts/inter-latin-var.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
});

const firaSans = localFont({
  src: [
    { path: "./fonts/fira-sans-latin-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/fira-sans-latin-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/fira-sans-latin-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/fira-sans-latin-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-fira-sans",
  display: "swap",
});

const firaCode = localFont({
  src: [
    { path: "./fonts/fira-code-latin-var.woff2", weight: "400", style: "normal" },
    { path: "./fonts/fira-code-latin-var.woff2", weight: "500", style: "normal" },
    { path: "./fonts/fira-code-latin-var.woff2", weight: "600", style: "normal" },
    { path: "./fonts/fira-code-latin-var.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-fira-code",
  display: "swap",
});

const fraunces = localFont({
  src: "./fonts/fraunces-latin-var.woff2",
  weight: "100 900",
  variable: "--font-fraunces",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

const fontVariables = [
  pressStart.variable,
  vt323.variable,
  inter.variable,
  firaSans.variable,
  firaCode.variable,
  fraunces.variable,
].join(" ");

export const metadata: Metadata = {
  title: {
    default: site.name,
    template: `%s · ${site.name}`,
  },
  description: site.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={fontVariables}
      data-site-theme={siteTheme.activeMode}
      style={{ colorScheme: siteTheme.activeMode }}
    >
      <body className="min-h-screen antialiased">
        {/* The #article-mosaic SVG filter behind every glass surface (reading
            overlay, hover cards, theme/XR pills). Mount exactly once. */}
        <ArticleMosaicFilter />
        {children}
        {/* Opt-in Vercel Web Analytics (NEXT_PUBLIC_VERCEL_ANALYTICS=1, inlined at build time). */}
        {process.env.NEXT_PUBLIC_VERCEL_ANALYTICS === "1" && <Analytics />}
      </body>
    </html>
  );
}
