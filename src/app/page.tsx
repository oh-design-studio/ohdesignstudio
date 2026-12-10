import HeroSection from "@/components/home/HeroSection";
import HeroSlideshow from "@/components/home/HeroSlideshow";
import StatsSection from "@/components/home/StatsSection";
import PortfolioBentoSection from "@/components/home/PortfolioBentoSection";
import ServicesAccordionSection from "@/components/home/ServicesAccordionSection";
import TrustedClientsSection from "@/components/home/TrustedClientsSection";
import ReviewsSection from "@/components/home/ReviewsSection";
import BlogsSection from "@/components/home/BlogsSection";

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
