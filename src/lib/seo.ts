import type { Metadata } from "next";

export const siteConfig = {
  name: "G-Matrix India",
  shortName: "G-Matrix",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://matrixindia.netlify.app",
  locale: "en_IN",
  phone: "+918898742356",
  phones: ["+91 88987 42356", "+91 98922 54001", "+91 89991 92203"],
  email: "sales@gmatrixindia.in",
  careersEmail: "careers@gmatrixindia.in",
  address: {
    street: "C17A, Ground Floor, Kailas Esplanade, Opp. Shreyash Cinema, L.B.S. Road",
    locality: "Ghatkopar (W)",
    region: "Maharashtra",
    postalCode: "400086",
    country: "IN",
    city: "Mumbai",
  },
  geo: {
    latitude: 19.0860,
    longitude: 72.9081,
  },
  keywords: [
    "G-Matrix India",
    "fiber network Mumbai",
    "RF connectivity India",
    "point to point RF",
    "point to multipoint RF",
    "IT infrastructure company Mumbai",
    "server installation Mumbai",
    "WAN LAN design",
    "network cabling Mumbai",
    "fiber splicing",
    "wireless networking India",
    "data centre solutions Mumbai",
    "CCTV installation Mumbai",
    "MPLS VPN connectivity",
    "IT networking company Ghatkopar",
  ],
  description:
    "G-Matrix India — fiber networks, RF point-to-point connectivity, server installation & IT infrastructure solutions in Mumbai for telecom, ISP, enterprise & government.",
};

type PageSeoInput = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
};

export function pageMetadata({
  title,
  description,
  path,
  keywords = [],
  noIndex = false,
}: PageSeoInput): Metadata {
  const url = `${siteConfig.url}${path === "/" ? "" : path}`;
  const fullTitle =
    path === "/"
      ? `${siteConfig.name} | Fiber Networks, RF Connectivity & IT Infrastructure Mumbai`
      : title;

  return {
    title: path === "/" ? { absolute: fullTitle } : title,
    description,
    keywords: [...siteConfig.keywords, ...keywords],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: "website",
      images: [
        {
          url: `${siteConfig.url}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} — Fiber, RF & IT Infrastructure`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [`${siteConfig.url}/opengraph-image`],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness", "ProfessionalService"],
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/icon`,
    image: `${siteConfig.url}/opengraph-image`,
    description: siteConfig.description,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.region,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    priceRange: "$$",
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "10:00",
      closes: "19:00",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: siteConfig.phone,
        contactType: "sales",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
    ],
    sameAs: [],
    knowsAbout: [
      "Fiber optic networking",
      "RF point-to-point connectivity",
      "RF point-to-multipoint",
      "Server installation",
      "WAN LAN design",
      "Data centre solutions",
      "Network security",
      "CCTV surveillance",
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: siteConfig.name,
    description: siteConfig.description,
    publisher: { "@id": `${siteConfig.url}/#organization` },
    inLanguage: "en-IN",
  };
}

export function breadcrumbJsonLd(
  items: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function serviceJsonLd(
  services: { name: string; description: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: service.name,
        description: service.description,
        provider: { "@id": `${siteConfig.url}/#organization` },
        areaServed: "IN",
      },
    })),
  };
}
