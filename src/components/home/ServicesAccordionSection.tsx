"use client";

import { useState } from "react";
import Link from "next/link";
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
  imagePlaceholderLabel: string;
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
    imagePlaceholderLabel: "Brand Strategy Visual",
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
    imagePlaceholderLabel: "Digital Services Visual",
  },
  {
    id: "packaging",
    eyebrow: "03 — Service",
    tabLabel: "PACKAGING",
    title: "Packaging Design",
    description:
      "We create tactile, shelf-defining packaging systems that turn everyday products into memorable brand experiences across retail and digital.",
    ctaLabel: "Explore Packaging",
    ctaHref: "/packaging-design-company-india",
    bgClass: "bg-[#FDF3B6]",
    imagePlaceholderLabel: "Packaging Design Visual",
  },
  {
    id: "spatial",
    eyebrow: "04 — Service",
    tabLabel: "SPATIAL",
    title: "Spatial Design",
    description:
      "We translate brand identity into physical environments—shaping offices, hospitality spaces, and retail experiences with unmistakable presence.",
    ctaLabel: "Explore Spatial",
    ctaHref: "/environmental-graphics-space-branding",
    bgClass: "bg-[#DCEBFF]",
    imagePlaceholderLabel: "Spatial Design Visual",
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

                  {/* Right Visual Placeholder Column */}
                  <div className="col-span-6 h-full flex items-center justify-center">
                    <div className="w-full h-full bg-black/10 flex items-center justify-center text-sm font-medium text-neutral-700">
                      {panel.imagePlaceholderLabel}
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
              <div className="mt-8 w-full aspect-[4/3] bg-black/10 flex items-center justify-center text-sm font-medium text-neutral-700">
                {panel.imagePlaceholderLabel}
              </div>
            </Container>
          </div>
        ))}
      </div>
    </section>
  );
}
