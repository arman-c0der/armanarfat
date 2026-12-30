import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

import MainNav from "./components/portfolio/main-nav";
import GoogleAnalytics from "./components/GoogleAnalytics";
import WhatsAppFloatingButton from "./components/WhatsAppFloatingButton";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "Arman Arfat — Websites for Local Businesses & Service Brands",
  description:
    "I design and build high-converting websites, online booking systems, and fast mobile-friendly storefronts that help local businesses attract nearby customers, get more calls, and grow sales effortlessly.",
};

export default function RootLayout({ children }) {
  const whatsappNumber = "8801625230811";

  const whatsappMessage = encodeURIComponent(
    "Hi Arman, I run a local business and I visited your portfolio. I'd love to discuss a website for my business."
  );

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <html
      lang="en"
      className={`dark ${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-background text-foreground">
        <MainNav />

        <main className="flex-1">{children}</main>

        <WhatsAppFloatingButton href={whatsappLink} />

        {/* Visitor & Lead Tracking */}
        <Analytics />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
