import Image from "next/image";
import Container from "@/components/layout/Container";
import { Separator } from "@/components/ui/separator";

export default function ContactHeroSection() {
  return (
    <div className="pt-[var(--header-h)]">
      <section className="relative w-full h-[min(calc(100vh-var(--header-h)),700px)] min-h-[480px] flex items-end pb-10 md:pb-14 overflow-hidden bg-neutral-900">
        {/* Background Image */}
        <Image
          src="/images/contact/office.webp"
          alt="OH! Design Studio office wall showcasing design work"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Readability Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/25 to-transparent" />

        {/* Hero Heading */}
        <Container className="relative z-10">
          <Separator className="bg-white/30 mb-5 md:mb-6" />
          <h1 className="font-display text-white text-5xl sm:text-6xl md:text-8xl font-bold tracking-tight leading-none">
            Contact
          </h1>
        </Container>
      </section>
    </div>
  );
}
