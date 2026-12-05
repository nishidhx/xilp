import type { Metadata } from "next";
import { ThemeProvider } from "@/contexts/ThemeProvider";
import { Navigation } from "@/components/common/Navigation";

import "./globals.css";
import { TooltipProvider } from "@/components/[ui]/tooltip";
import ClickSoundProvider from "@/components/ClickSoundProvider";
import ReactLenis from "lenis/react";
import { Footer } from "@/components/landing/footer";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { siteUrl } from "@/config/site";

export const metadata: Metadata = {
  title: "Nishidh Singh | Full Stack Developer",
  description:
    "Hey, I'm Nishidh Singh – Engineer who loves to create superb things.",
  keywords: [
    "aurenith",
    "aurenith.team",
    "Navya pandey",
    "Sushant Kumar",
    "Dhairya Panwar",
    "Saumil Taragi",
    "KCC",
    "Team Aurenith",
    "Hack India",
    "@nishidh/logger",
    "npm",
    "xNishidh",
    "xnishidh",
    "Nihit Singh",
    "Nishidh Singh",
    "Nihit",
    "Full Stack Developer",
    "React Developer",
    "Next.js Developer",
    "JavaScript Developer",
    "TypeScript",
    "Node.js",
    "Django",
    "Portfolio",
    "Web Developer",
    "Open Source Contributor",
    "Hackathon Developer",
    "Nihit Singh",
    "xnishdh.space",
    "quebits",
    "devrel labs",
    "Devrel labs nihit",
    "qibits",
    "Quebits IT services"
  ],
  authors: [{ 
    name: "Nishidh Singh", 
    url: "https://github.com/nishidhx",
    email: "xnishidh.codes@gmail.com",
    linkedin: "nishidh0singh04",
    twitter: "xnishidh",
    github: "nishidhx",
    medium: "Nishidh Singh"
  }],
  openGraph: {
    title: "xNishidh - Engineer",
    description:
      "Portfolio of Nishidh Singh aka xnishidh – Engineer, open-source contributor, and hackathon enthusiast.",
    url: siteUrl.toString(),
    siteName: "Nishidh's - Engineer",
    images: [
      {
        url: "https://raw.githubusercontent.com/nishidhx/xilp/refs/heads/master/public/opengraph/xnishidh.png",
        width: 1200,
        height: 630,
        alt: "Nishidh Singh Portfolio Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nishidh Singh | Full Stack Developer",
    description:
      "Hey, I'm Nishidh – Engineer working with React, Next.js, Django, and Node.js.",
    site: "@xnishidh",
    images: [{
      url: "https://raw.githubusercontent.com/nishidhx/xilp/refs/heads/master/public/opengraph/xnishidh.png",
      width: 1200,
      height: 630,
      alt: "Nishidh Singh Portfolio Preview",
    }],
  },
  icons: {
    icon: "https://raw.githubusercontent.com/nishidhx/xilp/refs/heads/master/public/nishidh.png",
    apple: "https://raw.githubusercontent.com/nishidhx/xilp/refs/heads/master/public/nishidh.png",
  },
  metadataBase: siteUrl,
  alternates: {
    canonical: siteUrl.toString(),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" href="https://raw.githubusercontent.com/nishidhx/xilp/refs/heads/master/public/nishidh.png" />
        <meta name="robots" content="index, follow" />
      </head>
      <body className={`font-hanken-grotesk  antialiased no-scrollbar`}>
        <ClickSoundProvider />
        <TooltipProvider>
          <ThemeProvider>
            <ReactLenis root>
              <div className="min-h-screen flex flex-col">
                <header>
                  <Navigation />
                </header>

                <main className="flex-1 light:bg-white">{children}</main>

                <Footer />
              </div>
            </ReactLenis>
          </ThemeProvider>
        </TooltipProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
