import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "IT Services",
  description:
    "G-Matrix India IT services: data centre, network setup, fiber, MPLS, VPN, RF, Wi-Fi, CCTV, VoIP, and facilities management.",
};

const serviceGroups = [
  {
    title: "Data centre & servers",
    items: [
      "Data centre solutions",
      "Server room design",
      "Server migration",
      "Active Directory servers",
      "Mailing solutions",
      "Cloud services",
      "Server storage solutions",
    ],
  },
  {
    title: "Network infrastructure",
    items: [
      "Network setup",
      "Network rack design",
      "Network audit",
      "Cable laying & punching",
      "Fiber cabling & splicing",
      "Fiber connectivity",
    ],
  },
  {
    title: "Connectivity & wireless",
    items: [
      "MPLS connectivity",
      "VPN connectivity",
      "RF point-to-point connectivity",
      "Wi-Fi hotspot",
      "Wireless access point solutions",
    ],
  },
  {
    title: "Security & communications",
    items: [
      "CCTV surveillance",
      "Video door phone",
      "Electronic security door lock",
      "VoIP phone",
      "IP-PBX",
      "EPBX intercom",
      "Call centre GSM gateway",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="IT Services"
        title="Services that help organisations hit their goals"
        subtitle="When you choose a networking partner, you need proven experience designing, deploying, and managing single, regional, and global networks."
      />

      <section className="mesh-light py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <p className="max-w-3xl text-lg leading-relaxed text-ink-muted">
              GMI provides IT services that help organisations achieve their
              business goals and objectives—from the server room to the RF
              link between sites.
            </p>
          </Reveal>

          <div className="mt-16 grid gap-12 md:grid-cols-2">
            {serviceGroups.map((group, i) => (
              <Reveal key={group.title} delayMs={i * 80}>
                <div>
                  <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
                    {group.title}
                  </h2>
                  <ul className="mt-5 space-y-3">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-ink-muted"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-bg-elevated py-20 md:py-24">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <div className="border-l-4 border-accent bg-white px-8 py-10 shadow-[0_20px_50px_rgba(11,28,44,0.06)]">
              <p className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">
                Facilities management
              </p>
              <h2 className="font-display mt-3 text-2xl font-semibold tracking-tight text-ink md:text-3xl">
                Facilities Management Services (FMS)
              </h2>
              <p className="mt-4 max-w-2xl text-ink-muted">
                Ongoing operations support so your infrastructure stays
                reliable—monitoring, maintenance, and hands-on management
                aligned to how your sites run day to day.
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-flex text-sm font-semibold text-accent hover:text-brand"
              >
                Ask about FMS →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
