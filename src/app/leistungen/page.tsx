import Link from 'next/link'
import { Sparkles, Shield, Car, Truck, Palette, Wrench, Lock, Gem, RotateCcw } from 'lucide-react'

const services = [
  {
    icon: Sparkles,
    number: '01',
    title: 'Pflege & Detailing',
    description: 'Wir holen die Tiefe zurück.',
    pillar: 'Pflege',
    href: '/pflege-detailing/',
  },
  {
    icon: Shield,
    number: '02',
    title: 'Schutz & Versiegelung',
    description: 'Ein guter Zustand verdient Schutz.',
    pillar: 'Schutz',
    href: '/schutz-versiegelung/',
  },
  {
    icon: Palette,
    number: '03',
    title: 'Folierung & Design',
    description: 'Deine Persönlichkeit. Neue Oberfläche.',
    pillar: 'Perfektion',
    href: '/folierung/',
  },
  {
    icon: Wrench,
    number: '04',
    title: 'Smart Repair',
    description: 'Spuren gehen. Charakter bleibt.',
    pillar: 'Pflege',
    href: '/smart-repair/',
  },
  {
    icon: RotateCcw,
    number: '05',
    title: 'Tuning & Individualisierung',
    description: 'Serienmäßig ist ein Ausgangspunkt.',
    pillar: 'Perfektion',
    href: '/tuning-individualisierung/',
  },
  {
    icon: Car,
    number: '06',
    title: 'Nachrüstung & Technik',
    description: 'Moderne Funktionen. Sauber integriert.',
    pillar: 'Perfektion',
    href: '/nachruestung/',
  },
  {
    icon: Lock,
    number: '07',
    title: 'Security & Fahrzeugschutz',
    description: 'Sicherheit weitergedacht.',
    pillar: 'Schutz',
    href: '/security/',
  },
  {
    icon: Gem,
    number: '08',
    title: 'Werterhalt',
    description: 'Pflege ist mehr als Optik.',
    pillar: 'Schutz',
    href: '/werterhalt/',
  },
  {
    icon: RotateCcw,
    number: '09',
    title: 'Räder & Zubehör',
    description: 'Der Auftritt beginnt am Rad.',
    pillar: 'Perfektion',
    href: '/raeder-zubehoer/',
  },
]

const processSteps = [
  {
    number: '01 / ZUSTAND',
    title: 'Was ist schon vorhanden?',
    description: 'Bekannte Nachlackierungen, vorhandene Folie oder Versiegelung und frühere Reparaturen beeinflussen die Vorbereitung. Bei Geruch oder Feuchtigkeit hilft auch die Angabe, wann das Problem auftritt. Erst die Ursache und Oberfläche einordnen, dann das Verfahren wählen.',
    link: { href: '/blog/auto-polieren-kratzer-entfernen/', label: 'Lackspuren richtig einordnen' },
  },
  {
    number: '02 / NUTZUNG',
    title: 'Was muss im Alltag passen?',
    description: 'Autobahnfahrten, Kinder, Tiere oder lange Standzeiten stellen andere Anforderungen. Plane bei Lackschutz die beanspruchten Flächen, bei einer Nachrüstung die gewünschten Funktionen. Auch deine spätere Pflegeroutine gehört zur Auswahl.',
    link: { href: '/blog/keramikversiegelung-oder-ppf/', label: 'Schutz nach Nutzung auswählen' },
  },
  {
    number: '03 / ZEITPLAN',
    title: 'Gibt es einen festen Anlass?',
    description: 'Nenne Rückgabe, Verkauf oder Reise mit dem geplanten Datum. Dein gebuchter Annahmetermin sichert die Fahrzeugannahme. Bearbeitungsdauer, Trocknung, Aushärtung und Abholung stimmen wir nach dem vorgesehenen Arbeitsumfang ab.',
    link: { href: '/blog/leasingrueckgabe-aufbereitung/', label: 'Eine Rückgabe vorbereiten' },
  },
]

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

