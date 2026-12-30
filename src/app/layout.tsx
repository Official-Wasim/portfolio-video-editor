import type { Metadata } from "next";
import { Caveat, Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://faisalcuts.studio";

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
    default: "Faisal Shah — Video Editor & Storyteller",
    template: "%s | Faisal Shah",
  },
  description:
    "Video editor based in Mumbai working with brands and creators worldwide. Commercials, YouTube documentaries, short-form Reels, motion edits, and sound design.",
  keywords: [
    "video editor",
    "freelance video editor",
    "short-form video editor",
    "Reels editor",
    "YouTube editor",
    "Premiere Pro",
    "After Effects",
    "commercial video editor",
    "Mumbai video editor",
  ],
  authors: [{ name: "Faisal Shah" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Faisal Shah",
    title: "Faisal Shah — Video Editor & Storyteller",
    description:
      "Commercials, YouTube documentaries, short-form Reels, motion edits, and sound design for brands and creators.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Faisal Shah — Video Editor & Storyteller",
    description:
      "Commercials, YouTube documentaries, short-form Reels, and motion editing.",
    creator: "@faisal.cuts",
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
