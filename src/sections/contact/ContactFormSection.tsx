"use client";

import { useState } from "react";
import Container from "@/components/layout/Container";
import Section from "@/components/layout/Section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function ContactFormSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatusMessage(
      "Thank you for reaching out. Email submission will be connected in the backend setup phase."
    );
  };

  return (
    <Section
      id="contact-form"
      className="bg-white pt-6 md:pt-8 lg:pt-8 pb-16 md:pb-24 lg:pb-28"
    >
      <Container>
        <div className="md:mx-12 lg:mx-24">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-black mb-6">
            Drop us a line
          </h2>

          <p className="text-base md:text-xl font-medium leading-relaxed max-w-4xl mb-14 text-neutral-800">
            We are committed to achieving great results for our clients. Contact
            us to learn more about how our comprehensive branding services can
            grow your business. We will get back to you shortly.
          </p>

          <form onSubmit={handleSubmit} className="max-w-4xl space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <Label
                  htmlFor="contact-name"
                  className="text-base md:text-lg font-normal text-neutral-800 mb-2"
                >
                  Name
                </Label>
                <Input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="border-0 border-b border-neutral-300 px-0 rounded-none h-10 focus:outline-none focus:border-b-black focus-visible:outline-none focus-visible:border-b-black"
                />
              </div>

              <div>
                <Label
                  htmlFor="contact-email"
                  className="text-base md:text-lg font-normal text-neutral-800 mb-2"
                >
                  Email
                </Label>
                <Input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="border-0 border-b border-neutral-300 px-0 rounded-none h-10 focus:outline-none focus:border-b-black focus-visible:outline-none focus-visible:border-b-black"
                />
              </div>

              <div>
                <Label
                  htmlFor="contact-phone"
                  className="text-base md:text-lg font-normal text-neutral-800 mb-2"
                >
                  Phone No.
                </Label>
                <Input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="border-0 border-b border-neutral-300 px-0 rounded-none h-10 focus:outline-none focus:border-b-black focus-visible:outline-none focus-visible:border-b-black"
                />
              </div>
            </div>

            <div>
              <Label
                htmlFor="contact-message"
                className="text-base md:text-lg font-normal text-neutral-800 mb-2"
              >
                Message
              </Label>
              <Textarea
                id="contact-message"
                name="message"
                rows={1}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="border-0 border-b border-neutral-300 px-0 py-2 min-h-10 resize-none rounded-none focus:outline-none focus:border-b-black focus-visible:outline-none focus-visible:border-b-black"
              />
            </div>

            {statusMessage && (
              <p className="text-sm font-medium text-neutral-700">
                {statusMessage}
              </p>
            )}

            <div className="pt-4">
              <Button
                type="submit"
                variant="link"
                className="h-auto px-0 pt-0 pb-1 text-xs md:text-sm font-bold uppercase tracking-wider text-black border-0 border-b border-b-black rounded-none hover:no-underline hover:text-neutral-600 hover:border-b-neutral-600 cursor-pointer"
              >
                Send Message
              </Button>
            </div>
          </form>
        </div>
      </Container>
    </Section>
  );
}
