import type React from "react";
import type { Metadata } from "next";
import { Dancing_Script, Caveat } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { PageLoader } from "@/components/PageLoader";
import "./globals.css";

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-dancing",
});
const caveat = Caveat({ subsets: ["latin"], variable: "--font-caveat" });

export const metadata: Metadata = {
  title: "Infosutra - Sustainable Development & Innovation",
  description:
    "Building sustainable futures through partnership and innovation in education, health, waste management, and research",
  generator: "Next.Js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${dancingScript.variable} ${caveat.variable} antialiased`}
      >
        <PageLoader />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
