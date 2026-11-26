import type { Metadata, Viewport } from 'next'
import '@/styles/globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  metadataBase: new URL('https://wagenstolz.de'),
  title: {
    default: 'Fahrzeugaufbereitung in Auetal | WAGENSTOLZ',
    template: '%s | WAGENSTOLZ Automotive Studio',
  },
  description: 'Professionelle Fahrzeugaufbereitung, Keramikversiegelung, PPF Lackschutzfolie, Smart Repair & Detailing in Auetal, Rinteln, Bückeburg, Stadthagen & Umgebung. Jetzt Termin anfragen!',
  keywords: [
    'Fahrzeugaufbereitung',
    'Keramikversiegelung',
    'PPF',
    'Lackschutzfolie',
    'Smart Repair',
    'Detailing',
    'Autoaufbereitung',
    'Auetal',
    'Rinteln',
    'Bückeburg',
    'Stadthagen',
    'Obernkirchen',
  ],
  authors: [{ name: 'WAGENSTOLZ Automotive Studio' }],
  creator: 'WAGENSTOLZ',
  publisher: 'WAGENSTOLZ Automotive Studio',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'de_DE',
    url: 'https://wagenstolz.de',
    siteName: 'WAGENSTOLZ Automotive Studio',
    title: 'Fahrzeugaufbereitung in Auetal | WAGENSTOLZ',
    description: 'Professionelle Fahrzeugaufbereitung, Keramikversiegelung, PPF Lackschutzfolie, Smart Repair & Detailing in Auetal & Umgebung.',
    images: [
      {
        url: '/images/og-default.jpg',
        width: 1200,
        height: 630,
        alt: 'WAGENSTOLZ Automotive Studio - Fahrzeugaufbereitung',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fahrzeugaufbereitung in Auetal | WAGENSTOLZ',
    description: 'Professionelle Fahrzeugaufbereitung, Keramikversiegelung, PPF Lackschutzfolie, Smart Repair & Detailing.',
    images: ['/images/og-default.jpg'],
  },
  verification: {
    google: 'google-site-verification-code',
  },
  other: {
    'theme-color': '#ea580c',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de" className="font-sans antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              name: 'WAGENSTOLZ Automotive Studio',
              image: 'https://wagenstolz.de/images/og-default.jpg',
              '@id': 'https://wagenstolz.de/#localbusiness',
              url: 'https://wagenstolz.de',
              telephone: '+49-159-05689634',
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
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <Header />
        <main className="min-h-screen pt-16 lg:pt-20">{children}</main>
        <Footer />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // Simple reveal animation on scroll
              const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                  if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                  }
                });
              }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

              document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
            `,
          }}
        />
      </body>
    </html>
  )
}