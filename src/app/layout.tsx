import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Your Name — Designer & Developer",
  description:
    "Portfolio of interactive installations, UI/UX, frontend & motion, and web/app projects.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#0a0a0a] text-[#f0f0f0]">
        <Nav />
        <main>{children}</main>
        <footer className="border-t border-white/10 px-6 py-6 flex items-center justify-between">
          <span className="font-mono text-xs text-white/30 tracking-widest uppercase">
            © 2024 Your Name
          </span>
          <span className="font-mono text-xs text-white/20 tracking-widest uppercase">
            Built with Next.js
          </span>
        </footer>
      </body>
    </html>
  );
}
