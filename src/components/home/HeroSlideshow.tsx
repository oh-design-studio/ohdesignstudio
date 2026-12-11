"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Container from "@/components/layout/Container";

export interface HeroSlide {
  id: string;
  title: string;
  href: string;
  image: string;
  alt: string;
}

const SLIDES: HeroSlide[] = [
  {
    id: "01",
    title: "Microsoft",
    href: "/portfolio/microsoft",
    image: "/images/homepage/1.webp",
    alt: "Microsoft branding project",
  },
  {
    id: "02",
    title: "Taj Aguada",
    href: "/portfolio/taj-aguada",
    image: "/images/homepage/2.webp",
    alt: "Taj Aguada branding project",
  },
  {
    id: "03",
    title: "Welspun",
    href: "/portfolio/welspun",
    image: "/images/homepage/3.webp",
    alt: "Welspun branding project",
  },
  {
    id: "04",
    title: "Folk yatra",
    href: "/portfolio/folk-yatra",
    image: "/images/homepage/4.webp",
    alt: "Folk yatra branding project",
  },
  {
    id: "05",
    title: "Zener Maritime",
    href: "/portfolio/zener-maritime",
    image: "/images/homepage/5.webp",
    alt: "Zener Maritime branding project",
  },
  {
    id: "06",
    title: "Nobu.",
    href: "/portfolio/nobu-london",
    image: "/images/homepage/6.webp",
    alt: "Nobu branding project",
  },
];

export default function HeroSlideshow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = SLIDES[activeIndex];
  const progressPercent = ((activeIndex + 1) / SLIDES.length) * 100;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="custom-hero-carousel"
      className="relative w-full h-[500px] md:h-[600px] lg:h-[660px] overflow-hidden bg-neutral-900 text-white"
    >
      {/* Background Image */}
      <Image
        src={current.image}
        alt={current.alt}
        fill
        priority={activeIndex === 0}
        sizes="100vw"
        className="object-cover"
      />

      {/* Dark Readability Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-black/20" />

      {/* Slide Content & Bottom Controls */}
      <Container className="relative z-10 h-full flex flex-col justify-between py-12 md:py-16">
        <div className="my-auto max-w-3xl">
          <h2 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white">
            {current.title}
          </h2>

          <Link
            href={current.href}
            className="mt-6 inline-flex items-center gap-2 text-base md:text-lg font-medium text-white hover:text-[#F8E01F]"
          >
            <span>Explore</span>
            <ArrowRight className="w-4 h-4" strokeWidth={2} />
          </Link>
        </div>

        {/* Bottom Progress Indicator + Prev/Next Controls */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3 text-xs tracking-widest text-white/80 font-medium">
            <span>{current.id}</span>
            <div className="w-24 sm:w-32 h-[2px] bg-white/30 relative overflow-hidden">
              <div
                className="h-full bg-[#F8E01F]"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="text-white/50">
              {String(SLIDES.length).padStart(2, "0")}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous slide"
              className="w-10 h-10 rounded-full border border-white/40 flex items-center justify-center text-white hover:border-white cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" strokeWidth={2} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next slide"
              className="w-10 h-10 rounded-full border border-white/40 flex items-center justify-center text-white hover:border-white cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" strokeWidth={2} />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
