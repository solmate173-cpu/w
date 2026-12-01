/**
 * Schema.org JSON-LD utilities for WAGENSTOLZ
 * Server-side functions to generate structured data
 */

/**
 * LocalBusiness schema for WAGENSTOLZ
 * Enhanced with location-specific data for location pages
 */
export function getLocalBusinessSchema(location?: {
  name: string
  address: string
  phone: string
  latitude?: number
  longitude?: number
}) {
  const baseSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': 'https://wagenstolz.de/#localbusiness',
    name: 'WAGENSTOLZ Automotive Studio',
    image: 'https://wagenstolz.de/images/og-default.svg',
    url: 'https://wagenstolz.de',
    telephone: '+49-5752-XXXXXX',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Rehrener Straße 28',
      addressLocality: 'Auetal',
      addressRegion: 'Niedersachsen',
      postalCode: '31749',
      addressCountry: 'DE',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 52.2377,
      longitude: 9.1234,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '18:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Saturday',
        opens: '09:00',
        closes: '13:00',
      },
    ],
    priceRange: '€€',
    currenciesAccepted: 'EUR',
    paymentAccepted: 'Cash, Credit Card, EC Card',
    areaServed: [
      'Auetal',
      'Rinteln',
      'Bückeburg',
      'Stadthagen',
      'Obernkirchen',
      'Hannover',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Fahrzeugaufbereitung & Schutz',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Keramikversiegelung',
            description: 'Langzeitschutz für Lack mit hydrophoben Eigenschaften',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'PPF Lackschutzfolie',
            description: 'Unsichtbarer Schutz vor Steinschlag & Kratzern',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Smart Repair',
            description: 'Kostengünstige Instandsetzung kleiner Lackschäden',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Fahrzeugaufbereitung & Detailing',
            description: 'Professionelle Innen- & Außenreinigung',
          },
        },
      ],
    },
  }

  // If location-specific data provided, override address/geo
  if (location) {
    const [streetAddress, cityPostal] = location.address.split(', ')
    const [postalCode, addressLocality] = cityPostal.split(' ')
    
    return {
      ...baseSchema,
      name: `WAGENSTOLZ Automotive Studio - ${location.name}`,
      telephone: location.phone.replace(' ', '-').replace(' ', '-'),
      address: {
        '@type': 'PostalAddress',
        streetAddress: streetAddress || 'Rehrener Straße 28',
        addressLocality: addressLocality || 'Auetal',
        addressRegion: 'Niedersachsen',
        postalCode: postalCode || '31749',
        addressCountry: 'DE',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: location.latitude || 52.2377,
        longitude: location.longitude || 9.1234,
      },
    }
  }

  return baseSchema
}

/**
 * Service schema for service detail pages
 */
export function getServiceSchema(service: {
  name: string
  description: string
  price: string
  category: string
  features: string[]
  url: string
  image?: string
}) {
  // Handle prices like "auf Anfrage" or "ab X €"
  const priceValue = service.price
    .replace('ab ', '')
    .replace(' €', '')
    .replace(',', '.')
    .replace('auf Anfrage', '')
    .trim()
  
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.description,
    provider: {
      '@type': 'LocalBusiness',
      name: 'WAGENSTOLZ Automotive Studio',
      '@id': 'https://wagenstolz.de/#localbusiness',
    },
    serviceType: service.category,
    offers: {
      '@type': 'Offer',
      name: service.name,
      description: service.description,
      price: priceValue || undefined,
      priceCurrency: 'EUR',
      priceSpecification: priceValue ? {
        '@type': 'UnitPriceSpecification',
        price: parseFloat(priceValue),
        priceCurrency: 'EUR',
      } : undefined,
      availability: 'https://schema.org/InStock',
      validFrom: '2026-01-01',
      seller: {
        '@type': 'LocalBusiness',
        name: 'WAGENSTOLZ Automotive Studio',
        '@id': 'https://wagenstolz.de/#localbusiness',
      },
    },
    areaServed: [
      'Auetal',
      'Rinteln',
      'Bückeburg',
      'Stadthagen',
      'Obernkirchen',
      'Hannover',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${service.name} - Leistungen`,
      itemListElement: service.features.map((feature, index) => ({
        '@type': 'Offer',
        position: index + 1,
        itemOffered: {
          '@type': 'Service',
          name: feature,
        },
      })),
    },
    url: `https://wagenstolz.de${service.url}`,
    image: service.image ? `https://wagenstolz.de${service.image}` : 'https://wagenstolz.de/images/og-default.svg',
  }
}

