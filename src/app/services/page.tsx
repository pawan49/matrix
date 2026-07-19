import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import {
  FiberScene,
  SecurityScene,
  ServerScene,
  RfScene,
} from "@/components/graphics/Scenes";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { PhotoPanel, ServiceIcon, VisualFrame } from "@/components/Visuals";
import { breadcrumbJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "IT Services — Data Centre, Fiber, Network & Security",
  description:
    "G-Matrix India IT services in Mumbai: data centre, server migration, fiber cabling, MPLS, VPN, RF, Wi-Fi, CCTV, VoIP, IP-PBX & facilities management (FMS).",
  path: "/services",
  keywords: [
    "IT services Mumbai",
    "data centre solutions Mumbai",
    "fiber cabling splicing",
    "network audit Mumbai",
    "CCTV installation Mumbai",
    "VoIP IP-PBX India",
  ],
});

const serviceGroups = [
  {
    title: "Data centre & servers",
    type: "server" as const,
    scene: <ServerScene />,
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
    type: "network" as const,
    scene: <FiberScene />,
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
    type: "wireless" as const,
    scene: <RfScene />,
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
    type: "security" as const,
    scene: <SecurityScene />,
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
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "IT Services", path: "/services" },
          ]),
          serviceJsonLd([
            {
              name: "Data Centre & Server Solutions",
              description:
                "Server room design, migration, AD, mailing, cloud and storage solutions.",
            },
            {
              name: "Network Infrastructure",
              description:
                "Network setup, rack design, audit, cable laying, fiber cabling and splicing.",
            },
            {
              name: "Connectivity & Wireless",
              description:
                "MPLS, VPN, RF point-to-point, Wi-Fi hotspot and wireless access points.",
            },
            {
              name: "Security & Communications",
              description:
                "CCTV, video door phone, VoIP, IP-PBX, EPBX and GSM gateway solutions.",
            },
          ]),
        ]}
      />
      <PageHero
        eyebrow="IT Services"
        title="Services that help organisations hit their goals"
        subtitle="When you choose a networking partner, you need proven experience designing, deploying, and managing single, regional, and global networks."
        visual={<ServerScene />}
      />

      <section className="bg-bg-elevated py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <PhotoPanel
              src="https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1600&q=80"
              alt="Structured network cabling and fiber optics"
              caption="From cable plant to cloud — full-stack IT services"
              className="w-full"
              priority
            />
          </Reveal>
        </div>
      </section>

      <section className="mesh-light py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <p className="max-w-3xl text-lg leading-relaxed text-ink-muted">
              GMI provides IT services that help organisations achieve their
              business goals and objectives—from the server room to the RF
              link between sites.
            </p>
          </Reveal>

          <div className="mt-16 grid gap-10">
            {serviceGroups.map((group, i) => (
              <Reveal key={group.title} delayMs={i * 60}>
                <div className="grid items-start gap-8 border border-line bg-white p-6 md:grid-cols-2 md:p-8">
                  <div>
                    <div className="mb-5 flex h-14 w-14 items-center justify-center bg-brand text-accent-bright">
                      <ServiceIcon type={group.type} />
                    </div>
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
                  <VisualFrame>{group.scene}</VisualFrame>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-bg-elevated py-20 md:py-24">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <div className="grid overflow-hidden border border-line md:grid-cols-2">
              <div className="border-l-4 border-accent bg-white px-8 py-10 md:px-10">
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
              <div className="relative min-h-[260px]">
                <Image
                  src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80"
                  alt="Operations team monitoring systems"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/80 to-transparent" />
                <p className="absolute bottom-0 left-0 p-5 font-display text-lg text-white">
                  Always-on facilities support
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
