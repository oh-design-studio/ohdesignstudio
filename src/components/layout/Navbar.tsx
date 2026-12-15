"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import Container from "@/components/layout/Container";

interface NavChild {
  num: string;
  label: string;
  href: string;
  image: string;
  caption: string;
}

interface NavItem {
  label: string;
  href: string;
  defaultPreviewCaption?: string;
  defaultPreviewImage?: string;
  children?: NavChild[];
}

const NAV_LINKS: NavItem[] = [
  { label: "HOME", href: "/" },
  { label: "ABOUT", href: "/about_us" },
  {
    label: "WORKS",
    href: "/portfolio",
    defaultPreviewCaption: "RECENT WORKS",
    defaultPreviewImage: "/images/homepage/packaging.webp",
    children: [
      {
        num: "01",
        label: "BRANDING",
        href: "/portfolio#branding",
        image: "/images/homepage/branding.webp",
        caption: "BRAND IDENTITY",
      },
      {
        num: "02",
        label: "PACKAGING",
        href: "/portfolio#packaging",
        image: "/images/homepage/packaging.webp",
        caption: "RECENT WORKS",
      },
      {
        num: "03",
        label: "ENVIRONMENTAL",
        href: "/portfolio#environmental",
        image: "/images/homepage/space-design.webp",
        caption: "SPATIAL DESIGN",
      },
    ],
  },
  { label: "BLOGS", href: "/blog" },
  {
    label: "SERVICES",
    href: "/services",
    defaultPreviewCaption: "SERVICES ARCHIVE",
    defaultPreviewImage: "/images/homepage/packaging.webp",
    children: [
      {
        num: "01",
        label: "GRAPHIC DESIGN",
        href: "/graphic-design-company-india",
        image: "/images/homepage/branding.webp",
        caption: "GRAPHIC DESIGN",
      },
      {
        num: "02",
        label: "SOCIAL MEDIA MARKETING",
        href: "/social-media-marketing-agency",
        image: "/images/homepage/digital.webp",
        caption: "SOCIAL MEDIA",
      },
      {
        num: "03",
        label: "COFFEE TABLE BOOK",
        href: "/coffee-table-book-designers",
        image: "/images/homepage/2.webp",
        caption: "PUBLICATION",
      },
      {
        num: "04",
        label: "BROCHURE DESIGN",
        href: "/brochure-design",
        image: "/images/homepage/3.webp",
        caption: "BROCHURE DESIGN",
      },
      {
        num: "05",
        label: "CORPORATE LOGO DESIGN",
        href: "/brand-logo-design",
        image: "/images/homepage/1.webp",
        caption: "LOGO DESIGN",
      },
      {
        num: "06",
        label: "BRAND IDENTITY DESIGN",
        href: "/brand-identity-design",
        image: "/images/homepage/branding.webp",
        caption: "BRAND IDENTITY",
      },
      {
        num: "07",
        label: "ENVIRONMENTAL GRAPHICS",
        href: "/environmental-graphics-space-branding",
        image: "/images/homepage/space-design.webp",
        caption: "SPATIAL DESIGN",
      },
      {
        num: "08",
        label: "PACKAGING DESIGN",
        href: "/packaging-design-company-india",
        image: "/images/homepage/packaging.webp",
        caption: "PACKAGING DESIGN",
      },
      {
        num: "09",
        label: "SEARCH ENGINE OPTIMIZATION",
        href: "/seo-services-mumbai",
        image: "/images/homepage/digital.webp",
        caption: "SEO SERVICES",
      },
    ],
  },
  { label: "CONTACT US", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);
  const [hoveredChild, setHoveredChild] = useState<NavChild | null>(null);

  const closeMenu = () => {
    setIsOpen(false);
    setOpenSubmenu(null);
    setHoveredChild(null);
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeMenu();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 h-[var(--header-h)] bg-white border-b-4 border-[var(--color-accent)] shadow-sm">
        <Container className="h-full flex items-center justify-between">
          <Link href="/" title="OH! Design Studio" className="flex items-center">
            <Image
              src="/images/logo/oh-design-studio-logo.webp"
              alt="OH! Design Studio"
              width={240}
              height={44}
              priority
              className="h-9 md:h-10 w-auto object-contain"
            />
          </Link>

          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={isOpen}
            aria-controls="nav-overlay"
            className="p-2 text-black hover:opacity-70 cursor-pointer"
          >
            <Menu className="w-6 h-6 md:w-7 md:h-7" strokeWidth={2} />
          </button>
        </Container>
      </header>

      {isOpen && (
        <div
          id="nav-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-[60] bg-[#FCF0D6] text-[#262626] flex"
        >
          <div className="w-full h-full grid grid-rows-[1fr_auto_1fr] px-6 py-6 sm:px-10 sm:py-8 overflow-y-auto">
            {/* Top Right Close Icon */}
            <div className="flex items-start justify-end">
              <button
                type="button"
                onClick={closeMenu}
                aria-label="Close navigation menu"
                className="p-2 text-[#262626] hover:opacity-60 cursor-pointer"
              >
                <X className="w-7 h-7 md:w-8 md:h-8" strokeWidth={1.75} />
              </button>
            </div>

            {/* Centered Navigation Links */}
            <div className="flex items-center justify-center py-4">
              <nav
                aria-label="Main navigation"
                className="relative flex items-center"
                onMouseLeave={() => {
                  if (window.matchMedia("(min-width: 768px) and (hover: hover)").matches) {
                    setOpenSubmenu(null);
                    setHoveredChild(null);
                  }
                }}
              >
                <ul className="flex flex-col items-center text-center gap-0">
                  {NAV_LINKS.map((item) => {
                    const hasChildren = Boolean(item.children?.length);
                    const isSubmenuOpen = openSubmenu === item.label;

                    if (!hasChildren) {
                      return (
                        <li
                          key={item.href}
                          onMouseEnter={() => {
                            if (window.matchMedia("(min-width: 768px) and (hover: hover)").matches) {
                              setOpenSubmenu(null);
                              setHoveredChild(null);
                            }
                          }}
                        >
                          <Link
                            href={item.href}
                            onClick={closeMenu}
                            className="font-nav inline-block text-[3.65rem] sm:text-[4.25rem] md:text-[4.5rem] font-normal uppercase tracking-[-0.02em] leading-[0.94] whitespace-nowrap text-[#262626] hover:opacity-60"
                          >
                            {item.label}
                          </Link>
                        </li>
                      );
                    }

                    return (
                      <li
                        key={item.href}
                        className="relative flex flex-col items-center"
                        onMouseEnter={() => {
                          if (window.matchMedia("(min-width: 768px) and (hover: hover)").matches) {
                            setOpenSubmenu(item.label);
                            setHoveredChild(null);
                          }
                        }}
                      >
                        {/* Mobile: tap text to toggle inline drawer */}
                        <button
                          type="button"
                          onClick={() =>
                            setOpenSubmenu(isSubmenuOpen ? null : item.label)
                          }
                          aria-expanded={isSubmenuOpen}
                          className={`md:hidden font-nav inline-block text-[3.65rem] sm:text-[4.25rem] font-normal uppercase tracking-[-0.02em] leading-[0.94] whitespace-nowrap cursor-pointer ${
                            isSubmenuOpen
                              ? "opacity-55"
                              : "text-[#262626] hover:opacity-55"
                          }`}
                        >
                          {item.label}
                        </button>

                        {/* Desktop: hover for right panel, click to navigate */}
                        <Link
                          href={item.href}
                          onClick={closeMenu}
                          className={`hidden md:inline-block font-nav text-[4.5rem] font-normal uppercase tracking-[-0.02em] leading-[0.94] whitespace-nowrap ${
                            isSubmenuOpen
                              ? "opacity-55"
                              : "text-[#262626] hover:opacity-55"
                          }`}
                        >
                          {item.label}
                        </Link>

                        {/* Mobile Centered Inline Accordion (static, single-open) */}
                        {isSubmenuOpen && (
                          <ul className="md:hidden w-[280px] sm:w-[320px] my-3.5 border-t border-b border-[#262626]/25 divide-y divide-[#262626]/10 text-left">
                            {item.children!.map((child) => (
                              <li key={child.href}>
                                <Link
                                  href={child.href}
                                  onClick={closeMenu}
                                  className="flex items-center gap-4 py-2 text-xs font-medium uppercase tracking-[0.12em] text-[#262626] hover:opacity-60"
                                >
                                  <span className="text-[10px] font-normal tracking-normal text-[#262626]/45 w-4 shrink-0">
                                    {child.num}
                                  </span>
                                  <span>{child.label}</span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    );
                  })}
                </ul>

                {/* Desktop Right-Side Editorial Submenu & Preview Card */}
                {(() => {
                  const activeItem = NAV_LINKS.find(
                    (item) => item.label === openSubmenu && item.children?.length
                  );
                  if (!activeItem?.children) return null;
                  const isDense = activeItem.children.length > 5;
                  const previewImage =
                    hoveredChild?.image ??
                    activeItem.defaultPreviewImage ??
                    activeItem.children[0].image;
                  const previewTitle = hoveredChild
                    ? hoveredChild.label
                    : "PROJECT ARCHIVE";
                  const previewCaption =
                    hoveredChild?.caption ??
                    activeItem.defaultPreviewCaption ??
                    activeItem.children[0].caption;
                  const previewHref = hoveredChild?.href ?? activeItem.href;

                  return (
                    <div className="hidden md:block absolute left-full top-1/2 -translate-y-1/2 pl-10 lg:pl-14 z-20">
                      <div className={isDense ? "w-[300px] lg:w-[340px]" : "w-[270px] lg:w-[300px]"}>
                        <ul className="border-t border-[#262626]/20">
                          {activeItem.children.map((child) => (
                            <li
                              key={child.href}
                              onMouseEnter={() => setHoveredChild(child)}
                              className="border-b border-[#262626]/20"
                            >
                              <Link
                                href={child.href}
                                onClick={closeMenu}
                                className={`flex items-center gap-4 uppercase text-[#262626] hover:opacity-60 whitespace-nowrap ${
                                  isDense
                                    ? "py-1.5 text-xs lg:text-[13px] font-medium tracking-[0.12em]"
                                    : "py-3 text-sm lg:text-base font-medium tracking-[0.16em]"
                                }`}
                              >
                                <span className="text-[11px] font-normal tracking-normal text-[#262626]/50 w-5 shrink-0">
                                  {child.num}
                                </span>
                                <span>{child.label}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>

                        {/* Preview Card */}
                        <Link
                          href={previewHref}
                          onClick={closeMenu}
                          className="mt-4 block bg-white p-2 rounded-md shadow-sm border border-[#262626]/10"
                        >
                          <div className="grid grid-cols-12 h-28 overflow-hidden bg-[#F7F1E5]">
                            <div className="col-span-5 p-3 flex flex-col justify-between text-left">
                              <span className="text-[8px] uppercase tracking-widest text-[#262626]/60">
                                STUDIO /
                              </span>
                              <div>
                                <p className="text-xs font-bold leading-tight uppercase text-[#262626]">
                                  {previewTitle}
                                </p>
                              </div>
                              <span className="text-[8px] uppercase tracking-widest text-[#262626]/55">
                                RECENT WORKS
                              </span>
                            </div>
                            <div className="col-span-7 relative h-full">
                              <Image
                                src={previewImage}
                                alt={previewTitle}
                                fill
                                sizes="180px"
                                className="object-cover"
                              />
                            </div>
                          </div>
                          <div className="pt-2 px-1 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.1em] text-[#262626]">
                            <span>PROJECT PREVIEW / {previewCaption}</span>
                          </div>
                        </Link>
                      </div>
                    </div>
                  );
                })()}
              </nav>
            </div>

            {/* Bottom Corner Meta & Contact */}
            <div className="self-end w-full flex flex-wrap items-end justify-between gap-4 text-sm sm:text-base font-medium text-[#262626]">
              <span>2026</span>

              <div className="flex flex-col items-end text-right gap-3">
                <div className="flex items-center gap-3">
                  <a
                    href="https://www.instagram.com/oh.design.studio/"
                    aria-label="Instagram"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:opacity-70"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="#262626"
                      className="w-7 h-7 sm:w-8 sm:h-8"
                      viewBox="-143 145 512 512"
                    >
                      <g>
                        <path d="M183,401c0,38.6-31.4,70-70,70c-38.6,0-70-31.4-70-70c0-9.3,1.9-18.2,5.2-26.3H10v104.8C10,493,21,504,34.5,504h157c13.5,0,24.5-11,24.5-24.5V374.7h-38.2C181.2,382.8,183,391.7,183,401z" />
                        <polygon points="211.4,345.9 211.4,308.1 211.4,302.5 205.8,302.5 168,302.6 168.2,346" />
                        <path d="M113,446c24.8,0,45.1-20.2,45.1-45.1c0-9.8-3.2-18.9-8.5-26.3c-8.2-11.3-21.5-18.8-36.5-18.8s-28.3,7.4-36.5,18.8c-5.3,7.4-8.5,16.5-8.5,26.3C68,425.8,88.2,446,113,446z" />
                        <path d="M-143,145v512h512V145H-143z M241,374.7v104.8c0,27.3-22.2,49.5-49.5,49.5h-157C7.2,529-15,506.8-15,479.5V374.7v-52.3c0-27.3,22.2-49.5,49.5-49.5h157c27.3,0,49.5,22.2,49.5,49.5V374.7z" />
                      </g>
                    </svg>
                  </a>

                  <a
                    href="https://www.linkedin.com/company/oh-design-studio/"
                    aria-label="LinkedIn"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:opacity-70"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="#262626"
                      className="w-7 h-7 sm:w-8 sm:h-8"
                      viewBox="0 0 32 32"
                    >
                      <g>
                        <path d="M17.303,14.365c0.012-0.015,0.023-0.031,0.031-0.048v0.048H17.303z M32,0v32H0V0H32L32,0z M9.925,12.285H5.153v14.354h4.772V12.285z M10.237,7.847c-0.03-1.41-1.035-2.482-2.668-2.482c-1.631,0-2.698,1.072-2.698,2.482c0,1.375,1.035,2.479,2.636,2.479h0.031C9.202,10.326,10.237,9.222,10.237,7.847z M27.129,18.408c0-4.408-2.355-6.459-5.494-6.459c-2.531,0-3.664,1.391-4.301,2.368v-2.032h-4.77c0.061,1.346,0,14.354,0,14.354h4.77v-8.016c0-0.434,0.031-0.855,0.157-1.164c0.346-0.854,1.132-1.746,2.448-1.746c1.729,0,2.418,1.314,2.418,3.246v7.68h4.771L27.129,18.408L27.129,18.408z" />
                      </g>
                    </svg>
                  </a>

                  <a
                    href="https://x.com/ohdesignstudio"
                    aria-label="Twitter"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:opacity-70"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="#262626"
                      className="w-7 h-7 sm:w-8 sm:h-8"
                      viewBox="-143 145 512 512"
                    >
                      <path d="M-143,145v512h512V145H-143z M215.2,361.2c0.1,2.2,0.1,4.5,0.1,6.8c0,69.5-52.9,149.7-149.7,149.7c-29.7,0-57.4-8.7-80.6-23.6c4.1,0.5,8.3,0.7,12.6,0.7c24.6,0,47.3-8.4,65.3-22.5c-23-0.4-42.5-15.6-49.1-36.5c3.2,0.6,6.5,0.9,9.9,0.9c4.8,0,9.5-0.6,13.9-1.9C13.5,430-4.6,408.7-4.6,383.2v-0.6c7.1,3.9,15.2,6.3,23.8,6.6c-14.1-9.4-23.4-25.6-23.4-43.8c0-9.6,2.6-18.7,7.1-26.5c26,31.9,64.7,52.8,108.4,55c-0.9-3.8-1.4-7.8-1.4-12c0-29,23.6-52.6,52.6-52.6c15.1,0,28.8,6.4,38.4,16.6c12-2.4,23.2-6.7,33.4-12.8c-3.9,12.3-12.3,22.6-23.1,29.1c10.6-1.3,20.8-4.1,30.2-8.3C234.4,344.5,225.5,353.7,215.2,361.2z" />
                    </svg>
                  </a>

                  <a
                    href="https://www.behance.net/ohdesignstudio"
                    aria-label="Behance"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:opacity-70"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="#262626"
                      className="w-7 h-7 sm:w-8 sm:h-8"
                      viewBox="0 0 512 512"
                    >
                      <g>
                        <path d="M214.3,266.1c-3.8-1.7-9-2.6-15.8-2.7h-39v42.2H198c6.9,0,12.2-0.9,16-2.8c7-3.5,10.4-10,10.4-19.7C224.4,274.9,221,269.2,214.3,266.1z" />
                        <path d="M344.1,244.5c-4.9-4.2-11-6.3-18.2-6.3c-7.8,0-13.9,2.2-18.3,6.7c-4.3,4.5-7,10.5-8.2,18.1h52.7C351.7,254.9,348.9,248.8,344.1,244.5z" />
                        <path d="M214.8,233.3c4.3-2.6,6.4-7.3,6.4-13.9c0-7.4-2.8-12.2-8.5-14.6c-4.9-1.6-11.1-2.5-18.7-2.5h-34.4v34.9H198C204.9,237.3,210.4,236,214.8,233.3z" />
                        <path d="M0,0v512h512V0L0,0L0,0z M291.6,182.3h67.8V202h-67.8L291.6,182.3L291.6,182.3z M250.7,310.6c-3,4.9-6.7,9.1-11.2,12.4c-5,3.9-11,6.5-17.9,8c-6.9,1.4-14.3,2.1-22.4,2.1H128V174.9h76.5c19.3,0.3,33,5.9,41,16.9c4.8,6.7,7.2,14.8,7.2,24.2c0,9.6-2.4,17.4-7.3,23.3c-2.7,3.3-6.8,6.3-12.1,9c8.1,3,14.2,7.6,18.3,14s6.2,14.1,6.2,23.2C257.8,294.7,255.4,303.1,250.7,310.6z M384,283.2h-85.2c0.5,11.7,4.5,20,12.2,24.7c4.7,2.9,10.3,4.4,16.9,4.4c6.9,0,12.6-1.8,17-5.4c2.4-1.9,4.5-4.6,6.3-8.1h31.2c-0.8,6.9-4.6,14-11.3,21.2c-10.5,11.4-25.1,17.1-44,17.1c-15.6,0-29.3-4.8-41.2-14.4c-11.9-9.6-17.9-25.2-17.9-46.8c0-20.3,5.4-35.8,16.1-46.6c10.8-10.8,24.7-16.2,41.8-16.2c10.2,0,19.4,1.8,27.5,5.5c8.2,3.6,14.9,9.4,20.2,17.3c4.8,6.9,7.9,15,9.3,24.2C383.8,265.4,384.1,273.1,384,283.2z" />
                      </g>
                    </svg>
                  </a>
                </div>

                <a
                  href="mailto:letstalk@ohdesignstudio.com"
                  className="hover:underline"
                >
                  letstalk@ohdesignstudio.com
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
