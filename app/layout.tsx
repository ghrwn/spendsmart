import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Suspense } from "react";
import SiteHeader from "@/components/SiteHeader";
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
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "https://spendsmart.vercel.app"),
  title: {
    default: "SpendSmart | Personal Finance, Made Clear",
    template: "%s | SpendSmart",
  },
  description:
    "Track income, understand spending, and manage monthly budgets with a simple personal finance workspace.",
  openGraph: {
    type: "website",
    title: "SpendSmart | Personal Finance, Made Clear",
    description:
      "A clearer view of your money. Track transactions and stay on top of monthly budgets.",
    siteName: "SpendSmart",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "SpendSmart personal finance dashboard" }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={geistSans.variable + " " + geistMono.variable + " h-full antialiased"}>
      <body className="min-h-full bg-slate-50 text-slate-900">
        <Suspense fallback={<div className="h-20 border-b border-slate-200 bg-white" />}>
          <SiteHeader />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
