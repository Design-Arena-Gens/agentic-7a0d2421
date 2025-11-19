import type { Metadata } from "next";
import { Orbitron, Space_Grotesk } from "next/font/google";
import "./globals.css";

const futuristicSans = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans-futuristic",
  display: "swap",
});

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-display-orbitron",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Solar System Architect | Cosmic Portfolio",
  description:
    "Immersive 3D solar system portfolio crafted by SolarSystemWebArchitect-X. Experience interplanetary storytelling, advanced WebGL craft, and cinematic UI/UX.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${futuristicSans.variable} ${orbitron.variable} antialiased bg-slate-950`}
      >
        {children}
      </body>
    </html>
  );
}
