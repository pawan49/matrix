export function HeroVisual() {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden md:aspect-[16/10]">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-deep via-brand to-[#0d5566]" />
      <div className="network-grid absolute inset-0 opacity-60" />
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 800 500"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="120" cy="120" r="6" fill="#2ec4b6" className="animate-fade" />
        <circle cx="400" cy="90" r="5" fill="#2ec4b6" opacity="0.8" />
        <circle cx="680" cy="140" r="7" fill="#1a9b8e" />
        <circle cx="220" cy="280" r="5" fill="#2ec4b6" opacity="0.7" />
        <circle cx="480" cy="260" r="8" fill="#2ec4b6" />
        <circle cx="650" cy="340" r="5" fill="#1a9b8e" />
        <circle cx="160" cy="400" r="6" fill="#2ec4b6" opacity="0.85" />
        <circle cx="540" cy="420" r="5" fill="#2ec4b6" />

        <path
          className="path-animate"
          d="M120 120 L400 90 L680 140 L480 260 L220 280 L120 120"
          stroke="#2ec4b6"
          strokeWidth="1.5"
          opacity="0.55"
        />
        <path
          className="path-animate"
          style={{ animationDelay: "0.4s" }}
          d="M220 280 L480 260 L650 340 L540 420 L160 400 L220 280"
          stroke="#1a9b8e"
          strokeWidth="1.5"
          opacity="0.45"
        />
        <path
          className="path-animate"
          style={{ animationDelay: "0.8s" }}
          d="M400 90 L480 260 L540 420"
          stroke="#7ee8dc"
          strokeWidth="1.2"
          opacity="0.5"
        />
      </svg>

      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-deep/90 to-transparent p-6 md:p-8">
        <p className="font-display text-xl font-medium text-white md:text-2xl">
          Connectivity that scales with you
        </p>
        <p className="mt-1 text-sm text-white/65">
          Fiber · RF · Servers · Secure networks
        </p>
      </div>

      <div
        className="absolute top-1/3 left-1/4 h-32 w-32 rounded-full bg-accent-bright/20 blur-3xl"
        style={{ animation: "pulse-line 4s ease-in-out infinite" }}
      />
      <div
        className="absolute right-1/4 bottom-1/3 h-40 w-40 rounded-full bg-accent/25 blur-3xl"
        style={{ animation: "pulse-line 5s ease-in-out infinite 1s" }}
      />
    </div>
  );
}
