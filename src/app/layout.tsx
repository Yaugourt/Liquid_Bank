import type { Metadata } from "next";
import { Inter, Cinzel, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const cinzel = Cinzel({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Liquid Terminal | The Complete Financial Suite for HyperLiquid",
  description: "Treasury, cards, invoicing, expenses, payroll, and accounting — all in one platform. Built for the HyperLiquid ecosystem.",
  keywords: ["HyperLiquid", "crypto", "treasury", "fintech", "DeFi", "corporate cards", "payroll"],
  openGraph: {
    title: "Liquid Terminal | The Complete Financial Suite for HyperLiquid",
    description: "Treasury, cards, invoicing, expenses, payroll, and accounting — all in one platform.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.variable} ${cinzel.variable} ${jetbrainsMono.variable} antialiased bg-brand-main text-white`}>
        {children}
      </body>
    </html>
  );
}
