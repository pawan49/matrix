import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import {
  FiberScene,
  NetworkMeshScene,
  ServerScene,
} from "@/components/graphics/Scenes";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { PhotoPanel } from "@/components/Visuals";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About Us — Leading IT Infrastructure & Networking Company",
  description:
    "About G-Matrix India: leading IT infrastructure & networking company in Mumbai delivering fiber, RF, servers, and system integration for telecom, government & enterprise.",
  path: "/about",
  keywords: [
    "IT company Mumbai",
    "networking company India",
    "system integration Mumbai",
  ],
});

const brands = [
  "HP",
  "Dell",
  "D-Link",
  "Cisco",
  "Juniper",
  "Ubiquiti",
  "MikroTik",
  "RAD",
  "Oracle",
  "AMP",
  "R&M",
  "Systemax",
  "Samsung",
  "AOC",
  "CP-Plus",
  "Panasonic",
  "SonicWall",
  "APC",
  "Vertiv",
  "Exide",
  "Rocket",
  "Netrack",
  "Rittal",
  "Digilink",
];

const capabilities = [
  "Servers — design, implementation & management",
  "Wired and wireless access networks",
  "Mobility, cloud & security solutions",
  "RF connectivity solutions",
  "Data centre solutions",
  "Infrastructure management services",
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ])}
      />
      <PageHero
        eyebrow="About Us"
        title="Leading IT infrastructure & networking across India"
        subtitle="Latest products, solutions, and services—executed by professional technical engineers on large system integration projects in IT and telecom."
        visual={<NetworkMeshScene />}
      />

      <section className="bg-bg-elevated py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="grid gap-4 md:grid-cols-2">
            <Reveal>
              <PhotoPanel
                src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&w=1200&q=80"
                alt="IT professionals collaborating on technology projects"
                caption="Professional engineering teams"
                priority
              />
            </Reveal>
            <Reveal delayMs={100}>
              <PhotoPanel
                src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80"
                alt="Modern data centre corridor with server racks"
                caption="Infrastructure we design & deliver"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="mesh-light py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <Reveal>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-ink md:text-4xl">
                End-to-end technology in the infrastructure domain
              </h2>
              <p className="mt-6 text-base leading-relaxed text-ink-muted md:text-lg">
                G-Matrix India is one of the leading IT infrastructure and
                networking solution companies, providing the latest
                technological products, solutions, and services. We deliver
                end-to-end technology within the infrastructure domain to
                telecom operators, service providers, government, large, and
                SME customers.
              </p>
              <p className="mt-4 text-base leading-relaxed text-ink-muted md:text-lg">
                We deliver value through quality and service, executing large
                system integration projects in IT and telecom with our
                professional technical engineers.
              </p>
              <div className="mt-8 overflow-hidden border border-line">
                <FiberScene className="aspect-[16/9] w-full" />
              </div>
            </Reveal>

            <Reveal delayMs={120}>
              <div className="bg-brand-deep p-8 text-white md:p-10">
                <div className="mb-6 overflow-hidden border border-white/10">
                  <ServerScene className="aspect-[16/10] w-full" />
                </div>
                <p className="text-xs font-semibold tracking-[0.2em] text-accent-bright uppercase">
                  What we deliver
                </p>
                <ul className="mt-6 space-y-4">
                  {capabilities.map((item) => (
                    <li
                      key={item}
                      className="border-b border-white/10 pb-4 text-sm leading-relaxed text-white/80 last:border-0 last:pb-0"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-bg-elevated py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">
              Brand alliances
            </p>
            <h2 className="font-display mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-ink md:text-4xl">
              Partnered with industry-leading vendors
            </h2>
            <p className="mt-4 max-w-2xl text-ink-muted">
              We understand and believe in providing the best IT services and
              solutions—backed by trusted brand alliances.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {brands.map((brand, i) => (
              <Reveal key={brand} delayMs={(i % 6) * 40}>
                <div className="flex h-16 items-center justify-center border border-line bg-white text-sm font-medium text-brand transition hover:border-accent hover:text-accent">
                  {brand}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
