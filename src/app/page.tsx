import { Hero } from "@/components/sections/Hero";
import { WhatIsFeast } from "@/components/sections/WhatIsFeast";
import { FeastLocatorPreview } from "@/components/sections/FeastLocatorPreview";
import { TalksCarousel } from "@/components/sections/TalksCarousel";
import { CommunityStories } from "@/components/sections/CommunityStories";
import { PrayerCTA } from "@/components/sections/PrayerCTA";
import { GivingSection } from "@/components/sections/GivingSection";
import { AppDownload } from "@/components/sections/AppDownload";

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhatIsFeast />
      <FeastLocatorPreview />
      <TalksCarousel />
      <CommunityStories />
      <PrayerCTA />
      <GivingSection />
      <AppDownload />
    </>
  );
}
