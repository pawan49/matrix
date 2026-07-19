import type { Metadata } from "next";
import Image from "next/image";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";
import { ContactScene } from "@/components/graphics/Scenes";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { VisualFrame } from "@/components/Visuals";
import { breadcrumbJsonLd, pageMetadata, siteConfig } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us — Ghatkopar Mumbai Office & Sales",
  description:
    "Contact G-Matrix India in Ghatkopar (W), Mumbai. Call +91 88987 42356 / +91 98922 54001, WhatsApp, or email sales@gmatrixindia.in for fiber, RF & IT projects.",
  path: "/contact",
  keywords: [
    "G-Matrix India contact",
    "IT company Ghatkopar",
    "network solutions Mumbai contact",
  ],
});

const phones = [
  { label: "Primary", number: "+91 88987 42356" },
  { label: "Sales", number: "+91 98922 54001" },
  { label: "Office", number: "+91 89991 92203" },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Contact Us", path: "/contact" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "ContactPage",
            name: "Contact G-Matrix India",
            url: `${siteConfig.url}/contact`,
            mainEntity: { "@id": `${siteConfig.url}/#organization` },
          },
        ]}
      />
      <PageHero
        eyebrow="Contact Us"
        title="Let’s talk about your network"
        subtitle="Reach our Mumbai team for sales, projects, and support—phone, WhatsApp, or email."
        visual={<ContactScene />}
      />

      <section className="bg-bg-elevated py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="grid gap-4 lg:grid-cols-2">
            <Reveal>
              <div className="relative aspect-[16/10] overflow-hidden border border-line">
                <Image
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80"
                  alt="Mumbai city skyline representing our local presence"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/85 to-transparent" />
                <p className="absolute bottom-0 left-0 p-5 font-display text-xl text-white md:text-2xl">
                  Based in Ghatkopar, Mumbai
                </p>
              </div>
            </Reveal>
            <Reveal delayMs={100}>
              <VisualFrame caption="Find us near L.B.S. Road">
                <ContactScene />
              </VisualFrame>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="mesh-light py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:px-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-6">
            <Reveal>
              <div className="border border-line bg-white p-7 md:p-8">
                <p className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">
                  Phone
                </p>
                <ul className="mt-5 space-y-4">
                  {phones.map((p) => (
                    <li key={p.number}>
                      <p className="text-xs text-ink-muted">{p.label}</p>
                      <a
                        href={`tel:${p.number.replace(/\s/g, "")}`}
                        className="mt-1 block text-lg font-medium text-ink transition hover:text-accent"
                      >
                        {p.number}
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 border-t border-line pt-5 text-sm text-ink-muted">
                  WhatsApp:{" "}
                  <a
                    href="https://wa.me/918898742356"
                    className="font-medium text-accent hover:text-brand"
                    target="_blank"
                    rel="noreferrer"
                  >
                    +91 88987 42356
                  </a>
                  {" · "}
                  <a
                    href="https://wa.me/918999192203"
                    className="font-medium text-accent hover:text-brand"
                    target="_blank"
                    rel="noreferrer"
                  >
                    +91 89991 92203
                  </a>
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={80}>
              <div className="border border-line bg-white p-7 md:p-8">
                <p className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">
                  Email
                </p>
                <a
                  href="mailto:sales@gmatrixindia.in"
                  className="mt-4 block text-lg font-medium text-ink transition hover:text-accent"
                >
                  sales@gmatrixindia.in
                </a>
              </div>
            </Reveal>

            <Reveal delayMs={120}>
              <div className="border border-line bg-white p-7 md:p-8">
                <p className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">
                  Address
                </p>
                <p className="mt-4 leading-relaxed text-ink-muted">
                  C17A, Ground Floor, Kailas Esplanade,
                  <br />
                  Opp. Shreyash Cinema, Near HDFC & ICICI Bank,
                  <br />
                  L.B.S. Road, Ghatkopar (W), Mumbai 400 086
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delayMs={100}>
            <div className="h-full border border-line bg-brand-deep p-8 text-white md:p-10">
              <p className="text-xs font-semibold tracking-[0.2em] text-accent-bright uppercase">
                Quick enquiry
              </p>
              <h2 className="font-display mt-3 text-2xl font-semibold md:text-3xl">
                Send us a message
              </h2>
              <p className="mt-3 text-sm text-white/60">
                Prefer email? This form opens your mail client with the details
                pre-filled for sales@gmatrixindia.in.
              </p>

              <ContactForm />

              <p className="mt-6 text-xs leading-relaxed text-white/45">
                Or email directly:{" "}
                <a
                  href="mailto:sales@gmatrixindia.in"
                  className="text-accent-bright hover:underline"
                >
                  sales@gmatrixindia.in
                </a>
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
