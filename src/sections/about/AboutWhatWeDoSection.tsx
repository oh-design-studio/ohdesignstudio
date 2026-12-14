import Container from "@/components/layout/Container";
import Section from "@/components/layout/Section";
import { Separator } from "@/components/ui/separator";

export default function AboutWhatWeDoSection() {
  return (
    <Section className="bg-white py-16 md:py-24 lg:py-32">
      <Container>
        <div className="md:mx-12 lg:mx-24">
          <div className="inline-block mb-6">
            <Separator className="bg-black mb-4" />
            <span className="block text-xs font-bold uppercase tracking-widest text-neutral-500">
              Our Services
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-none tracking-tight text-black mb-10 md:mb-12">
            What We Do
          </h2>

          <div className="space-y-8 md:space-y-10 text-xl sm:text-2xl md:text-4xl lg:text-[2.75rem] font-medium leading-[1] tracking-tight text-neutral-900">
            <p>
              We are a strategic branding and design studio based in Mumbai,
              working with organisations across industries to build clear,
              meaningful, and enduring brands. Our work spans brand strategy,
              identity design, communication, and experience, helping brands
              express who they are with confidence and consistency.
            </p>

            <p>
              We partner closely with our clients, listening deeply, thinking
              thoughtfully, and designing with purpose. From shaping new
              identities to refining established ones, we focus on creating
              brands that are relevant, timeless, and grounded in real insight.
            </p>

            <p>
              At the heart of our practice is a belief that good design should
              be simple, honest, and impactful, adding value not just to
              businesses, but to the people and the society.
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
