import type { Metadata } from "next";
import { EB_Garamond, Inter } from "next/font/google";
import TopNav from "@/components/TopNav";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
});

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  variable: "--font-eb-garamond",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "CRM de leads",
  description: "CRM para captar y gestionar clientes potenciales.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.variable} ${ebGaramond.variable}`}>
        <TopNav />
        {children}
      </body>
    </html>
  );
}
