import type { Metadata } from "next";
import { Fredoka, Inter } from "next/font/google";
import "./globals.css";

const display = Fredoka({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Solo Society – Play chess. Earn Solo Coins. Build your world.",
  description:
    "Play chess to earn Solo Coins, then enter a virtual world to build a home in The Solo Society.",
  openGraph: {
    title: "The Solo Society – Play chess. Earn Solo Coins. Build your world.",
    description:
      "Play chess to earn Solo Coins, then enter a virtual world to build a home in The Solo Society.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
