import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import Nav from "@/components/Nav";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Muhammad Soban Siraj — AI Automation Engineer",
  description:
    "Former Implementation & Automation Engineer at ThoughtfulAI. RPA, n8n, Make, Zapier, Vapi, Retell, ElevenLabs, OpenAI — production-grade automation for businesses that need real outcomes.",
  metadataBase: new URL("https://soban-siraj.vercel.app"),
  openGraph: {
    title: "Muhammad Soban Siraj — AI Automation Engineer",
    description:
      "Production-grade automation systems with n8n, Make, Zapier and AI agents.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col text-ink">
        <CustomCursor />
        <Nav />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
