import Link from "next/link";
import Image from "next/image";
import { Menu } from "lucide-react";
import Container from "@/components/layout/Container";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-[var(--header-h)] bg-white border-b-4 border-[var(--color-accent)] shadow-sm">
      <Container className="h-full flex items-center justify-between">
        <Link href="/" title="OH! Design Studio" className="flex items-center">
          <Image
            src="/images/logo/oh-design-studio-logo.webp"
            alt="OH! Design Studio"
            width={240}
            height={44}
            priority
            className="h-9 md:h-10 w-auto object-contain"
          />
        </Link>

        <button
          type="button"
          aria-label="Open navigation menu"
          className="p-2 text-black hover:opacity-70 cursor-pointer"
        >
          <Menu className="w-6 h-6 md:w-7 md:h-7" strokeWidth={2} />
        </button>
      </Container>
    </header>
  );
}
