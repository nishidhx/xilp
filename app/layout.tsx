import { FurloPet, kitten } from "furlo-pets";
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
import { DashedGridBackground } from "@/components/common/dashed-grid-background";
import ClickRipple from "@/components/burstClick";

export const metadata: Metadata = {
  title: "Nishidh Singh | NumPy Contributor & Software Engineer",
  description:
    "Nishidh Singh (xnishidh) is a software engineer and open-source contributor. His work includes a merged NumPy documentation fix and Aurenith EMS.",
  keywords: [
    "Nishidh Singh",
    "xnishidh",
    "Nishidh Singh NumPy contributor",
    "NumPy contributor",
    "Aurenith",
    "Aurenith EMS",
    "open source contributor",
    "software engineer",
    "full stack developer",
    "Python",
    "TypeScript",
  ],
  authors: [{ name: "Nishidh Singh", url: "https://github.com/nishidhx" }],
  creator: "Nishidh Singh",
  publisher: "Nishidh Singh",
  openGraph: {
    title: "Nishidh Singh | NumPy Contributor & Software Engineer",
    description:
      "Nishidh Singh (xnishidh) is a software engineer and open-source contributor. Explore his merged NumPy contribution and Aurenith EMS project.",
    url: siteUrl.toString(),
    siteName: "Nishidh Singh",
    images: [
      {
        url: "/opengraph/xnishidh.png",
        width: 1200,
        height: 630,
        alt: "Nishidh Singh - software engineer and open-source contributor",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nishidh Singh | NumPy Contributor & Software Engineer",
    description:
      "Software engineer and open-source contributor. See Nishidh Singh's merged NumPy contribution and Aurenith EMS project.",
    site: "@xnishidh",
    images: ["/opengraph/xnishidh.png"],
  },
  icons: {
    icon: "https://raw.githubusercontent.com/nishidhx/xilp/refs/heads/master/public/nishidh.png",
    apple: "https://raw.githubusercontent.com/nishidhx/xilp/refs/heads/master/public/nishidh.png",
  },
  metadataBase: siteUrl,
  alternates: {
    canonical: siteUrl.toString(),
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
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
        <ClickRipple />
        <ClickSoundProvider />
        <TooltipProvider>
          <ThemeProvider>
            <ReactLenis root options={{ lerp: 0.1, duration: 1.5, smoothWheel: true }}>
              <div className="relative min-h-screen flex flex-col">
                <DashedGridBackground />
                <header className="relative z-50">
                  <Navigation />
                </header>

                <main className="relative z-10 flex-1">{children}</main>

                <Footer />
              </div>
            </ReactLenis>
          </ThemeProvider>
        </TooltipProvider>
        <Analytics />
        <SpeedInsights />

        <FurloPet pet={kitten} wander={true} size={0.5}/>
      </body>
    </html>
  );
}
