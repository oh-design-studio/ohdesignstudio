import Container from "@/components/layout/Container";
import Section from "@/components/layout/Section";

export default function AboutManifestoSection() {
  return (
    <Section className="bg-neutral-50 py-16 md:py-24 lg:py-28 overflow-hidden">
      <Container>
        <div className="font-display font-medium uppercase tracking-tighter leading-[0.98] text-4xl sm:text-6xl md:text-8xl lg:text-[8.5rem] xl:text-[10rem] text-neutral-900 flex flex-col gap-y-2 md:gap-y-3">
          <div className="text-left">CLARITY</div>
          <div className="text-right">100% ORIGINAL</div>
          <div className="text-left">DESIGN-LED</div>
          <div className="text-right">
            <span>EMOTION-</span>
            <span className="block">DRIVEN</span>
          </div>
          <div className="text-center">100% HUMAN</div>
        </div>
      </Container>
    </Section>
  );
}
