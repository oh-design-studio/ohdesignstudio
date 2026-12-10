import Container from "@/components/layout/Container";
import Section from "@/components/layout/Section";

interface ClientLogo {
  id: string;
  name: string;
  src?: string;
}

// Replace/add `src: "/images/clients/..."` once client logo WebP files are added to public/images/clients/
const CLIENT_LOGOS: ClientLogo[] = [
  { id: "mahindra", name: "Mahindra" },
  { id: "eris", name: "Eris" },
  { id: "taj", name: "Taj Luxury Hotels" },
  { id: "tata", name: "TATA" },
  { id: "sbi", name: "SBI" },
  { id: "basf", name: "BASF" },
  { id: "zee", name: "ZEE" },
  { id: "sony", name: "SONY" },
  { id: "star-plus", name: "Star Plus" },
  { id: "voltas", name: "Voltas" },
  { id: "client-11", name: "Client 11" },
  { id: "punjab-sind", name: "Punjab Sind" },
  { id: "the-leela", name: "The Leela" },
  { id: "welspun", name: "Welspun" },
  { id: "client-15", name: "Client 15" },
  { id: "manish-malhotra", name: "Manish Malhotra" },
  { id: "indian-railways", name: "Indian Railways" },
  { id: "zz-architects", name: "ZZ Architects" },
  { id: "forbes", name: "Forbes" },
  { id: "tata-housing", name: "Tata Housing" },
  { id: "gear", name: "Gear" },
  { id: "lok-capital", name: "Lok Capital" },
  { id: "lotus-developers", name: "Lotus Developers" },
  { id: "mantri", name: "Mantri" },
  { id: "qnb", name: "QNB" },
  { id: "client-26", name: "Client 26" },
  { id: "bookmyshow", name: "BookMyShow" },
  { id: "rotex", name: "Rotex" },
  { id: "client-29", name: "Client 29" },
  { id: "unicef", name: "UNICEF" },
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

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 md:gap-8 lg:gap-10">
          {CLIENT_LOGOS.map((client) => (
            <div
              key={client.id}
              className="h-24 flex items-center justify-center px-3 border border-white/10 bg-white/[0.02]"
            >
              {client.src ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={client.src}
                  alt={client.name}
                  className="max-h-14 w-auto object-contain opacity-70"
                />
              ) : (
                <span className="text-xs sm:text-sm font-medium tracking-wide text-white/60 text-center uppercase">
                  {client.name}
                </span>
              )}
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
