"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Container from "@/components/layout/Container";
import Section from "@/components/layout/Section";

interface ReviewItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  brandLabel: string;
  logoSrc?: string;
}

const REVIEWS: ReviewItem[] = [
  {
    id: "01",
    quote:
      '"Sohel and his team at Oh! Design have done an excellent job in designing our coffee table book “Etched in Steel”. This book, about the genesis of Mahindra Accelo, and covering a journey of over 7 decades of history and significant milestones was a daunting task to design. Oh! Design through their ideas and designs have truly made this book stand out. The history of Mahindra Accelo is uniquely reflected in the design of this book. Despite multiple challenges tracing seven decades of nostalgia and anecdotes, they were able to deliver an extraordinary product in time."',
    author: "Mahindra & Mahindra",
    role: "TEAM MAHINDRA",
    brandLabel: "Mahindra",
  },
  {
    id: "02",
    quote:
      '"OH! Design Studio brought sharp strategic clarity and distinctive packaging craft to our product line. Their team translated our brand story into shelf-ready design that resonated immediately with our customers."',
    author: "Client Partner 02",
    role: "BRAND LEADERSHIP",
    brandLabel: "Client 02",
  },
  {
    id: "03",
    quote:
      '"Working with OH! Design Studio was seamless from discovery through final execution. Every touchpoint—identity, print, and spatial—felt cohesive, thoughtful, and built to last."',
    author: "Client Partner 03",
    role: "MARKETING TEAM",
    brandLabel: "Client 03",
  },
];

export default function ReviewsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = REVIEWS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? REVIEWS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === REVIEWS.length - 1 ? 0 : prev + 1));
  };

  return (
    <Section className="bg-white text-black py-20 md:py-28">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Column: Heading, Brand Mark & Arrows */}
          <div className="lg:col-span-4 lg:border-r lg:border-neutral-200 lg:pr-10 flex flex-col justify-between gap-12">
            <div>
              <div className="flex items-center gap-3">
                <span className="block w-14 h-px bg-black" />
                <span className="text-xs font-semibold text-black">
                  Our Reviews
                </span>
              </div>
              <h2 className="font-display mt-3 text-4xl md:text-5xl font-bold tracking-tight text-black">
                Reviews
              </h2>
            </div>

            <div className="flex flex-col gap-4">
              {current.logoSrc ? (
                <Image
                  src={current.logoSrc}
                  alt={current.brandLabel}
                  width={160}
                  height={48}
                  className="h-12 w-auto object-contain object-left"
                />
              ) : (
                <span className="text-sm font-bold tracking-wide text-neutral-700 uppercase">
                  {current.brandLabel}
                </span>
              )}

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous review"
                  className="w-10 h-10 rounded-full border border-neutral-200 flex items-center justify-center text-black hover:border-black cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next review"
                  className="w-10 h-10 rounded-full border border-neutral-200 flex items-center justify-center text-black hover:border-black cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Quote & Attribution */}
          <div className="lg:col-span-8 lg:pl-4 flex flex-col justify-between">
            <div>
              {/* Double square quote glyph matching screenshot */}
              <div className="flex items-center gap-1.5 mb-8" aria-hidden="true">
                <span className="block w-1.5 h-1.5 bg-neutral-300" />
                <span className="block w-1.5 h-1.5 bg-neutral-300" />
              </div>

              <blockquote className="text-xl sm:text-2xl md:text-[1.65rem] leading-[1.45] font-normal text-black">
                {current.quote}
              </blockquote>
            </div>

            <div className="mt-10">
              <p className="text-sm font-bold text-black">{current.author}</p>
              <p className="text-xs font-semibold tracking-wider text-neutral-400 uppercase mt-0.5">
                {current.role}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Progress Indicator */}
        <div className="mt-14 pt-6 border-t border-neutral-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {REVIEWS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show review ${item.id}`}
                className={`h-[2px] cursor-pointer ${
                  idx === activeIndex
                    ? "w-10 bg-black"
                    : "w-5 bg-neutral-200 hover:bg-neutral-400"
                }`}
              />
            ))}
          </div>

          <span className="text-xs tracking-widest text-neutral-400 font-medium">
            {current.id} / {String(REVIEWS.length).padStart(2, "0")}
          </span>
        </div>
      </Container>
    </Section>
  );
}
