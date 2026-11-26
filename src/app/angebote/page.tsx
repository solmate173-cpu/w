import Link from 'next/link'
import { CheckCircle } from 'lucide-react'

const offers = [
  {
    id: 'innenraum',
    number: '01',
    pillar: 'PFLEGE.',
    title: 'Innenraum. Neu erleben.',
    description: 'Für den Ort, an dem du jede Fahrt verbringst.',
    price: '134,10',
    includes: [
      'Gründliches Saugen von Innenraum und Kofferraum',
      'Reinigung von Stoffsitzen und Fußmatten',
      'Pflege von Kunststoffflächen und Türverkleidungen',
      'Glasreinigung innen',
    ],
    bookingParams: 'leistung=pflege-detailing&angebot=innenraum',
  },
  {
    id: 'innen-aussen',
    number: '02',
    pillar: 'PFLEGE. SCHUTZ.',
    title: 'Frischer Auftritt. Rundum.',
    description: 'Ein gepflegter Begleiter. Innen wie außen.',
    price: '152,10',
    includes: [
      'Schonende Handwäsche und Felgenreinigung',
      'Innenraum saugen, Oberflächen reinigen',
      'Glasreinigung innen und außen',
      'Lackversiegelung und Reifenpflege',
    ],
    bookingParams: 'leistung=pflege-detailing&angebot=innen-aussen',
  },
  {
    id: 'keramik',
    number: '03',
    pillar: 'SCHUTZ. PERFEKTION.',
    title: 'Lacktiefe. Die bleibt.',
    description: 'Gezielt vorbereiten. Mit Keramik schützen.',
    price: '629,10',
    includes: [
      'Handwäsche und Lackdekontamination',
      'Einstufige Glanzpolitur',
      'Vorbereitung und Entfettung der Lackflächen',
      'Keramikversiegelung der lackierten Außenflächen',
    ],
    bookingParams: 'leistung=schutz-versiegelung&angebot=keramik',
  },
]

const winterPackages = [
  {
    name: 'Winter-Schutz S',
    price: '149 €',
    description: 'Grundschutz für die kalte Jahreszeit',
    includes: ['Intensive Handwäsche', 'Keramik-Sprühversiegelung', 'Unterbodenwäsche', 'Reifenpflege'],
    cta: 'S anfragen',
  },
  {
    name: 'Winter-Schutz M',
    price: '349 €',
    description: 'Erweiterter Schutz mit Politur',
    includes: ['Alles aus S', '1-Step-Politur', 'Scheibenversiegelung', 'Felgenversiegelung'],
    cta: 'M anfragen',
    popular: true,
  },
  {
    name: 'Winter-Schutz L',
    price: '599 €',
    description: 'Rundum-Sorglos-Paket',
    includes: ['Alles aus M', 'Komplette Keramikversiegelung', 'Felgenversiegelung', 'Innenraum-Schutz'],
    cta: 'L anfragen',
  },
]

