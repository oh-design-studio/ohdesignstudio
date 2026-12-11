import Image from "next/image";
import Container from "@/components/layout/Container";
import Section from "@/components/layout/Section";

interface ClientLogo {
  id: string;
  name: string;
  src: string;
}

const CLIENT_LOGOS: ClientLogo[] = [
  { id: "frame-1", name: "Mahindra", src: "/images/homepage/frame-1.webp" },
  { id: "frame-2", name: "Eris", src: "/images/homepage/frame-2.webp" },
  { id: "frame-3", name: "Taj Luxury Hotels", src: "/images/homepage/frame-3.webp" },
  { id: "frame-4", name: "Tata", src: "/images/homepage/frame-4.webp" },
  { id: "frame-5", name: "SBI", src: "/images/homepage/frame-5.webp" },
  { id: "frame-6", name: "BASF", src: "/images/homepage/frame-6.webp" },
  { id: "frame-7", name: "Zee", src: "/images/homepage/frame-7.webp" },
  { id: "frame-8", name: "Sony", src: "/images/homepage/frame-8.webp" },
  { id: "frame-9", name: "StarPlus", src: "/images/homepage/frame-9.webp" },
  { id: "frame-10", name: "Voltas", src: "/images/homepage/frame-10.webp" },
  { id: "frame-11", name: "Kamla Pasand", src: "/images/homepage/frame-11.webp" },
  { id: "frame-13", name: "Punjab Sind", src: "/images/homepage/frame-13.webp" },
  { id: "frame-14", name: "The Leela", src: "/images/homepage/frame-14.webp" },
  { id: "frame-15", name: "Welspun", src: "/images/homepage/frame-15.webp" },
  { id: "frame-16", name: "Balaji", src: "/images/homepage/frame-16.webp" },
  { id: "frame-17", name: "Universal", src: "/images/homepage/frame-17.webp" },
  { id: "frame-18", name: "Channel V", src: "/images/homepage/frame-18.webp" },
  { id: "frame-19", name: "MTV", src: "/images/homepage/frame-19.webp" },
  { id: "frame-20", name: "Client 20", src: "/images/homepage/frame-20.webp" },
  { id: "frame-21", name: "Manish Malhotra", src: "/images/homepage/frame-21.webp" },
  { id: "frame-22", name: "Indian Railways", src: "/images/homepage/frame-22.webp" },
  { id: "frame-23", name: "ZZ Architects", src: "/images/homepage/frame-23.webp" },
  { id: "frame-24", name: "Kailash Parbat", src: "/images/homepage/frame-24.webp" },
  { id: "frame-25", name: "Bennett University", src: "/images/homepage/frame-25.webp" },
  { id: "frame-26", name: "S.P. Jain School of Global Management", src: "/images/homepage/frame-26.webp" },
  { id: "frame-27", name: "Purnartha", src: "/images/homepage/frame-27.webp" },
  { id: "frame-28", name: "Client 28", src: "/images/homepage/frame-28.webp" },
  { id: "frame-29", name: "Emami", src: "/images/homepage/frame-29.webp" },
  { id: "frame-30", name: "RPG", src: "/images/homepage/frame-30.webp" },
  { id: "frame-31", name: "C. Bhogilal", src: "/images/homepage/frame-31.webp" },
  { id: "frame-32", name: "Amicus Capital Partners", src: "/images/homepage/frame-32.webp" },
  { id: "frame-33", name: "Padams", src: "/images/homepage/frame-33.webp" },
  { id: "frame-34", name: "Godrej", src: "/images/homepage/frame-34.webp" },
  { id: "frame-35", name: "Duraroof", src: "/images/homepage/frame-35.webp" },
  { id: "frame-36", name: "Insolare", src: "/images/homepage/frame-36.webp" },
  { id: "frame-37", name: "Kissht", src: "/images/homepage/frame-37.webp" },
  { id: "frame-38", name: "Forbes", src: "/images/homepage/frame-38.webp" },
  { id: "frame-39", name: "Tata Housing", src: "/images/homepage/frame-39.webp" },
  { id: "frame-40", name: "Gear", src: "/images/homepage/frame-40.webp" },
  { id: "frame-41", name: "Lok Capital", src: "/images/homepage/frame-41.webp" },
  { id: "frame-42", name: "Lotus Developers", src: "/images/homepage/frame-42.webp" },
  { id: "frame-43", name: "Mantri", src: "/images/homepage/frame-43.webp" },
  { id: "frame-44", name: "QNB", src: "/images/homepage/frame-44.webp" },
  { id: "frame-45", name: "Red Lorry", src: "/images/homepage/frame-45.webp" },
  { id: "frame-46", name: "BookMyShow", src: "/images/homepage/frame-46.webp" },
  { id: "frame-47", name: "Rotex", src: "/images/homepage/frame-47.webp" },
  { id: "frame-48", name: "Shrimad Rajchandra Hospital and Research Centre", src: "/images/homepage/frame-48.webp" },
  { id: "frame-49", name: "UNICEF", src: "/images/homepage/frame-49.webp" },
  { id: "frame-50", name: "Mast", src: "/images/homepage/frame-50.webp" },
  { id: "frame-51", name: "Cipla", src: "/images/homepage/frame-51.webp" },
  { id: "frame-52", name: "Infineon", src: "/images/homepage/frame-52.webp" },
  { id: "frame-53", name: "ITC", src: "/images/homepage/frame-53.webp" },
  { id: "frame-54", name: "Yes Bank", src: "/images/homepage/frame-54.webp" },
  { id: "frame-55", name: "Nobu", src: "/images/homepage/frame-55.webp" },
  { id: "frame-56", name: "Architectural Digest", src: "/images/homepage/frame-56.webp" },
  { id: "frame-57", name: "The Great Eastern Shipping Co Ltd", src: "/images/homepage/frame-57.webp" },
  { id: "frame-58", name: "Niton", src: "/images/homepage/frame-58.webp" },
  { id: "frame-59", name: "Vimta", src: "/images/homepage/frame-59.webp" },
  { id: "frame-60", name: "Zener", src: "/images/homepage/frame-60.webp" },
  { id: "frame-61", name: "Beautifully You", src: "/images/homepage/frame-61.webp" },
  { id: "frame-62", name: "3D Future Technologies", src: "/images/homepage/frame-62.webp" },
  { id: "frame-63", name: "SJK Architects", src: "/images/homepage/frame-63.webp" },
  { id: "frame-64", name: "Holiday Inn", src: "/images/homepage/frame-64.webp" },
  { id: "frame-65", name: "Tribe Vibe", src: "/images/homepage/frame-65.webp" },
  { id: "frame-66", name: "SIEMENS", src: "/images/homepage/frame-66.webp" },
  { id: "frame-67", name: "Raymond", src: "/images/homepage/frame-67.webp" },
  { id: "frame-68", name: "Aditya Birla Group", src: "/images/homepage/frame-68.webp" },
  { id: "frame-69", name: "HP", src: "/images/homepage/frame-69.webp" },
  { id: "frame-70", name: "Living Liquidz", src: "/images/homepage/frame-70.webp" },
  { id: "frame-71", name: "Fenty Beauty", src: "/images/homepage/frame-71.webp" },
  { id: "frame-72", name: "Gucci", src: "/images/homepage/frame-72.webp" },
  { id: "frame-73", name: "Waterfield", src: "/images/homepage/frame-73.webp" },
  { id: "frame-74", name: "Lakewater", src: "/images/homepage/frame-74.webp" },
  { id: "frame-75", name: "Air Arabia", src: "/images/homepage/frame-75.webp" },
  { id: "frame-76", name: "Reliance Retail", src: "/images/homepage/frame-76.webp" },
  { id: "frame-77", name: "TVS", src: "/images/homepage/frame-77.webp" },
  { id: "frame-78", name: "RSBL", src: "/images/homepage/frame-78.webp" },
  { id: "frame-79", name: "Filmfare Middle East", src: "/images/homepage/frame-79.webp" },
  { id: "frame-80", name: "IL&FS", src: "/images/homepage/frame-80.webp" },
  { id: "frame-81", name: "Cox & Kings", src: "/images/homepage/frame-81.webp" },
  { id: "frame-82", name: "Lucky Ali", src: "/images/homepage/frame-82.webp" },
  { id: "frame-83", name: "Whistling Woods International", src: "/images/homepage/frame-83.webp" },
  { id: "frame-84", name: "Della Resorts", src: "/images/homepage/frame-84.webp" },
  { id: "frame-85", name: "Viva", src: "/images/homepage/frame-85.webp" },
];

export default function TrustedClientsSection() {
  return (
    <Section className="bg-black text-white py-20 md:py-28 lg:py-32">
      <Container>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight text-white mb-12 md:mb-16">
          Trusted by
          <br />
          industry leaders.
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-x-8 gap-y-10">
          {CLIENT_LOGOS.map((client) => (
            <div
              key={client.id}
              className="h-32 flex items-center justify-center bg-black overflow-hidden"
            >
              <div className="relative w-full h-28">
                <Image
                  src={client.src}
                  alt={client.name}
                  fill
                  sizes="(max-width: 640px) 45vw, (max-width: 768px) 30vw, 16vw"
                  className="object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
