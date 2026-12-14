import HeroSection from "@/sections/home/HeroSection";
import HeroSlideshow from "@/sections/home/HeroSlideshow";
import StatsSection from "@/sections/home/StatsSection";
import PortfolioBentoSection from "@/sections/home/PortfolioBentoSection";
import ServicesAccordionSection from "@/sections/home/ServicesAccordionSection";
import TrustedClientsSection from "@/sections/home/TrustedClientsSection";
import ReviewsSection from "@/sections/home/ReviewsSection";
import BlogsSection from "@/sections/home/BlogsSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <HeroSlideshow />
      <StatsSection />
      <PortfolioBentoSection />
      <ServicesAccordionSection />
      <TrustedClientsSection />
      <ReviewsSection />
      <BlogsSection />
    </>
  );
}
