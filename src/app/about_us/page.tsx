import type { Metadata } from "next";
import AboutHeroSection from "@/sections/about/AboutHeroSection";
import AboutIntroSection from "@/sections/about/AboutIntroSection";
import AboutManifestoSection from "@/sections/about/AboutManifestoSection";
import AboutWhatWeDoSection from "@/sections/about/AboutWhatWeDoSection";
import AboutCtaSection from "@/sections/about/AboutCtaSection";

export const metadata: Metadata = {
  title: "About Us | OH! Design Studio",
  description:
    "Learn about OH! Design Studio — a Mumbai-based branding and design agency crafting meaningful brand identities, packaging, and experiences since 2006.",
};

export default function AboutUsPage() {
  return (
    <>
      <AboutHeroSection />
      <AboutIntroSection />
      <AboutManifestoSection />
      <AboutWhatWeDoSection />
      <AboutCtaSection />
    </>
  );
}
