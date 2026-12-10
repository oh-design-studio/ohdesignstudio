import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Section from "@/components/layout/Section";

interface BentoProject {
  id: string;
  title: string;
  subtitle: string;
  slug: string;
}

const PROJECTS: BentoProject[] = [
  { id: "01", title: "Project 01", subtitle: "Brand Identity", slug: "/portfolio" },
  { id: "02", title: "Project 02", subtitle: "Hospitality Branding", slug: "/portfolio" },
  { id: "03", title: "Project 03", subtitle: "Interior & Space", slug: "/portfolio" },
  { id: "04", title: "Project 04", subtitle: "Environmental Graphics", slug: "/portfolio" },
  { id: "05", title: "Project 05", subtitle: "Food Packaging", slug: "/portfolio" },
  { id: "06", title: "Project 06", subtitle: "Beverage Packaging", slug: "/portfolio" },
  { id: "07", title: "Project 07", subtitle: "Campaign & Outdoor", slug: "/portfolio" },
  { id: "08", title: "Project 08", subtitle: "Print & Foil Emboss", slug: "/portfolio" },
  { id: "09", title: "Mother Earth", subtitle: "Cosmetic Packaging", slug: "/portfolio" },
];

function BentoCard({
  project,
  className = "",
  large = false,
}: {
  project: BentoProject;
  className?: string;
  large?: boolean;
}) {
  return (
    <Link
      href={project.slug}
      className={`group relative block w-full overflow-hidden bg-neutral-200 ${className}`}
    >
      {/* Placeholder Surface */}
      <div className="absolute inset-0 bg-gradient-to-br from-neutral-200 via-neutral-300 to-neutral-400" />

      {/* Card Labels */}
      <div
        className={`relative z-10 h-full w-full flex flex-col justify-between ${
          large ? "p-8 md:p-10" : "p-6"
        }`}
      >
        <div>
          <h3
            className={`font-display font-bold text-neutral-900 ${
              large ? "text-3xl md:text-4xl" : "text-xl md:text-2xl"
            }`}
          >
            {project.title}
          </h3>
          <p
            className={`text-neutral-700 mt-1 ${
              large ? "text-base md:text-lg" : "text-sm"
            }`}
          >
            {project.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2 text-neutral-900">
          <span className="text-xs font-bold uppercase tracking-widest">
            {large ? "View Work" : "View"}
          </span>
          <ArrowRight className="w-4 h-4" strokeWidth={2} />
        </div>
      </div>
    </Link>
  );
}

export default function PortfolioBentoSection() {
  const row1 = PROJECTS.slice(0, 3);
  const row2Big = PROJECTS[3];
  const row2Small = PROJECTS.slice(4, 6);
  const row3Small = PROJECTS.slice(6, 8);
  const row3Big = PROJECTS[8];

  return (
    <Section className="bg-white py-6 md:py-10">
      <div className="mx-auto w-full max-w-[1920px] px-2 md:px-4">
        <div className="flex flex-col gap-2">
          {/* ROW 1: 3 Equal Columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            {row1.map((project) => (
              <BentoCard
                key={project.id}
                project={project}
                className="aspect-[4/3]"
              />
            ))}
          </div>

          {/* ROW 2: Big Left (2 cols) + 2 Stacked Right (1 col) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            <BentoCard
              project={row2Big}
              large
              className="md:col-span-2 aspect-[4/3] md:aspect-auto md:h-full min-h-[320px]"
            />
            <div className="md:col-span-1 flex flex-col gap-2">
              {row2Small.map((project) => (
                <BentoCard
                  key={project.id}
                  project={project}
                  className="aspect-[4/3]"
                />
              ))}
            </div>
          </div>

          {/* ROW 3: 2 Stacked Left (1 col) + Big Right (2 cols) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            <div className="md:col-span-1 flex flex-col gap-2">
              {row3Small.map((project) => (
                <BentoCard
                  key={project.id}
                  project={project}
                  className="aspect-[4/3]"
                />
              ))}
            </div>
            <BentoCard
              project={row3Big}
              large
              className="md:col-span-2 aspect-[4/3] md:aspect-auto md:h-full min-h-[320px]"
            />
          </div>
        </div>
      </div>
    </Section>
  );
}
