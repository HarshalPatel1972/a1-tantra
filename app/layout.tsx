import type { Metadata } from "next";
import Script from "next/script";
import { Playfair_Display, Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import CallMeButton from "@/components/CallMeButton";
import { ThemeProvider } from "@/contexts/ThemeContext";
import ExitIntentPopup from "@/components/ExitIntentPopup";
import MobileStickyBook from "@/components/MobileStickyBook";
import { GOOGLE_TAG_ID } from "@/lib/gtag";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://a1-tantra.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "A1 Tantra | Authentic Sacred Tantric Healing & Guidance India",
  description:
    "Discover authentic Tantric wisdom with A1 Tantra. Expert-guided breathwork, chakra balancing & sacred sessions. Trusted by 500+ seekers across India. Book your session today.",
  keywords:
    "tantra, meditation, spiritual healing, kundalini, chakra, breathwork, authentic tantra, tantric healing",
  authors: [{ name: "A1 Tantra" }],
  openGraph: {
    title: "A1 Tantra | Authentic Sacred Tantric Healing & Guidance India",
    description:
      "A place to explore Tantra, together. Discover sacred wisdom and transformational practices with our expert-guided sessions.",
    url: siteUrl,
    siteName: "A1 Tantra",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "A1 Tantra Sacred Wisdom",
      },
    ],
  },
  verification: {
    google: "WhDnZ2n4fhioUkkNSKitD12Xj-8syFzF0PIySqty8bM",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://www.google-analytics.com" />
        {/* Prevent flash of wrong theme on load */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('a1tantra-theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme:dark)').matches)){document.documentElement.classList.add('dark')}}catch(e){}})()`,
          }}
        />
      </head>
      <body
        className={`${playfair.variable} ${cormorant.variable} ${inter.variable} antialiased font-sans bg-cream text-deep-brown`}
      >
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_TAG_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-ads-gtag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', '${GOOGLE_TAG_ID}');
          `}
        </Script>

        <ThemeProvider>
          <Navbar />
          <main className="pt-20 md:pt-24 relative">{children}</main>
          <CallMeButton />
          <ExitIntentPopup />
          <MobileStickyBook />
        </ThemeProvider>
      </body>
    </html>
  );
}
