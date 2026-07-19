import Image from "next/image";
import type { ReactNode } from "react";

type VisualFrameProps = {
  children: ReactNode;
  caption?: string;
  className?: string;
};

export function VisualFrame({
  children,
  caption,
  className = "",
}: VisualFrameProps) {
  return (
    <figure
      className={`relative overflow-hidden border border-line bg-brand-deep shadow-[0_24px_60px_rgba(6,42,54,0.18)] ${className}`}
    >
      <div className="aspect-[16/10] w-full [&_svg]:h-full [&_svg]:w-full">
        {children}
      </div>
      {caption && (
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-deep/95 to-transparent px-5 py-4 text-sm text-white/80">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

type PhotoPanelProps = {
  src: string;
  alt: string;
  caption?: string;
  priority?: boolean;
  className?: string;
};

export function PhotoPanel({
  src,
  alt,
  caption,
  priority = false,
  className = "",
}: PhotoPanelProps) {
  return (
    <figure
      className={`group relative overflow-hidden border border-line ${className}`}
    >
      <div className="relative aspect-[16/10] w-full">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition duration-700 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/80 via-brand-deep/15 to-transparent" />
      </div>
      {caption && (
        <figcaption className="absolute inset-x-0 bottom-0 px-5 py-4 font-display text-lg text-white md:text-xl">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

type IconBadgeProps = {
  children: ReactNode;
  label: string;
};

export function IconBadge({ children, label }: IconBadgeProps) {
  return (
    <div className="flex flex-col items-start gap-3">
      <div className="flex h-14 w-14 items-center justify-center bg-brand text-accent-bright">
        {children}
      </div>
      <p className="font-display text-lg font-semibold text-ink">{label}</p>
    </div>
  );
}

export function ServiceIcon({
  type,
}: {
  type: "server" | "network" | "wireless" | "security";
}) {
  const common = "h-7 w-7";
  if (type === "server") {
    return (
      <svg viewBox="0 0 24 24" className={common} fill="none" aria-hidden>
        <rect x="3" y="4" width="18" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
        <rect x="3" y="14" width="18" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="7" cy="7" r="1" fill="currentColor" />
        <circle cx="7" cy="17" r="1" fill="currentColor" />
      </svg>
    );
  }
  if (type === "network") {
    return (
      <svg viewBox="0 0 24 24" className={common} fill="none" aria-hidden>
        <circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="5" cy="6" r="2" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="19" cy="6" r="2" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="5" cy="18" r="2" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="19" cy="18" r="2" stroke="currentColor" strokeWidth="1.6" />
        <path d="M10 11 L7 7.5M14 11 L17 7.5M10 13 L7 16.5M14 13 L17 16.5" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    );
  }
  if (type === "wireless") {
    return (
      <svg viewBox="0 0 24 24" className={common} fill="none" aria-hidden>
        <path d="M5 10c3.5-3.5 10.5-3.5 14 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M8 13.5c2-2 6-2 8 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="12" cy="17.5" r="1.5" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className={common} fill="none" aria-hidden>
      <path
        d="M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path d="M9.5 12l1.8 1.8L15 10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
