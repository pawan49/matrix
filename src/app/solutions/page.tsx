import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { RfScene } from "@/components/graphics/Scenes";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { PhotoPanel, VisualFrame } from "@/components/Visuals";
import { breadcrumbJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "RF Point-to-Point & Multipoint Connectivity Solutions",
  description:
    "G-Matrix India RF point-to-point (P-to-P) and point-to-multipoint (P-to-M) wireless solutions to connect offices, share servers, bandwidth & CCTV as a LAN.",
  path: "/solutions",
  keywords: [
    "RF point to point connectivity India",
    "RF point to multipoint",
    "wireless bridge Mumbai",
    "office to office RF link",
    "RF connectivity for CCTV",
  ],
});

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
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80",
    alt: "Connected workplace technology across locations",
  },
  {
    title: "RF Point-to-Multipoint (P-to-M)",
    body: "One hub serving multiple endpoints—efficient coverage for distributed sites, warehouses, and multi-building campuses.",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
    alt: "Global connectivity and multipoint network concept",
  },
];

export default function SolutionsPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Solutions", path: "/solutions" },
          ]),
          serviceJsonLd([
            {
              name: "RF Point-to-Point Connectivity",
              description:
                "Dedicated wireless RF bridges between two locations for high-throughput site-to-site links.",
            },
            {
              name: "RF Point-to-Multipoint Connectivity",
              description:
                "One RF hub serving multiple endpoints for campuses, warehouses and multi-building sites.",
            },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Solutions"
        title="Industry-standard solutions, fitted to your budget"
        subtitle="End-to-end solutions for customer needs across India—from small businesses to larger enterprises—based on standards and hard-won delivery experience."
        visual={<RfScene />}
      />

      <section className="mesh-light py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <p className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">
                Featured solution
              </p>
              <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-ink md:text-4xl">
                Wireless RF Point-to-Point & Point-to-Multipoint connectivity
              </h2>
              <p className="mt-6 text-base leading-relaxed text-ink-muted md:text-lg">
                G-Matrix India provides RF point-to-point and point-to-multipoint
                connectivity so users can connect one office to another directly—
                sharing and accessing servers, data, internet bandwidth, and CCTV
                cameras as a local area network.
              </p>
            </Reveal>
            <Reveal delayMs={100}>
              <VisualFrame caption="Site-to-site RF bridge diagram">
                <RfScene />
              </VisualFrame>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {solutionTypes.map((item, i) => (
              <Reveal key={item.title} delayMs={i * 100}>
                <article className="h-full overflow-hidden border border-line bg-white transition hover:border-accent/40">
                  <PhotoPanel
                    src={item.image}
                    alt={item.alt}
                    className="border-0"
                  />
                  <div className="p-8">
                    <h3 className="font-display text-xl font-semibold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-4 leading-relaxed text-ink-muted">
                      {item.body}
                    </p>
                  </div>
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
