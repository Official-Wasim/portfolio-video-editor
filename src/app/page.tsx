import { PortfolioApp } from "@/components/PortfolioApp";
import { PROFILE } from "@/data/portfolio";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://aryancuts.studio";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.fullName,
  jobTitle: PROFILE.roleLine,
  url: SITE_URL,
  email: `mailto:${PROFILE.email}`,
  description: PROFILE.tagline,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Mumbai",
    addressCountry: "IN",
  },
  knowsAbout: [
    "Video Editing",
    "Color Grading",
    "Commercial Post-Production",
    "YouTube Documentary Editing",
    "Short-Form Reels",
    "Motion Graphics",
  ],
  sameAs: PROFILE.socials.map((s) => s.href),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PortfolioApp />
    </>
  );
}
