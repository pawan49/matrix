import type { ReactNode } from "react";

type PageHeroProps = {
  title: string;
  subtitle: string;
  eyebrow?: string;
  visual?: ReactNode;
};

export function PageHero({ title, subtitle, eyebrow, visual }: PageHeroProps) {
  return (
    <section className="fiber-glow network-grid relative overflow-hidden pt-28 pb-0 md:pt-36">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,transparent_30%,rgba(6,42,54,0.85)_100%)]" />
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <div
          className={`grid items-end gap-10 ${visual ? "lg:grid-cols-[1.05fr_0.95fr] lg:gap-12" : ""}`}
        >
          <div className="pb-12 md:pb-16">
            {eyebrow && (
              <p className="animate-rise text-xs font-semibold tracking-[0.22em] text-accent-bright uppercase">
                {eyebrow}
              </p>
            )}
            <h1 className="animate-rise delay-1 font-display mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-white md:text-5xl lg:text-6xl">
              {title}
            </h1>
            <p className="animate-rise delay-2 mt-5 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">
              {subtitle}
            </p>
          </div>

          {visual && (
            <div className="animate-fade delay-2 -mx-5 overflow-hidden md:mx-0 md:rounded-t-xl md:border md:border-b-0 md:border-white/10">
              <div className="aspect-[16/10] w-full [&_svg]:h-full [&_svg]:w-full">
                {visual}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
