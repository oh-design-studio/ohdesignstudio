import Container from "@/components/layout/Container";
import Section from "@/components/layout/Section";

export default function AboutIntroSection() {
  return (
    <Section className="bg-white py-16 md:py-24 lg:py-28">
      <Container>
        <div className="max-w-4xl md:ml-12 lg:ml-24">
          <p className="font-display text-2xl sm:text-3xl md:text-5xl font-medium leading-[1] tracking-tight text-neutral-900">
            OH! Design began as a passion project to create meaningful,
            expressive work — growing into a studio where ideas become stories
            and stories become brands.
          </p>
        </div>
      </Container>
    </Section>
  );
}
