import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "EthicAI — Audit éthique de l'IA en 30 secondes",
  description:
    "Extension VS Code qui détecte les biais, mesure la robustesse et vérifie la conformité EU AI Act de vos modèles ML. 100% local, aucune donnée envoyée.",
  keywords: [
    "AI ethics",
    "bias detection",
    "EU AI Act",
    "VS Code extension",
    "SHAP",
    "fairness",
    "machine learning audit",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${inter.variable} ${mono.variable} antialiased`} suppressHydrationWarning>
      <body className="min-h-full bg-white text-[#0a0a0f]">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
