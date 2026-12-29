import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Aryan Malik — Video Editor for Brands, Creators & Films",
  description:
    "Freelance video editor based in Mumbai working worldwide. Commercials, documentaries, retention-focused Reels & Shorts, kinetic motion editing, and DaVinci Resolve color grading.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable} scroll-smooth`}
    >
      <body className="min-h-screen overflow-x-clip bg-[#F4F4F0] font-sans text-[#141413] antialiased selection:bg-[#141413] selection:text-[#F4F4F0]">
        {children}
      </body>
    </html>
  );
}
