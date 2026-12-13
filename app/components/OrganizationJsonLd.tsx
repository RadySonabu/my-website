import { SITE_DESCRIPTION, SITE_URL } from "../lib/seo";

export default function OrganizationJsonLd() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Ubanox",
    url: SITE_URL,
    logo: `${SITE_URL}/logo-email.png`,
    description: SITE_DESCRIPTION,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Metro Manila",
      addressCountry: "PH",
    },
    founder: {
      "@type": "Person",
      name: "Ardy Ubanos",
      jobTitle: "Founder",
      sameAs: ["https://www.linkedin.com/in/ardy-ubanos/"],
    },
    knowsAbout: [
      "Artificial Intelligence",
      "Large Language Models",
      "Software Development",
      "Python",
      "Workflow Automation",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
    />
  );
}
