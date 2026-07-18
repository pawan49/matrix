import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "G-Matrix India end-to-end solutions including RF point-to-point and point-to-multipoint connectivity for offices, bandwidth, and CCTV.",
};

const rfBenefits = [
  "Connect one office to another as a local area network",
  "Share and access servers and business data securely",
  "Extend internet bandwidth across locations",
  "Link CCTV cameras across sites without leased lines alone",
];

const solutionTypes = [
  {
    title: "RF Point-to-Point (P-to-P)",
    body: "Dedicated wireless bridges between two locations—ideal for campus links, branch offices, and high-throughput site-to-site needs.",
  },
  {
    title: "RF Point-to-Multipoint (P-to-M)",
    body: "One hub serving multiple endpoints—efficient coverage for distributed sites, warehouses, and multi-building campuses.",
  },
];

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Industry-standard solutions, fitted to your budget"
        subtitle="End-to-end solutions for customer needs across India—from small businesses to larger enterprises—based on standards and hard-won delivery experience."
      />

      <section className="mesh-light py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">
              Featured solution
            </p>
            <h2 className="font-display mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-ink md:text-4xl">
              Wireless RF Point-to-Point & Point-to-Multipoint connectivity
            </h2>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-ink-muted md:text-lg">
              G-Matrix India provides RF point-to-point and point-to-multipoint
              connectivity so users can connect one office to another directly—
              sharing and accessing servers, data, internet bandwidth, and CCTV
              cameras as a local area network.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {solutionTypes.map((item, i) => (
              <Reveal key={item.title} delayMs={i * 100}>
                <article className="h-full border border-line bg-white p-8 transition hover:border-accent/40">
                  <h3 className="font-display text-xl font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-4 leading-relaxed text-ink-muted">
                    {item.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-16">
            <h3 className="font-display text-2xl font-semibold text-ink">
              What you can achieve
            </h3>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {rfBenefits.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 border-b border-line pb-4 text-ink-muted"
                >
                  <span className="mt-1.5 h-2 w-2 shrink-0 bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="fiber-glow network-grid relative overflow-hidden py-20">
        <div className="relative mx-auto max-w-6xl px-5 text-center md:px-8">
          <Reveal>
            <h2 className="font-display text-3xl font-semibold text-white md:text-4xl">
              Need a solution mapped to your sites?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/65">
              From RF surveys to turnkey deployment—we design around your
              requirements and budget.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex rounded-md bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent-bright"
            >
              Discuss your project
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
