import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/app/components/Header";
import { Footer } from "@/app/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Outpost Group — Infraestrutura de crescimento com IA para o mercado imobiliário",
  description:
    "Construímos a operação comercial de corretores de alta performance que querem escalar vendas sem contratar mais gente. Atração, qualificação por IA, conversão e análise como sistema único.",
  metadataBase: new URL("https://outpostgroup.com.br"),
  openGraph: {
    title: "Outpost Group",
    description:
      "Infraestrutura de crescimento com IA para o mercado imobiliário.",
    images: ["/og-image.png"],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Outpost Group",
    description:
      "Infraestrutura de crescimento com IA para o mercado imobiliário.",
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </body>
    </html>
  );
}
