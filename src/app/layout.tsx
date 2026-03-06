import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ORS Consulting | Expertos en Sage 200 y Conectividad Empresarial",
  description: "20 años de experiencia transformando procesos mediante ERP, EDI y E-commerce. Descubre nuestras soluciones en digitalización y automatización de procesos empresariales.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body
        className={`${inter.variable} ${montserrat.variable} font-sans antialiased text-[#0F172A] bg-white`}
      >
        <Navbar />
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
