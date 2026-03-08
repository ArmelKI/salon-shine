import { useEffect } from "react";
import { demoSalon, demoServices } from "@/lib/demo-data";

interface SEOHeadProps {
  title?: string;
  description?: string;
  path?: string;
}

const SEOHead = ({ title, description, path = "" }: SEOHeadProps) => {
  const fullTitle = title
    ? `${title} | ${demoSalon.name}`
    : `${demoSalon.name} - Salon de Coiffure Ouagadougou | RDV WhatsApp`;

  const fullDescription = description ||
    `${demoSalon.name} - Coiffure femme/homme, tressage, barbier à Ouagadougou. RDV WhatsApp 24/7. ${demoSalon.slogan}`;

  useEffect(() => {
    document.title = fullTitle;

    // Meta description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.setAttribute("name", "description");
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute("content", fullDescription);

    // JSON-LD structured data
    const existingScript = document.querySelector('script[data-seo="jsonld"]');
    if (existingScript) existingScript.remove();

    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "HairSalon",
      name: demoSalon.name,
      description: demoSalon.slogan,
      telephone: demoSalon.phone,
      url: window.location.origin + path,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Ouagadougou",
        addressCountry: "BF",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 12.3714,
        longitude: -1.5197,
      },
      openingHours: "Mo-Sa 08:00-20:00, Su 09:00-18:00",
      priceRange: "4000-20000 XOF",
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        reviewCount: "127",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services de coiffure",
        itemListElement: demoServices.map((s) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: s.name,
            description: s.description,
          },
          price: s.price,
          priceCurrency: "XOF",
        })),
      },
      sameAs: [demoSalon.instagram],
    };

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.setAttribute("data-seo", "jsonld");
    script.textContent = JSON.stringify(jsonLd);
    document.head.appendChild(script);

    return () => {
      const el = document.querySelector('script[data-seo="jsonld"]');
      if (el) el.remove();
    };
  }, [fullTitle, fullDescription, path]);

  return null;
};

export default SEOHead;
