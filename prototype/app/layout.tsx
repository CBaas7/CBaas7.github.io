import type { Metadata } from "next";
import "./globals.css";
import "./site.css";
import { Header, Footer } from "@/components/SiteFrame";

export const metadata: Metadata = {
  title: "Calvin Baas — Software Developer",
  description: "Softwareontwikkeling vanuit de praktijk. Bekijk mijn projecten, vaardigheden en stagebeschikbaarheid.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="nl">
      <body id="boven"><Header />{children}<Footer /></body>
    </html>
  );
}
