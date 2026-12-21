import { SITE_URL, homeMeta, services, faqs } from '../data/home'

// schema.org-data för startsidan: Organization + LocalBusiness (ProfessionalService) i Göteborg,
// grundaren, de tre tjänsterna och FAQ. Byggs från samma data som sidan visar.

const ORG_ID = `${SITE_URL}/#organisation`

const graph = [
  {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': ORG_ID,
    name: 'STYR',
    alternateName: 'STYR Media',
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/logo-teal.png`,
    image: homeMeta.image,
    email: 'wilma@styrmedia.se',
    description:
      'STYR hjälper små och medelstora företag att växa med marknadsföring och automation: synlighet på Google och i AI-sök, hemsidor som konverterar och automatisk uppföljning av leads och kunder.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Göteborg',
      addressRegion: 'Västra Götalands län',
      addressCountry: 'SE',
    },
    areaServed: { '@type': 'City', name: 'Göteborg' },
    knowsAbout: [
      'Sökmotoroptimering',
      'Generative Engine Optimization',
      'Synlighet i AI-sök',
      'Hemsidor',
      'Konverteringsoptimering',
      'Marketing automation',
      'CRM',
      'Leadhantering',
      'Kundlojalitet',
      'AI-agenter',
    ],
    founder: { '@id': `${SITE_URL}/#wilma` },
    sameAs: ['https://www.linkedin.com/company/styrmedia'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Tjänster',
      itemListElement: services.map(s => ({
        '@type': 'Offer',
        itemOffered: { '@id': `${SITE_URL}/#tjanst-${s.num}` },
      })),
    },
  },
  {
    '@type': 'Person',
    '@id': `${SITE_URL}/#wilma`,
    name: 'Wilma Deleryd',
    jobTitle: 'Grundare',
    worksFor: { '@id': ORG_ID },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Handelshögskolan i Göteborg' },
  },
  ...services.map(s => ({
    '@type': 'Service',
    '@id': `${SITE_URL}/#tjanst-${s.num}`,
    name: s.schemaName,
    alternateName: s.title,
    description: s.body,
    serviceType: s.schemaName,
    provider: { '@id': ORG_ID },
    areaServed: { '@type': 'City', name: 'Göteborg' },
    ...(s.to ? { url: `${SITE_URL}${s.to}` } : {}),
  })),
  {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#webbplats`,
    url: `${SITE_URL}/`,
    name: 'STYR',
    inLanguage: 'sv-SE',
    publisher: { '@id': ORG_ID },
  },
  {
    '@type': 'FAQPage',
    '@id': `${SITE_URL}/#faq`,
    inLanguage: 'sv-SE',
    mainEntity: faqs.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  },
]

const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')

export default function HomeStructuredData() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
