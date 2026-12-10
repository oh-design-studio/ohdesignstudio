"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Container from "@/components/layout/Container";
import Section from "@/components/layout/Section";

interface BlogCardItem {
  id: string;
  title: string;
  excerpt: string;
  slug: string;
  image?: string;
}

const BLOG_POSTS: BlogCardItem[] = [
  {
    id: "1",
    title: "Office Branding: Bringing The Brand To Life In Workplace",
    excerpt:
      "Office branding: OH! Design Studio weaves branding & inspiration in office space. Internal branding for the team is...",
    slug: "/blog",
  },
  {
    id: "2",
    title: "37 Inspirational Branding Quotes",
    excerpt:
      '"...branding is your fundamental promise of whom you serve, how you make them feel and what’s different about how you del...',
    slug: "/blog",
  },
  {
    id: "3",
    title: "5 Key Elements of Website (Re)design Process for Brand Building",
    excerpt:
      "An introduction of some key elements of website design process with a focus on brand building by using OH! Design Studio...",
    slug: "/blog",
  },
  {
    id: "4",
    title: "How Packaging Design Influences Buying Decisions",
    excerpt:
      "Strategic packaging turns first impressions into lasting brand recall across retail shelves and digital storefronts...",
    slug: "/blog",
  },
  {
    id: "5",
    title: "Designing Coffee Table Books That Tell Brand Stories",
    excerpt:
      "Editorial pacing, tactile paper choices, and archival photography come together to preserve corporate heritage...",
    slug: "/blog",
  },
  {
    id: "6",
    title: "Building Visual Consistency Across Brand Touchpoints",
    excerpt:
      "From brand guidelines to digital campaigns, consistent visual systems build long-term recognition and trust...",
    slug: "/blog",
  },
];

export default function BlogsSection() {
  const [startIndex, setStartIndex] = useState(0);
  const visibleCount = 3;
  const maxStart = Math.max(0, BLOG_POSTS.length - visibleCount);

  const visiblePosts = BLOG_POSTS.slice(startIndex, startIndex + visibleCount);

  const handlePrev = () => {
    setStartIndex((prev) => (prev > 0 ? prev - 1 : maxStart));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev < maxStart ? prev + 1 : 0));
  };

  return (
    <Section className="bg-white text-black py-16 md:py-24">
      <Container>
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-4 pb-4 max-w-3xl">
            <span className="block w-14 md:w-20 h-px bg-black" />
            <span className="text-sm font-semibold text-black">
              Blogs and Insights
            </span>
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-black">
            Blogs
          </h2>
        </div>

        {/* 3-Card Carousel */}
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-7">
            {visiblePosts.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-xl overflow-hidden shadow-[0_5px_20px_rgba(0,0,0,0.08)] flex flex-col"
              >
                {/* Image Placeholder */}
                <div className="w-full h-[220px] bg-neutral-200 flex items-center justify-center text-xs font-medium text-neutral-500">
                  {post.image ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span>Blog Cover Placeholder</span>
                  )}
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-xl font-medium leading-snug text-black mb-2.5">
                      {post.title}
                    </h3>
                    <p className="text-sm text-neutral-600 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>

                  <Link
                    href={post.slug}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-black hover:opacity-70"
                  >
                    <span>Read More</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={2} />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Prev Button */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous blogs"
            className="hidden md:flex absolute top-1/2 -left-3 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 shadow-lg items-center justify-center text-black hover:bg-white cursor-pointer z-10"
          >
            <ChevronLeft className="w-4 h-4" strokeWidth={2} />
          </button>

          {/* Next Button */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next blogs"
            className="hidden md:flex absolute top-1/2 -right-3 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 shadow-lg items-center justify-center text-black hover:bg-white cursor-pointer z-10"
          >
            <ChevronRight className="w-4 h-4" strokeWidth={2} />
          </button>
        </div>
      </Container>
    </Section>
  );
}