export default function LeistungenPage() {
  return (
    <>
      <section className="page-intro">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Brotkrümelnavigation">
            <ol>
              <li><Link href="/" className="hover:text-primary-600">Startseite</Link></li>
              <li><span aria-current="page">Leistungen</span></li>
            </ol>
          </nav>
          <p className="eyebrow"><span></span>PFLEGE. SCHUTZ. PERFEKTION.</p>
          <h1>Dein Fahrzeug.<br /><span>Dein Ziel.</span></h1>
          <p>Du möchtest einen sauberen Innenraum, mehr Lackglanz oder ein Fahrzeug für die Rückgabe vorbereiten? Beginne bei dem Ergebnis, das dir wichtig ist. Hier findest du die passende Leistung, konkrete Pflegepakete und den Weg zur persönlichen Abstimmung in Auetal.</p>
          <Link href="#dein-ziel" className="btn-secondary button-outline">Passende Leistung finden</Link>
        </div>
      </section>

      <section id="dein-ziel" className="section">
        <div className="container">
          <div className="section-top">
            <div className="section-heading reveal">
              <p className="eyebrow"><span></span>MIT DEINEM WUNSCH BEGINNEN</p>
              <h2>Was möchtest du verändern?</h2>
            </div>
          </div>
          <div className="process-grid">
            {processSteps.map((step, index) => (
              <div key={step.title} className="process-step reveal" style={{ transitionDelay: `${index * 100}ms` }}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <Link href={step.link.href} className="text-link mt-4 inline-block">{step.link.label}</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-top">
            <div className="section-heading reveal">
              <p className="eyebrow"><span></span>DIE WAGENSTOLZ LEISTUNGSWELT</p>
              <h2>Dein nächster Schritt im Detail.</h2>
            </div>
          </div>
          <div className="service-grid">
            {services.map((service, index) => (
              <Link key={service.title} href={service.href} className="service-card reveal" style={{ transitionDelay: `${index * 50}ms` }}>
                <div className="card-number">
                  <span>{service.number}</span>
                  <span aria-hidden="true">+</span>
                </div>
                <service.icon className="w-8 h-8 text-primary-500 mb-4" />
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="card-pillar">{service.pillar} · Leistung entdecken</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-top">
            <div className="section-heading reveal">
              <p className="eyebrow"><span></span>DEIN VORHABEN PLANEN</p>
              <h2>Drei Fragen vor der Auswahl.</h2>
              <p className="muted section-description">Handwäsche vor Politur, Lackvorbereitung vor Versiegelung: Viele Arbeiten bauen aufeinander auf. Diese Fragen helfen, die Reihenfolge, den Umfang und deinen Besuch zu planen.</p>
            </div>
          </div>
          <div className="process-grid">
            {processSteps.map((step, index) => (
              <div key={step.title} className="process-step reveal" style={{ transitionDelay: `${index * 100}ms` }}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <Link href={step.link.href} className="text-link mt-4 inline-block">{step.link.label}</Link>
              </div>
            ))}
          </div>
          <div className="service-note card p-6 mt-12 reveal">
            <h3>Leistung gefunden oder noch eine Frage?</h3>
            <p>Im Kalender kannst du auch „Mehrere Leistungen“ oder „Persönliche Beratung“ auswählen und einen Annahmetermin verbindlich buchen. Wenn du zunächst Möglichkeiten oder den Umfang klären möchtest, beschreibe uns dein Vorhaben über das Kontaktformular.</p>
            <nav className="related mt-6 flex flex-wrap gap-4" aria-label="Deine Leistungsplanung">
              <Link href="/buchen/" className="btn-primary">Annahmetermin buchen</Link>
              <Link href="/kontakt/" className="btn-secondary">Vorhaben besprechen</Link>
              <Link href="/angebote/" className="btn-secondary">Preise & enthaltene Arbeiten</Link>
            </nav>
          </div>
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
            <Link href="/angebote/" className="text-link">Alle Eröffnungsangebote</Link>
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

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Startseite', item: 'https://wagenstolz.de/' },
              { '@type': 'ListItem', position: 2, name: 'Leistungen', item: 'https://wagenstolz.de/leistungen/' },
            ],
          }),
        }}
      />
    </>
  )
}