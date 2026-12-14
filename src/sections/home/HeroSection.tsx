import Link from "next/link";
import Container from "@/components/layout/Container";
import Section from "@/components/layout/Section";

export default function HeroSection() {
  return (
    <div className="pt-[var(--header-h)]">
      <Section className="bg-[#F8E01F] min-h-[min(calc(100vh-var(--header-h)),700px)] flex items-center py-12 md:py-16 lg:py-16">
        <Container>
          <div className="max-w-6xl">
            <h1 className="font-display text-[clamp(2.15rem,5.1vw,4.75rem)] font-bold leading-[1.06] tracking-[-0.025em] text-black">
              <span className="block sm:whitespace-nowrap">
                We give brands voices
              </span>
              <span className="block sm:whitespace-nowrap">
                that echo, stories that inspire
              </span>
              <span className="block sm:whitespace-nowrap">
                and connections that last.
              </span>
            </h1>

            <p className="mt-7 md:mt-9 max-w-xl text-base md:text-lg leading-relaxed text-black font-normal">
              A branding and design agency in the heart of Mumbai, transforming
              insight into identity, ideas into experience, and strategy into
              lasting impressions. We are driven to define who you are, what
              you stand for and how you show up.
            </p>

            <div className="mt-6 md:mt-8">
              <Link
                href="/about_us"
                className="inline-block text-base md:text-lg font-bold text-black underline underline-offset-4 hover:opacity-70"
              >
                Learn more about us
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}
