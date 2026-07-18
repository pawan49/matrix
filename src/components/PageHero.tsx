type PageHeroProps = {
  title: string;
  subtitle: string;
  eyebrow?: string;
};

export function PageHero({ title, subtitle, eyebrow }: PageHeroProps) {
  return (
    <section className="fiber-glow network-grid relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,transparent_30%,rgba(6,42,54,0.85)_100%)]" />
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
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
    </section>
  );
}
