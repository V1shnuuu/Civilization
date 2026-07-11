import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { CivilizationProvider } from "@/context/CivilizationContext";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Project Genesis — Self-Evolving Digital Civilization",
  description:
    "The world's first self-evolving digital species. Watch AI organisms be born, evolve, collaborate, and disappear while solving human goals.",
  keywords: ["artificial life", "digital civilization", "AI evolution", "simulation"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#050505] text-[#f0f0f0]">
        <CivilizationProvider>
          {children}
        </CivilizationProvider>
      </body>
    </html>
  );
}
