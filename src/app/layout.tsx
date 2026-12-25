import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ModalProvider } from "@/context/ModalContext";
import FloatingBookmark from "@/components/FloatingBookmark";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Medizone Nursing Services - Best Home Healthcare in Uttar Pradesh",
  description:
    "Leading home healthcare provider in Uttar Pradesh offering 24/7 nursing care, patient care at home, male/female nurses, and elderly care services. ISO certified, licensed professionals serving Lucknow, Gorakhpur, Kanpur, Allahabad, and Noida.",
  keywords: [
    "home healthcare",
    "nursing services",
    "patient care at home",
    "male female nurses",
    "elderly care",
    "medical care at home",
    "Uttar Pradesh",
    "Lucknow",
    "Gorakhpur",
    "Kanpur",
    "Allahabad",
    "Noida",
    "24/7 nursing care",
    "certified nurses",
    "home medical services",
    "healthcare provider",
    "nursing agency",
    "patient care services",
    "medical assistance",
    "home care nursing",
  ],
  authors: [{ name: "Medizone Nursing Services" }],
  creator: "Medizone Nursing Services",
  publisher: "Medizone Nursing Services",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://medizonenursingservices.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Medizone Nursing Services - Best Home Healthcare in Uttar Pradesh",
    description:
      "Leading home healthcare provider in Uttar Pradesh offering 24/7 nursing care, patient care at home, male/female nurses, and elderly care services. ISO certified, licensed professionals.",
    url: "https://medizonenursing.com",
    siteName: "Medizone Nursing Services",
    images: [
      {
        url: "/logo.png",
        width: 800,
        height: 600,
        alt: "Medizone Nursing Services Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Medizone Nursing Services - Best Home Healthcare in Uttar Pradesh",
    description:
      "Leading home healthcare provider in Uttar Pradesh offering 24/7 nursing care, patient care at home, male/female nurses, and elderly care services.",
    images: ["/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
    yandex: "your-yandex-verification-code",
    yahoo: "your-yahoo-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/logo.png" />
        <meta name="theme-color" content="#525fe1" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="robots" content="index, follow" />
        <meta name="googlebot" content="index, follow" />
        <meta name="author" content="Medizone Nursing Services" />
        <meta name="copyright" content="Medizone Nursing Services" />
        <meta name="language" content="English" />
        <meta name="geo.region" content="IN-UP" />
        <meta name="geo.placename" content="Lucknow, Uttar Pradesh, India" />
        <meta name="geo.position" content="26.8467;80.9462" />
        <meta name="ICBM" content="26.8467, 80.9462" />
        <meta name="distribution" content="global" />
        <meta name="rating" content="general" />
        <meta name="revisit-after" content="7 days" />
        <meta name="coverage" content="Worldwide" />
        <meta name="target" content="all" />
        <meta name="HandheldFriendly" content="true" />
        <meta name="MobileOptimized" content="width" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta
          name="apple-mobile-web-app-title"
          content="Medizone Nursing Services"
        />
        <meta name="application-name" content="Medizone Nursing Services" />
        <meta name="msapplication-TileColor" content="#525fe1" />
        <meta name="msapplication-config" content="/browserconfig.xml" />
        <meta name="msapplication-TileImage" content="/logo.png" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ModalProvider>
          {children}
          <FloatingBookmark />
        </ModalProvider>
      </body>
    </html>
  );
}
