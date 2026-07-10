import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "BARBED LEATHER STYLE | Handmade, Rusted, Real Accessories",
  description:
    "Handcrafted gothic leather and steel necklaces, wallets, and cuffs. Meticulously made by hand using vegetable-tanned leather and rusted steel elements.",
  keywords: [
    "leather cuffs",
    "steel necklaces",
    "gothic jewelry",
    "handmade wallets",
    "gothic accessories",
    "rusted style",
    "Turkish leathercraft",
    "Thorny Hands Craft",
  ],
  authors: [{ name: "Barbed Craft" }],
  metadataBase: new URL("https://barbed-style.com"),
  openGraph: {
    title: "BARBED LEATHER STYLE | Handmade, Rusted, Real Accessories",
    description:
      "Unique gothic accessories crafted from vegetable-tanned leather and rusted steel parts.",
    url: "https://barbed-style.com",
    siteName: "BARBED LEATHER STYLE",
    images: [
      {
        url: "https://r.resimlink.com/eE0D-jQy5.jpg",
        width: 800,
        height: 800,
        alt: "Rusty Double Coffin Nail Necklace",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "BARBED LEATHER STYLE | Handmade, Rusted, Real Accessories",
    description:
      "Unique gothic accessories crafted from vegetable-tanned leather and rusted steel parts.",
    images: ["https://r.resimlink.com/eE0D-jQy5.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0f0f10",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
