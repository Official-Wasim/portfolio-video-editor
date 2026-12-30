import type { Metadata } from "next";
import { Caveat, Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://aryancuts.studio";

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

const caveat = Caveat({
  variable: "--font-script",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Aryan Malik — Video Editor & Colorist",
    template: "%s | Aryan Malik",
  },
  description:
    "Video editor and colorist based in Mumbai working with brands and creators worldwide. Commercials, YouTube documentaries, short-form Reels, and DaVinci Resolve grading.",
  keywords: [
    "video editor",
    "freelance video editor",
    "colorist",
    "DaVinci Resolve",
    "Premiere Pro",
    "After Effects",
    "Reels editor",
    "YouTube editor",
    "Mumbai video editor",
  ],
  authors: [{ name: "Aryan Malik" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Aryan Malik",
    title: "Aryan Malik — Video Editor & Colorist",
    description:
      "Commercials, YouTube documentaries, short-form Reels, and DaVinci Resolve color grading for brands and creators.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aryan Malik — Video Editor & Colorist",
    description:
      "Commercials, YouTube documentaries, short-form Reels, and DaVinci Resolve color grading.",
    creator: "@aryan.cuts",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable} ${caveat.variable} scroll-smooth`}
    >
      <body className="min-h-screen overflow-x-clip bg-[#F5F1EA] font-sans text-[#141413] antialiased selection:bg-[#141413] selection:text-[#F5F1EA]">
        {children}
      </body>
    </html>
  );
}
