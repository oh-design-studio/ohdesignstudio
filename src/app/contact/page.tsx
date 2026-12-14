import type { Metadata } from "next";
import ContactHeroSection from "@/sections/contact/ContactHeroSection";
import ContactInfoSection from "@/sections/contact/ContactInfoSection";
import ContactFormSection from "@/sections/contact/ContactFormSection";
import ContactMapSection from "@/sections/contact/ContactMapSection";

export const metadata: Metadata = {
  title: "Contact Us | OH! Design Studio",
  description:
    "Get in touch with OH! Design Studio. Reach us at our Mumbai office or send a message — we'd love to collaborate and bring your brand vision to life.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHeroSection />
      <ContactInfoSection />
      <ContactFormSection />
      <ContactMapSection />
    </>
  );
}
