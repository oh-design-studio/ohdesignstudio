import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Section from "@/components/layout/Section";
import { portfolioImage } from "@/lib/images";

interface BentoProject {
  id: string;
  title: string;
  subtitle: string;
  slug: string;
  image: string;
}

const PROJECTS: BentoProject[] = [
  {
    id: "01",
    title: "Punjab Sind",
    subtitle: "Packaging",
    slug: "/portfolio/punjab-sind-1",
    image: "img_69c2349d63c77.webp",
  },
  {
    id: "02",
    title: "Taj Aguada",
    subtitle: "Publication",
    slug: "/portfolio/taj-aguada-1",
    image: "img_69b6b098f2488.webp",
  },
  {
    id: "03",
    title: "The Leela",
    subtitle: "Hospitality",
    slug: "/portfolio/the-leela-1",
    image: "img_69b6affd47267.webp",
  },
  {
    id: "04",
    title: "Duraroof",
    subtitle: "Space Design",
    slug: "/portfolio/duraroof-1",
    image: "img_69b6aebca4164.webp",
  },
  {
    id: "05",
    title: "Mast Masala",
    subtitle: "Packaging",
    slug: "/portfolio/mast-masala-1",
    image: "img_69b6abfcea050.webp",
  },
  {
    id: "06",
    title: "Clap",
    subtitle: "Packaging Design",
    slug: "/portfolio/clap",
    image: "img_69a407f6a5551.webp",
  },
  {
    id: "07",
    title: "Kissht",
    subtitle: "Branding",
    slug: "/portfolio/kissht",
    image: "img_6993e297ccab3.webp",
  },
  {
    id: "08",
    title: "Niton",
    subtitle: "Brochure",
    slug: "/portfolio/niton",
    image: "img_6992a3650cc79.webp",
  },
  {
    id: "09",
    title: "Mother Earth",
    subtitle: "Cosmetic Packaging",
    slug: "/portfolio/mother-earth",
    image: "img_699da0ebd3596.webp",
  },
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
      className={`group relative block w-full overflow-hidden bg-neutral-900 ${className}`}
    >
      {/* Project Image */}
      <Image
        src={portfolioImage(project.image)}
        alt={project.title}
        fill
        sizes={
          large
            ? "(max-width: 768px) 100vw, 66vw"
            : "(max-width: 768px) 100vw, 33vw"
        }
        className="object-cover"
      />

      {/* Readability Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/15 to-black/60" />

      {/* Card Labels */}
      <div
        className={`relative z-10 h-full w-full flex flex-col justify-between ${
          large ? "p-8 md:p-10" : "p-6"
        }`}
      >
        <div>
          <h3
            className={`font-display font-bold text-white ${
              large ? "text-3xl md:text-4xl" : "text-xl md:text-2xl"
            }`}
          >
            {project.title}
          </h3>
          <p
            className={`text-white/80 mt-1 ${
              large ? "text-base md:text-lg" : "text-sm"
            }`}
          >
            {project.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2 text-white">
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
