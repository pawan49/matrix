import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join G-Matrix India. Openings for network engineers and sales marketing executives. Email careers@gmatrixindia.in.",
};

const openings = [
  {
    title: "Network Engineer",
    type: "Smart-skill networking",
    detail:
      "Hands-on work with WAN/LAN, fiber, RF, and infrastructure deployments for enterprise and telecom customers.",
  },
  {
    title: "Sales & Marketing Executive",
    type: "Business development",
    detail:
      "Grow relationships across SME and large accounts—positioning G-Matrix solutions for connectivity and IT infrastructure.",
  },
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Build networks. Grow with us."
        subtitle="G-Matrix India offers strong opportunities for young, professionally qualified engineers ready to work on real infrastructure."
      />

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

          <div className="mt-12 space-y-4">
            {openings.map((job, i) => (
              <Reveal key={job.title} delayMs={i * 80}>
                <article className="border border-line bg-white p-6 transition hover:border-accent/40 md:flex md:items-start md:justify-between md:gap-8 md:p-8">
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
                    className="mt-6 inline-flex shrink-0 rounded-md bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-accent md:mt-0"
                  >
                    Apply by email
                  </a>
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
