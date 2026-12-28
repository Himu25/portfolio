import "./globals.scss";
import "./site.css";
import "./portfolio.css";
import "./demos.css";
import "./motion.css";
import type { ReactNode } from "react";
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { Analytics } from "@vercel/analytics/next";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";

config.autoAddCss = false;
const Assistant = dynamic(() => import("@/components/common/AskAboutMeWidget"));
const title = "Himanshu Singh | Full-Stack Engineer";
const description =
  "Explore Himanshu Singh’s projects, from real-time delivery tracking to live auctions. Try the interactive demos and see the tools behind them.";

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL || (host ? `https://${host}` : "http://localhost:4000")),
  title,
  description,
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          as="font"
          href="/fonts/google-sans-flex-latin.woff2"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          as="font"
          href="/fonts/geist-mono-latin.woff2"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body className="site">
        {children}
        {process.env.GROQ_API_KEY && <Assistant />}
        <Analytics />
      </body>
    </html>
  );
}
