import type { Metadata } from "next";
import { Playfair_Display, Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aurent.fortpixel.com"),
  title: {
    default: "AURENT LEGAL — Law & Advisory",
    template: "%s | AURENT LEGAL",
  },
  description:
    "Clarity in complexity. Confidence in every decision. An independent legal services website concept by FortPixel.",
  openGraph: {
    title: "AURENT LEGAL — Law & Advisory",
    description:
      "Clarity in complexity. Confidence in every decision. A considered approach to legal advisory.",
    url: "https://aurent.fortpixel.com/",
    siteName: "AURENT LEGAL",
    images: [
      {
        url: "/og/aurent-og.webp",
        width: 1200,
        height: 630,
        alt: "AURENT LEGAL — Law & Advisory",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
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
      suppressHydrationWarning
      className={`${playfair.variable} ${manrope.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-ivory text-ink font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
