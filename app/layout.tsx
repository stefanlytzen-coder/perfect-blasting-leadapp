import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://perfect-blasting.dk"),
  title: {
    template: "%s | Perfect Blasting",
    default: "Professionel overfladebehandling | Perfect Blasting",
  },
  description:
    "Sandblæsning, højtryksvask, lakering og imprægnering i Vestjylland. Få et uforpligtende tilbud — vi vender tilbage indenfor 24 timer.",
  authors: [{ name: "Perfect Blasting ApS" }],
  creator: "Perfect Blasting ApS",
  publisher: "Perfect Blasting ApS",
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  alternates: {
    canonical: "/",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Perfect Blasting",
  },
  openGraph: {
    type: "website",
    locale: "da_DK",
    url: "https://perfect-blasting.dk",
    siteName: "Perfect Blasting",
    title: "Professionel overfladebehandling | Perfect Blasting",
    description:
      "Sandblæsning, højtryksvask, lakering og imprægnering i Vestjylland. Få et uforpligtende tilbud.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Professionel overfladebehandling | Perfect Blasting",
    description:
      "Sandblæsning, højtryksvask, lakering og imprægnering i Vestjylland. Få et uforpligtende tilbud.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#FFFFFF",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="da">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
