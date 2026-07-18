import Link from "next/link";
import { HeroVisual } from "@/components/HeroVisual";
import { Reveal } from "@/components/Reveal";

const highlights = [
  "Wide Area Network design",
  "Local Area Network design",
  "Wired & wireless networking",
  "RF point-to-point connectivity",
  "RF point-to-multipoint",
];

const products = [
  "3C3",
  "Huawei",
  "Cisco",
  "MikroTik",
  "Syrotech",
  "Ubiquiti",
];

const pillars = [
  {
    title: "Who we are",
    body: "G-Matrix India delivers metrics-driven technology—high-end, end-to-end solutions for telecom operators, ISPs, WAN & LAN corporations, and government segments across large and SME customers.",
  },
  {
    title: "Our mission",
    body: "We focus on our customers’ market challenges by providing excellent IT products, solutions, and services—consistently creating maximum value from small business to enterprise.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="fiber-glow network-grid relative min-h-[100svh] overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(6,42,54,0.75)_100%)]" />

        <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-0 pt-28 md:justify-center md:px-8 md:pt-24">
          <div className="grid items-end gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12">
            <div className="pb-10 md:pb-16 lg:pb-20">
              <p className="animate-rise font-display text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
                G-Matrix
                <span className="block text-accent-bright">India</span>
              </p>
              <h1 className="animate-rise delay-1 mt-5 max-w-xl text-xl font-medium leading-snug text-white/90 md:text-2xl">
                Fiber networks & RF connectivity that keep your business linked
              </h1>
              <p className="animate-rise delay-2 mt-4 max-w-lg text-base leading-relaxed text-white/60">
                Server installation, WAN/LAN design, and end-to-end IT
                infrastructure for operators, enterprises, and government.
              </p>
              <div className="animate-rise delay-3 mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="rounded-md bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent-bright"
                >
                  Talk to an expert
                </Link>
                <Link
                  href="/services"
                  className="rounded-md border border-white/25 bg-white/5 px-6 py-3 text-sm font-medium text-white backdrop-blur transition hover:border-white/40 hover:bg-white/10"
                >
                  Explore services
                </Link>
              </div>
            </div>

            <div className="animate-fade delay-2 -mx-5 md:mx-0 lg:translate-y-4">
              <HeroVisual />
            </div>
          </div>
        </div>
      </section>

      <section className="mesh-light border-b border-line py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="grid gap-10 md:grid-cols-2">
            {pillars.map((item, i) => (
              <Reveal key={item.title} delayMs={i * 100}>
                <p className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">
                  {item.title}
                </p>
                <h2 className="font-display mt-3 text-2xl font-semibold tracking-tight text-ink md:text-3xl">
                  {item.title === "Who we are"
                    ? "Infrastructure partners you can rely on"
                    : "Maximum value, every engagement"}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink-muted">
                  {item.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-bg-elevated py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">
              Services
            </p>
            <h2 className="font-display mt-3 max-w-xl text-3xl font-semibold tracking-tight text-ink md:text-4xl">
              Networking built for performance and uptime
            </h2>
            <p className="mt-4 max-w-2xl text-ink-muted">
              From WAN and LAN design to RF links that bridge offices—solutions
              shaped around how your teams actually work.
            </p>
          </Reveal>

          <ul className="mt-12 divide-y divide-line border-y border-line">
            {highlights.map((item, i) => (
              <Reveal key={item} delayMs={i * 60}>
                <li className="group flex items-center justify-between gap-4 py-5">
                  <span className="text-lg text-ink transition group-hover:text-brand md:text-xl">
                    {item}
                  </span>
                  <span className="text-accent opacity-0 transition group-hover:opacity-100">
                    →
                  </span>
                </li>
              </Reveal>
            ))}
          </ul>

          <Reveal className="mt-8">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition hover:text-brand"
            >
              View all IT services
              <span aria-hidden>→</span>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="mesh-light py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">
              Products
            </p>
            <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-ink md:text-4xl">
              Trusted technology partners
            </h2>
          </Reveal>

          <div className="mt-12 flex flex-wrap gap-x-10 gap-y-6">
            {products.map((brand, i) => (
              <Reveal key={brand} delayMs={i * 50}>
                <span className="font-display text-2xl font-semibold tracking-tight text-brand/80 transition hover:text-accent md:text-3xl">
                  {brand}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="fiber-glow network-grid relative overflow-hidden py-20 md:py-24">
        <div className="relative mx-auto max-w-6xl px-5 text-center md:px-8">
          <Reveal>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Ready to strengthen your network?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/65">
              Tell us about your sites, bandwidth, and security needs—we’ll
              map the right fiber, RF, or server solution.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex rounded-md bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent-bright"
            >
              Contact sales
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
