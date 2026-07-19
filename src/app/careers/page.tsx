import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { TeamScene } from "@/components/graphics/Scenes";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { PhotoPanel, VisualFrame } from "@/components/Visuals";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Careers — Network Engineer & Sales Jobs in Mumbai",
  description:
    "Careers at G-Matrix India, Mumbai. Hiring network engineers and sales marketing executives. IT B.Tech / diploma. Email careers@gmatrixindia.in — Rajiullah Khan.",
  path: "/careers",
  keywords: [
    "network engineer jobs Mumbai",
    "IT jobs Ghatkopar",
    "sales executive networking Mumbai",
  ],
});

const openings = [
  {
    title: "Network Engineer",
    type: "Smart-skill networking",
    detail:
      "Hands-on work with WAN/LAN, fiber, RF, and infrastructure deployments for enterprise and telecom customers.",
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80",
    alt: "Network engineer working with technology equipment",
  },
  {
    title: "Sales & Marketing Executive",
    type: "Business development",
    detail:
      "Grow relationships across SME and large accounts—positioning G-Matrix solutions for connectivity and IT infrastructure.",
    image:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80",
    alt: "Sales team collaborating in a modern office",
  },
];

export default function CareersPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Careers", path: "/careers" },
        ])}
      />
      <PageHero
        eyebrow="Careers"
        title="Build networks. Grow with us."
        subtitle="G-Matrix India offers strong opportunities for young, professionally qualified engineers ready to work on real infrastructure."
        visual={<TeamScene />}
      />

      <section className="bg-bg-elevated py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <Reveal>
              <PhotoPanel
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80"
                alt="Young professionals collaborating as a team"
                caption="Join a hands-on infrastructure team"
                priority
              />
            </Reveal>
            <Reveal delayMs={100}>
              <VisualFrame caption="Careers at G-Matrix India">
                <TeamScene />
              </VisualFrame>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="mesh-light py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">
              Current openings
            </p>
            <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-ink md:text-4xl">
              Roles we’re hiring for
            </h2>
          </Reveal>

          <div className="mt-12 space-y-6">
            {openings.map((job, i) => (
              <Reveal key={job.title} delayMs={i * 80}>
                <article className="overflow-hidden border border-line bg-white transition hover:border-accent/40 md:grid md:grid-cols-[280px_1fr]">
                  <div className="relative min-h-[200px] md:min-h-full">
                    <PhotoPanel
                      src={job.image}
                      alt={job.alt}
                      className="h-full border-0"
                    />
                  </div>
                  <div className="flex flex-col justify-between gap-6 p-6 md:flex-row md:items-start md:p-8">
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-accent uppercase">
                        {job.type}
                      </p>
                      <h3 className="font-display mt-2 text-xl font-semibold text-ink md:text-2xl">
                        {job.title}
                      </h3>
                      <p className="mt-3 max-w-xl text-ink-muted">{job.detail}</p>
                    </div>
                    <a
                      href="mailto:careers@gmatrixindia.in?subject=Application:%20"
                      className="inline-flex shrink-0 rounded-md bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-accent"
                    >
                      Apply by email
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-16">
            <div className="grid gap-8 border border-line bg-white p-8 md:grid-cols-3 md:p-10">
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] text-accent uppercase">
                  Qualification
                </p>
                <p className="mt-3 text-ink-muted">
                  IT B.Tech, graduate, or IT diploma
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] text-accent uppercase">
                  Send your resume
                </p>
                <a
                  href="mailto:careers@gmatrixindia.in"
                  className="mt-3 block text-brand transition hover:text-accent"
                >
                  careers@gmatrixindia.in
                </a>
              </div>
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] text-accent uppercase">
                  Contact person
                </p>
                <p className="mt-3 text-ink-muted">Rajiullah Khan</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
