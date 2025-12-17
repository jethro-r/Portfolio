import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Jethro Read | Full-Stack Developer",
  description:
    "Portfolio of Jethro Read - Full-Stack Developer specializing in e-commerce solutions, web and mobile development.",
  keywords: [
    "developer",
    "full-stack",
    "react",
    "next.js",
    "portfolio",
    "web development",
  ],
  authors: [{ name: "Jethro Read" }],
  openGraph: {
    title: "Jethro Read | Full-Stack Developer",
    description:
      "Portfolio of Jethro Read - Full-Stack Developer specializing in e-commerce solutions, web and mobile development.",
    url: "https://readj.dev",
    siteName: "Jethro Read Portfolio",
    locale: "en_NZ",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jethro Read | Full-Stack Developer",
    description:
      "Portfolio of Jethro Read - Full-Stack Developer specializing in e-commerce solutions.",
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
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-slate-950 text-slate-50 antialiased">
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
