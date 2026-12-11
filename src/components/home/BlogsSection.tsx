"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Container from "@/components/layout/Container";
import Section from "@/components/layout/Section";
import { blogImage } from "@/lib/images";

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
    title:
      "Top Branding and Digital Marketing Agencies in India: 10 Creative Partners Transforming Modern Brands",
    excerpt:
      "In today's highly competitive business landscape, building a successful brand requires much more than an attractive logo...",
    slug: "/blog/top-branding-and-digital-marketing-agencies-in-india",
    image: "2026/12/blog-40-optimized.webp",
  },
  {
    id: "2",
    title:
      "India's Top 10 Social Media Marketing Agencies in 2026: The Ultimate Guide for Growing Brands",
    excerpt:
      "Looking for the best social media marketing agencies in India? Compare 10 leading agencies, their services, strengths...",
    slug: "/blog/top-10-social-media-marketing-agencies-in-india",
    image: "2026/10/blog-34-optimized.webp",
  },
  {
    id: "3",
    title:
      "Beyond the Box: The Ultimate Guide to Sweet Box Packaging Design That Sells",
    excerpt:
      "Explore Sweet Box Packaging Design ideas, trends and strategies for creating premium, functional and memorable mithai...",
    slug: "/blog/sweet-box-packaging-design",
    image: "2026/09/blog-01-optimized-2.webp",
  },
  {
    id: "4",
    title:
      "Beyond Brochures: The Best Catalogue Design Ideas to Transform Product Presentation",
    excerpt:
      "Explore the best catalogue design ideas for modern brands, from creative layouts and photography to digital features...",
    slug: "/blog/best-catalogue-design",
    image: "2026/08/blog-26-2-optimized.webp",
  },
  {
    id: "5",
    title:
      "Best Branding Agencies in Mumbai: The Creative Minds Shaping India's Most Memorable Brands",
    excerpt:
      "In today's highly competitive business environment, branding has become much more than designing a logo or choosing a...",
    slug: "/blog/branding-agencies-in-mumbai",
    image: "2026/07/blog-banner-04.jpg-optimized.webp",
  },
  {
    id: "6",
    title:
      "Beyond the Bottle: How Beverage Packaging Design Shapes Modern Drink Brands",
    excerpt:
      "In today's crowded beverage market, great taste alone cannot build a successful brand. Consumers face countless options...",
    slug: "/blog/beverage-packaging-design",
    image: "2026/07/blog-19-banner.jpg-optimized.webp",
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
                {/* Blog Cover */}
                <div className="relative w-full h-[220px] bg-neutral-200 flex items-center justify-center text-xs font-medium text-neutral-500 overflow-hidden">
                  {post.image ? (
                    <Image
                      src={blogImage(post.image)}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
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
