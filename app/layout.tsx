import type { Metadata } from "next";
import { Gelasio, Lato, Red_Hat_Mono } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import Navbar from "@/components/general/navbar";
import Footer from "@/components/general/footer";
import TopLoader from "@/components/general/nextTopLoader";
import ScrollToTop from "@/components/general/scrollToTop";
import ShippingProgress from "@/components/general/shippingProgress";

const gelasio = Gelasio({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-gelasio",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-lato",
  display: "swap",
});

const redHatMono = Red_Hat_Mono({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-red-hat-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rhode | Premium Skincare",
  description: "Discover premium skincare products.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${gelasio.variable} ${lato.variable} ${redHatMono.variable}`}
    >
      <body className="flex min-h-dvh flex-col">
        <Suspense fallback={null}>
          <ScrollToTop />
        </Suspense>
        <TopLoader />
        <Suspense fallback={<div className="h-20" />}>
          <Navbar />
        </Suspense>
        <main className="flex-1">{children}</main>
        <Footer />
        <ShippingProgress />
      </body>
    </html>
  );
}
