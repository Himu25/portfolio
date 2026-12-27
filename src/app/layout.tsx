import "./globals.scss";
import "./site.css";
import "./portfolio.css";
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
  "React, Next.js and Node.js engineer based in Noida, India. Explore my work at MAQ Software, try six interactive demos and download my résumé.";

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
          href="/fonts/geist-latin.woff2"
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
