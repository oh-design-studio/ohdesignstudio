import Link from "next/link";
import Container from "@/components/layout/Container";
import Section from "@/components/layout/Section";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function AboutCtaSection() {
  return (
    <Section className="bg-white pt-0 md:pt-0 lg:pt-0 pb-16 md:pb-24 lg:pb-28">
      <Container>
        <div className="md:mx-12 lg:mx-24">
          <Separator className="bg-neutral-200 mb-14 md:mb-20" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-end">
            {/* Left */}
            <div>
              <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl leading-[1.1] tracking-tight text-black mb-8">
                Have a Project
                <br />
                in Mind?
              </h2>

              <div className="flex flex-wrap items-center gap-8">
                <Button
                  variant="link"
                  nativeButton={false}
                  render={<Link href="/contact" />}
                  className="h-auto px-0 pt-0 pb-1 text-xs md:text-sm font-bold uppercase tracking-wider text-black border-0 border-b border-b-black rounded-none hover:no-underline hover:text-neutral-600 hover:border-b-neutral-600"
                >
                  Contact Us
                </Button>

                <Button
                  variant="link"
                  nativeButton={false}
                  render={<Link href="/portfolio" />}
                  className="h-auto px-0 pt-0 pb-1 text-xs md:text-sm font-bold uppercase tracking-wider text-black border-0 border-b border-b-black rounded-none hover:no-underline hover:text-neutral-600 hover:border-b-neutral-600"
                >
                  View Work
                </Button>
              </div>
            </div>

            {/* Right */}
            <div className="flex md:justify-end">
              <p className="text-lg md:text-2xl text-neutral-500 font-medium max-w-md md:text-right leading-snug">
                We’d love to collaborate and bring your vision to life.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
