import { canonicalUrl, homeFaqs, seoConfig } from '@/lib/seoConfig';

export function getSiteGraphSchema() {
  const organizationId = `${seoConfig.baseUrl}/#organization`;
  const websiteId = `${seoConfig.baseUrl}/#website`;
  const localBusinessId = `${seoConfig.baseUrl}/#localbusiness`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': organizationId,
        name: seoConfig.company.name,
        legalName: seoConfig.company.legalName,
        alternateName: seoConfig.brandAliases,
        slogan: seoConfig.company.slogan,
        description: seoConfig.company.description,
        disambiguatingDescription: seoConfig.company.disambiguatingDescription,
        additionalType: 'https://en.wikipedia.org/wiki/Software_company',
        url: canonicalUrl('/'),
        logo: {
          '@type': 'ImageObject',
          url: `${seoConfig.baseUrl}/logo-square.png`,
          width: 512,
          height: 512,
        },
        image: `${seoConfig.baseUrl}/og-image.png`,
        email: seoConfig.company.email,
        telephone: seoConfig.company.phone,
        foundingDate: seoConfig.company.founded,
        foundingLocation: {
          '@type': 'Place',
          name: 'Noida, Uttar Pradesh, India',
        },
        knowsAbout: seoConfig.knowsAbout,
        brand: {
          '@type': 'Brand',
          name: seoConfig.brandName,
          url: canonicalUrl('/'),
          logo: `${seoConfig.baseUrl}/logo-square.png`,
        },
        sameAs: [
          seoConfig.socialMedia.linkedin,
          seoConfig.socialMedia.twitter,
          seoConfig.socialMedia.facebook,
          seoConfig.socialMedia.github,
        ],
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: seoConfig.company.phone,
          contactType: 'customer service',
          email: seoConfig.company.email,
          areaServed: 'IN',
          availableLanguage: ['English', 'Hindi'],
        },
        address: {
          '@type': 'PostalAddress',
          streetAddress: seoConfig.locations.primary.address,
          addressLocality: seoConfig.locations.primary.city,
          addressRegion: seoConfig.locations.primary.state,
          postalCode: seoConfig.locations.primary.zipCode,
          addressCountry: 'IN',
        },
        areaServed: [
          { '@type': 'City', name: 'Noida' },
          { '@type': 'City', name: 'Delhi' },
          { '@type': 'AdministrativeArea', name: 'Delhi NCR' },
        ],
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: canonicalUrl('/'),
        name: seoConfig.brandName,
        alternateName: seoConfig.brandAliases,
        description: seoConfig.company.description,
        inLanguage: 'en-IN',
        publisher: { '@id': organizationId },
      },
      {
        '@type': ['LocalBusiness', 'ProfessionalService'],
        '@id': localBusinessId,
        name: seoConfig.company.name,
        alternateName: seoConfig.brandAliases,
        image: `${seoConfig.baseUrl}/og-image.png`,
        logo: `${seoConfig.baseUrl}/logo-square.png`,
        description: seoConfig.company.description,
        disambiguatingDescription: seoConfig.company.disambiguatingDescription,
        knowsAbout: seoConfig.knowsAbout,
        url: canonicalUrl('/'),
        telephone: seoConfig.company.phone,
        email: seoConfig.company.email,
        priceRange: '$$',
        address: {
          '@type': 'PostalAddress',
          streetAddress: seoConfig.locations.primary.address,
          addressLocality: seoConfig.locations.primary.city,
          addressRegion: seoConfig.locations.primary.state,
          postalCode: seoConfig.locations.primary.zipCode,
          addressCountry: 'IN',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: seoConfig.locations.primary.latitude,
          longitude: seoConfig.locations.primary.longitude,
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '09:00',
            closes: '18:00',
          },
        ],
        areaServed: ['Noida', 'Delhi', 'Delhi NCR'],
        parentOrganization: { '@id': organizationId },
      },
    ],
  };
}

export function getHomeFaqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: homeFaqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function getBrandPageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    '@id': `${canonicalUrl('/vlp-technologies')}#about`,
    url: canonicalUrl('/vlp-technologies'),
    name: 'VLP Technologies Software Company',
    description: seoConfig.company.description,
    inLanguage: 'en-IN',
    isPartOf: { '@id': `${seoConfig.baseUrl}/#website` },
    about: { '@id': `${seoConfig.baseUrl}/#organization` },
    mainEntity: { '@id': `${seoConfig.baseUrl}/#organization` },
  };
}

export function getBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}
