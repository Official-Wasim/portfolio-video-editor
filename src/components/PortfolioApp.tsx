"use client";

import React, { useState } from "react";
import { MotionConfig } from "framer-motion";
import {
  LONG_FORM_FILMS,
  SHOWREEL_ITEM,
  type MediaItem,
} from "@/data/portfolio";
import { SmoothScroll } from "./SmoothScroll";
import { CinemaPreloader, CustomCursor } from "./MotionPrimitives";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { ShowreelSection } from "./ShowreelSection";
import { AutoplayVideoWall } from "./AutoplayVideoWall";
import { SocialReelsSection } from "./SocialReelsSection";
import { ClientsSection } from "./ClientsSection";
import { ColorAndTimelineSection } from "./ColorAndTimelineSection";
import { AboutAndExperience } from "./AboutAndExperience";
import { ContactFooterSection } from "./ContactFooterSection";
import { MediaModal } from "./MediaModal";
import { WhatsAppFab } from "./WhatsAppFab";
import { CreatorCutoutBand } from "./ZineElements";
import { BehindTheScenesStrip } from "./ZineDetails";
import { KeyboardAndTimecode } from "./KeyboardShortcuts";

export function PortfolioApp() {
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);
  const [collection, setCollection] = useState<MediaItem[]>([]);

  const handleSelectMedia = (item: MediaItem, list?: MediaItem[]) => {
    setCollection(list ?? [item]);
    setSelectedMedia(item);
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none fixed inset-0 z-[50]"
      />
      <CinemaPreloader />
      <CustomCursor />
      <Navbar onHireClick={scrollToContact} />

      <main className="bg-graph-paper relative">
        <HeroSection
          onOpenShowreel={() =>
            handleSelectMedia(SHOWREEL_ITEM, [SHOWREEL_ITEM, ...LONG_FORM_FILMS])
          }
          onHireClick={scrollToContact}
        />
        <CreatorCutoutBand />
        <ShowreelSection onSelectMedia={handleSelectMedia} />
        <AutoplayVideoWall onSelectMedia={handleSelectMedia} />
        <SocialReelsSection />
        <ClientsSection />
        <ColorAndTimelineSection />
        <BehindTheScenesStrip />
        <AboutAndExperience />
        <ContactFooterSection />
      </main>

      <MediaModal
        item={selectedMedia}
        collection={collection}
        onClose={() => setSelectedMedia(null)}
        onNavigate={(next) => setSelectedMedia(next)}
      />
      <KeyboardAndTimecode />
      <WhatsAppFab />
    </MotionConfig>
  );
}
