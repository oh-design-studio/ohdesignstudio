"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import Container from "@/components/layout/Container";
import Section from "@/components/layout/Section";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const STUDIO_ADDRESS =
  "Makani Centre, 402, 35th Rd, Linking Rd, Bandra West, Mumbai, Maharashtra 400052";
const MAPS_URL = "https://www.google.com/maps/place/OH!+Design+Studio+-+Branding+Agency+in+Mumbai+%7C+Branding+Company+In+India/@19.0652298,72.8354621,779m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3be7c9a168a0fdb7:0x9d1e17ac5ec7946!8m2!3d19.0652298!4d72.8354621!16s%2Fg%2F1q6jj7hh6?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D";
const GOOGLE_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.965945087773!2d72.83288717580601!3d19.065234852309263!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c9a168a0fdb7%3A0x9d1e17ac5ec7946!2sOH*21%20Design%20Studio!5e0!3m2!1sen!2sin!4v1773408732092!5m2!1sen!2sin";

const MOBILE_EMBED_URL =
  "https://www.google.com/maps?q=OH!+Design+Studio+Bandra+West+Mumbai&z=16&output=embed";
export default function ContactMapSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_ADDRESS);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <Section className="bg-white pt-0 md:pt-0 lg:pt-0 pb-16 md:pb-24 lg:pb-28">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-neutral-200 overflow-hidden">
          {/* Left Panel: Studio Details & Actions */}
          <div className="lg:col-span-5 bg-black text-white p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#F8E01F]">
                Mumbai Studio
              </span>

              <h2 className="font-display mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Visit the Studio
              </h2>

              <Separator className="bg-white/15 my-6" />

              <p className="text-sm sm:text-base leading-relaxed text-white/80">
                Drop by our Bandra West studio for brand discovery sessions,
                packaging prototypes, and coffee-table book showcases.
              </p>

              <div className="mt-6 space-y-3 text-xs sm:text-sm">
                <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                  <span className="text-white/50 uppercase tracking-wider text-[11px]">
                    Landmark
                  </span>
                  <span className="text-white font-medium">
                    Off Linking Road
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                  <span className="text-white/50 uppercase tracking-wider text-[11px]">
                    Nearest Transit
                  </span>
                  <span className="text-white font-medium">
                    Khar Rd · Bandra Station
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/50 uppercase tracking-wider text-[11px]">
                    Coordinates
                  </span>
                  <span className="text-white/75 font-mono text-xs">
                    19.0652° N, 72.8329° E
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:flex sm:items-center sm:gap-3">
              <Button
                nativeButton={false}
                render={
                  <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" />
                }
                className="h-10 w-full sm:w-auto px-3 sm:px-5 border-0 rounded-none bg-[#F8E01F] text-black hover:bg-[#e5cd12] text-[11px] sm:text-xs font-bold uppercase tracking-wider"
              >
                <span>Open in Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={2} />
              </Button>

              <Button
                type="button"
                variant="outline"
                onClick={handleCopy}
                className="h-10 w-full sm:w-auto px-3 sm:px-4 rounded-none border-white/25 bg-transparent text-white hover:bg-white/10 hover:text-white text-[11px] sm:text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#F8E01F]" strokeWidth={2} />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={2} />
                    <span>Copy Address</span>
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Right Panel: Map */}
          <div className="relative lg:col-span-7 w-full h-[360px] sm:h-[420px] lg:h-auto lg:min-h-[480px] overflow-hidden bg-neutral-100">
            {/* Mobile / tablet */}
            <iframe
              key="mobile-map"
              title="OH! Design Studio Location Map"
              src={MOBILE_EMBED_URL}
              className="absolute inset-0 h-full w-full border-0 lg:hidden"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />

            {/* Desktop (cropped) */}
            <iframe
              title="OH! Design Studio Location Map"
              src={GOOGLE_EMBED_URL}
              className="absolute left-0 top-[-205px] hidden h-[740px] w-full border-0 lg:block"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}
