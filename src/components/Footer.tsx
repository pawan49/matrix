import Link from "next/link";

const serviceLinks = [
  { href: "/services", label: "IT Services" },
  { href: "/solutions", label: "RF Connectivity" },
  { href: "/solutions", label: "Network Design" },
  { href: "/about", label: "About Us" },
];

const contactLines = [
  "+91 88987 42356",
  "+91 98922 54001",
  "+91 89991 92203",
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-brand-deep text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3 md:px-8">
        <div>
          <p className="font-display text-2xl font-semibold tracking-tight">
            G-Matrix <span className="text-accent-bright">India</span>
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/65">
            Fiber networks, RF connectivity, servers, and end-to-end IT
            infrastructure for telecom, ISP, enterprise, and government
            customers across India.
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-accent-bright uppercase">
            Explore
          </p>
          <ul className="mt-4 space-y-2">
            {serviceLinks.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="text-sm text-white/70 transition hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/careers"
                className="text-sm text-white/70 transition hover:text-white"
              >
                Careers
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="text-sm text-white/70 transition hover:text-white"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-accent-bright uppercase">
            Contact
          </p>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            {contactLines.map((phone) => (
              <li key={phone}>
                <a
                  href={`tel:${phone.replace(/\s/g, "")}`}
                  className="transition hover:text-white"
                >
                  {phone}
                </a>
              </li>
            ))}
            <li>
              <a
                href="mailto:sales@gmatrixindia.in"
                className="transition hover:text-white"
              >
                sales@gmatrixindia.in
              </a>
            </li>
            <li className="pt-2 leading-relaxed">
              C17A, Ground Floor, Kailas Esplanade,
              <br />
              L.B.S. Road, Ghatkopar (W), Mumbai 400 086
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-white/45 md:flex-row md:items-center md:justify-between md:px-8">
          <p>© {new Date().getFullYear()} G-Matrix India. All rights reserved.</p>
          <p>Fiber · RF · Servers · Networking</p>
        </div>
      </div>
    </footer>
  );
}
