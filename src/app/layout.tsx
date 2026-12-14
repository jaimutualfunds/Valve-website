import type { Metadata } from "next";
import { Inter, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "FLOMECH – Engineered Solutions | Orion Series Horizontal Slurry Pump",
  description:
    "Delivering engineered solutions across pumps, control valves, instrumentation, and industrial services. Featuring the Orion Series Horizontal Slurry Pump.",
  keywords: [
    "Flomech",
    "Engineered Solutions",
    "Orion Series Horizontal Slurry Pump",
    "Control Valves",
    "Industrial Pumping Systems",
    "Instrumentation",
    "Coimbatore",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} ${jetbrainsMono.variable} dark scroll-smooth antialiased`}
    >
      <body className="bg-[#050505] text-white font-sans selection:bg-[#00C8E8]/30 selection:text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
