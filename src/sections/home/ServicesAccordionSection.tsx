"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Container from "@/components/layout/Container";

interface ServicePanel {
  id: string;
  eyebrow: string;
  tabLabel: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  bgClass: string;
  image: string;
  imageAlt: string;
}

const SERVICE_PANELS: ServicePanel[] = [
  {
    id: "branding",
    eyebrow: "01 — Service",
    tabLabel: "BRANDING",
    title: "Brand Strategy",
    description:
      "We shape brands with strategic clarity and refined creative expression. Every impression is intentional: crafted to endure, resonate, and elevate.",
    ctaLabel: "Explore Branding",
    ctaHref: "/brand-identity-design",
    bgClass: "bg-[#FFE6E6]",
    image: "/images/homepage/branding.webp",
    imageAlt: "Brand Strategy visual",
  },
  {
    id: "digital",
    eyebrow: "02 — Service",
    tabLabel: "DIGITAL",
    title: "Digital Services",
    description:
      "We craft distinctive visual identities that speak with quiet confidence and clarity. Every communication is thoughtfully designed to express purpose, coherence, and character.",
    ctaLabel: "See Digital",
    ctaHref: "/social-media-marketing-agency",
    bgClass: "bg-[#FDE2C8]",
    image: "/images/homepage/digital.webp",
    imageAlt: "Digital Services visual",
  },
  {
    id: "packaging",
    eyebrow: "03 — Service",
    tabLabel: "PACKAGING",
    title: "Packaging Design",
    description:
      "We create packaging that does more than contain a product: it defines the brand. From shelf impact to unboxing experience, we focus on details that influence choice.",
    ctaLabel: "View Packaging",
    ctaHref: "/packaging-design-company-india",
    bgClass: "bg-[#FDF3B6]",
    image: "/images/homepage/packaging.webp",
    imageAlt: "Packaging Design visual",
  },
  {
    id: "spatial",
    eyebrow: "04 — Service",
    tabLabel: "SPATIAL",
    title: "Spatial Designs",
    description:
      "We design immersive spaces where form, function, and narrative come together seamlessly. Each environment is thoughtfully curated to evoke experience, emotion, and meaning.",
    ctaLabel: "Visit Spaces",
    ctaHref: "/environmental-graphics-space-branding",
    bgClass: "bg-[#DCEBFF]",
    image: "/images/homepage/space-design.webp",
    imageAlt: "Spatial Designs visual",
  },
];

export default function ServicesAccordionSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="brand-section"
      className="w-full overflow-hidden bg-white"
    >
      {/* Desktop Horizontal Panels (ready for GSAP ScrollTrigger pin + scrub later) */}
      <div className="hidden lg:flex w-full h-[560px] xl:h-[620px]">
        {SERVICE_PANELS.map((panel, index) => {
          const isActive = index === activeIndex;

          if (!isActive) {
            return (
              <button
                key={panel.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show ${panel.title}`}
                className={`w-[8%] min-w-[76px] h-full shrink-0 border-l border-white/70 flex items-center justify-center cursor-pointer ${panel.bgClass}`}
              >
                <span
                  className="text-xs font-bold tracking-[0.2em] text-neutral-900 uppercase whitespace-nowrap"
                  style={{
                    writingMode: "vertical-rl",
                    transform: "rotate(180deg)",
                  }}
                >
                  {panel.tabLabel}
                </span>
              </button>
            );
          }

          return (
            <div
              key={panel.id}
              className={`flex-1 min-w-0 h-full ${panel.bgClass}`}
            >
              <Container className="h-full">
                <div className="h-full grid grid-cols-12 items-center gap-8">
                  {/* Left Copy Column */}
                  <div className="col-span-6 pr-4">
                    <span className="block text-sm font-medium text-neutral-800">
                      {panel.eyebrow}
                    </span>
                    <h2 className="font-display mt-3 text-5xl xl:text-6xl font-bold leading-[1.05] tracking-tight text-[#0d1117]">
                      {panel.title}
                    </h2>
                    <p className="mt-5 max-w-md text-sm xl:text-base leading-relaxed text-neutral-800">
                      {panel.description}
                    </p>
                    <Link
                      href={panel.ctaHref}
                      className="mt-6 inline-block text-sm font-bold text-neutral-900 underline underline-offset-4 hover:opacity-70"
                    >
                      {panel.ctaLabel}
                    </Link>
                  </div>

                  {/* Right Visual Column */}
                  <div className="col-span-6 h-full min-h-0 py-4 flex items-center justify-center">
                    <div className="relative w-full h-full overflow-hidden bg-black/5">
                      <Image
                        src={panel.image}
                        alt={panel.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 45vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>
              </Container>
            </div>
          );
        })}
      </div>

      {/* Mobile / Tablet Stacked View */}
      <div className="lg:hidden flex flex-col">
        {SERVICE_PANELS.map((panel) => (
          <div key={panel.id} className={`w-full py-12 ${panel.bgClass}`}>
            <Container>
              <span className="block text-sm font-medium text-neutral-800">
                {panel.eyebrow}
              </span>
              <h2 className="font-display mt-2 text-3xl sm:text-4xl font-bold leading-tight tracking-tight text-[#0d1117]">
                {panel.title}
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-neutral-800">
                {panel.description}
              </p>
              <Link
                href={panel.ctaHref}
                className="mt-5 inline-block text-sm font-bold text-neutral-900 underline underline-offset-4"
              >
                {panel.ctaLabel}
              </Link>
              <div className="relative mt-8 w-full aspect-[4/3] overflow-hidden bg-black/5">
                <Image
                  src={panel.image}
                  alt={panel.imageAlt}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
            </Container>
          </div>
        ))}
      </div>
    </section>
  );
}