/**
 * Product schema for offer/package pages
 */
export function getProductSchema(product: {
  name: string
  description: string
  price: string
  category: string
  includes: string[]
  url: string
  image?: string
  availability?: 'InStock' | 'OutOfStock' | 'PreOrder'
}) {
  const priceValue = product.price
    .replace('ab ', '')
    .replace(' €', '')
    .replace(',', '.')
    .trim()
  
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    brand: {
      '@type': 'Brand',
      name: 'WAGENSTOLZ Automotive Studio',
    },
    category: product.category,
    offers: {
      '@type': 'Offer',
      name: product.name,
      description: product.description,
      price: priceValue || undefined,
      priceCurrency: 'EUR',
      priceSpecification: priceValue ? {
        '@type': 'UnitPriceSpecification',
        price: parseFloat(priceValue),
        priceCurrency: 'EUR',
      } : undefined,
      availability: `https://schema.org/${product.availability || 'InStock'}`,
      validFrom: '2026-01-01',
      seller: {
        '@type': 'LocalBusiness',
        name: 'WAGENSTOLZ Automotive Studio',
        '@id': 'https://wagenstolz.de/#localbusiness',
      },
    },
    additionalProperty: product.includes.map((include, index) => ({
      '@type': 'PropertyValue',
      name: `Inklusivleistung ${index + 1}`,
      value: include,
    })),
    url: `https://wagenstolz.de${product.url}`,
    image: product.image ? `https://wagenstolz.de${product.image}` : 'https://wagenstolz.de/images/og-default.svg',
  }
}

/**
 * FAQPage schema for FAQ pages
 */
export function getFAQPageSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

/**
 * BreadcrumbList schema for navigation
 */
export function getBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `https://wagenstolz.de${item.url}`,
    })),
  }
}

/**
 * Organization schema for general company info
 */

export function getArticleSchema(article: {
  title: string
  description: string
  publishedTime: string
  modifiedTime: string
  author: string
  image: string
  url: string
  category: string
  tags: string[]
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    image: article.image.startsWith('http') ? article.image : `https://wagenstolz.de${article.image}`,
    datePublished: article.publishedTime,
    dateModified: article.modifiedTime,
    author: {
      '@type': 'Person',
      name: article.author,
    },
    publisher: {
      '@type': 'Organization',
      name: 'WAGENSTOLZ Automotive Studio',
      logo: {
        '@type': 'ImageObject',
        url: 'https://wagenstolz.de/images/logo.svg',
      },
    },
    articleSection: article.category,
    keywords: article.tags.join(', '),
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://wagenstolz.de${article.url}`,
    },
  }
}

/**
 * Organization schema for general company info
 */
export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'WAGENSTOLZ Automotive Studio',
    url: 'https://wagenstolz.de',
    logo: 'https://wagenstolz.de/images/logo.svg',
    sameAs: [
      'https://www.instagram.com/wagenstolz',
      'https://www.facebook.com/wagenstolz',
      'https://www.google.com/maps/place/WAGENSTOLZ+Automotive+Studio',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+49-5752-XXXXXX',
      contactType: 'customer service',
      availableLanguage: ['German', 'English'],
      hoursAvailable: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '18:00',
      },
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Rehrener Straße 28',
      addressLocality: 'Auetal',
      addressRegion: 'Niedersachsen',
      postalCode: '31749',
      addressCountry: 'DE',
    },
  }
}

/**
 * Renders JSON-LD script tag for server components
 * Use this in server components to output structured data
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data),
      }}
    />
  )
}