export default function AngebotePage() {
  return (
    <>
      <section className="page-intro">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Brotkrümelnavigation">
            <ol>
              <li><Link href="/" className="hover:text-primary-600">Startseite</Link></li>
              <li><span aria-current="page">Angebote</span></li>
            </ol>
          </nav>
          <p className="eyebrow"><span></span>PFLEGE. SCHUTZ. PERFEKTION.</p>
          <h1>Transparente Pakete.<br /><span>Faire Preise.</span></h1>
          <p>Unsere Eröffnungsangebote 2026 und saisonale Winter-Pakete. 10% günstiger als die Konkurrenz vor Ort – garantiert. Wähle das Paket, das zu deinem Fahrzeug und deinem Budget passt.</p>
        </div>
      </section>

      <section className="opening-offers section" aria-label="Eröffnungsangebote 2026">
        <div className="container">
          <div className="section-top">
            <div className="section-heading reveal">
              <p className="eyebrow"><span></span>2026. AUETAL. EIN NEUES KAPITEL.</p>
              <h2>Drei Pakete. Für deinen Wagenstolz.</h2>
              <p className="muted section-description">Innenraumpflege, ein frischer Auftritt rundum oder Keramikschutz für den Lack. Entdecke unsere Eröffnungspakete und wähle, was deinem Fahrzeug guttut.</p>
            </div>
          </div>
          <h2 className="offer-validity">ERÖFFNUNGSANGEBOTE 2026<span>Gültig bis <time dateTime="2026-12-31">31.12.2026</time></span></h2>
          <div className="offer-grid">
            {offers.map((offer, index) => (
              <article key={offer.id} className="offer-card reveal" style={{ transitionDelay: `${index * 100}ms` }}>
                <div className="offer-top">
                  <span>{offer.number} / {offer.pillar}</span>
                  <svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" aria-hidden="true"><path d="M4 16 16 4M4 4h12v12" /></svg>
                </div>
                <h3>{offer.title}</h3>
                <p className="offer-description">{offer.description}</p>
                <p className="offer-price"><span>ab</span><strong>{offer.price}</strong><span>€</span></p>
                <ul>
                  {offer.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="offer-actions">
                  <Link href={`/buchen/?${offer.bookingParams}`} className="btn-primary">Annahmetermin buchen</Link>
                  <Link href={`/kontakt/?${offer.bookingParams}`} className="btn-secondary">Angebot anfragen</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-dark-50" aria-label="Winter-Pakete">
        <div className="container">
          <div className="text-center mb-16">
            <span className="inline-block px-3 py-1 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-4">Saisonale Aktion</span>
            <h2 className="section-title">Winter-Schutz Pakete</h2>
            <p className="section-subtitle mx-auto">Bereiten Sie Ihr Fahrzeug optimal auf die kalte Jahreszeit vor. Streusalz, Splitt & Frost – wir schützen was Ihnen wichtig ist.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {winterPackages.map((pkg, index) => (
              <article key={pkg.name} className={`card p-6 relative reveal ${pkg.popular ? 'ring-2 ring-primary-500' : ''}`} style={{ transitionDelay: `${index * 100}ms` }}>
                {pkg.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary-600 text-white text-sm font-medium rounded-full">
                    Beliebt
                  </span>
                )}
                <h3 className="text-xl font-bold text-dark-900 mb-1">{pkg.name}</h3>
                <p className="text-dark-500 text-sm mb-4">{pkg.description}</p>
                <div className="text-4xl font-bold text-dark-900 mb-6">{pkg.price}</div>
                <ul className="space-y-3 mb-6">
                  {pkg.includes.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-dark-600">
                      <CheckCircle className="w-5 h-5 text-primary-500 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href="/kontakt" className={`w-full text-center ${pkg.popular ? 'btn-primary' : 'btn-secondary'}`}>
                  {pkg.cta}
                </Link>
              </article>
            ))}
          </div>
          <p className="text-center text-sm text-dark-500 mt-8 max-w-2xl mx-auto">
            * Preise sind Einstiegspreise. Fahrzeuggröße & Zustand können den Aufwand beeinflussen – wir klären das transparent vorab.
          </p>
        </div>
      </section>

      <section className="cta-section">
        <div className="container cta-inner reveal">
          <p className="eyebrow">DEIN NÄCHSTES KAPITEL</p>
          <h2>WAS KÖNNEN WIR FÜR<br className="desktop-break" /> DEIN FAHRZEUG TUN?</h2>
          <p>Von der professionellen Aufbereitung über Schutz und Individualisierung bis zur technischen Nachrüstung – erzähl uns, was du mit deinem Fahrzeug vorhast.</p>
          <Link href="/kontakt/" className="btn-primary">Projekt besprechen</Link>
          <div className="cta-address">
            <span>WAGENSTOLZ · Rehrener Straße 28 · 31749 Auetal</span>
            <span>Seit 2001.</span>
          </div>
        </div>
      </section>
    </>
  )
}