import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "G-Matrix India is a leading IT infrastructure and networking solutions company delivering end-to-end technology for telecom, government, and enterprise customers.",
};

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
      <PageHero
        eyebrow="About Us"
        title="Leading IT infrastructure & networking across India"
        subtitle="Latest products, solutions, and services—executed by professional technical engineers on large system integration projects in IT and telecom."
      />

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
            </Reveal>

            <Reveal delayMs={120}>
              <div className="rounded-2xl bg-brand-deep p-8 text-white md:p-10">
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
