import type { Metadata } from "next";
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
  title: "Gangabai Bhutada | Senior Business Analyst & Data Analyst",
  description: "Official portfolio of Gangabai Bhutada. Specialist in Banking, Retail, and Healthcare data analytics and business strategy.",
  keywords: ["Business Analyst", "Data Analyst", "Banking", "Retail", "Healthcare", "SQL", "Agile", "UAT", "Gangabai Bhutada", "IntelliForge AI"],
  authors: [{ name: "Gangabai Bhutada" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
