import Container from "@/components/layout/Container";
import Section from "@/components/layout/Section";

interface StatItem {
  eyebrow: string;
  value: string;
  label: string;
  description: string;
}

const STATS: StatItem[] = [
  {
    eyebrow: "Designed",
    value: "300+",
    label: "Logos",
    description:
      "We partner with brands across sectors to craft distinctive visual identities that leave a lasting impression.",
  },
  {
    eyebrow: "Collaborated with",
    value: "150+",
    label: "Brands",
    description:
      "From emerging ventures to enduring enterprises, we refine brands with clarity and quiet distinction.",
  },
  {
    eyebrow: "Served",
    value: "13+",
    label: "Countries",
    description:
      "We strengthen brands through precise strategy and elevated communication that builds resonance and reach.",
  },
];

export default function StatsSection() {
  return (
    <Section className="bg-black text-white min-h-[min(calc(100vh-var(--header-h)),700px)] flex items-center py-16 md:py-24">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {STATS.map((item) => (
            <div key={item.label} className="flex flex-col">
              <span className="text-xl md:text-2xl font-normal text-white">
                {item.eyebrow}
              </span>

              <span className="font-display mt-2 text-6xl sm:text-7xl lg:text-[5.25rem] font-bold leading-none tracking-tight text-white">
                {item.value}
              </span>

              <span className="mt-3 text-xl md:text-2xl font-normal text-white">
                {item.label}
              </span>

              <div className="my-6 h-px w-full bg-white/25" />

              <p className="text-sm md:text-base leading-relaxed text-white/75">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
