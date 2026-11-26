import Link from 'next/link'
import { CheckCircle, Clock, Car, Shield, AlertCircle, ArrowRight } from 'lucide-react'

const checklist = [
  { title: 'Schäden dokumentieren', items: ['Lackkratzer & Dellen fotografieren', 'Felgen & Reifen prüfen', 'Innenraum: Sitze, Teppich, Himmel', 'Navi, Klima, Elektronik testen'] },
  { title: 'Zustand bewerten', items: ['Was ist "normale Abnutzung"?', 'Was wird als Schaden gewertet?', 'Nachlackierungen & Reparaturen', 'Reifenprofil & Alter prüfen'] },
  { title: 'Aufbereitung planen', items: ['Smart Repair vs. Neulackierung', 'Innenraum: Flecken vs. Materialschaden', 'Scheiben: Steinschlag vs. Kratzer', 'Kosten-Nutzen abwägen'] },
  { title: 'Termin & Abwicklung', items: ['Rückgabetermin & Fristen kennen', 'Fahrzeug rechtzeitig bringen', 'Abnahmeprotokoll führen', 'Persönliche Daten & Zubehör entfernen'] },
]

const packages = [
  {
    name: 'Leasing-Check',
    price: 'ab 79,00 €',
    description: 'Zustandsanalyse vor der Rückgabe.',
    includes: [
      'Fahrzeug-Check: Lack, Innenraum, Reifen, Glas',
      'Schadenkategorisierung (Normal / Reparaturbedarf)',
      'Schriftlicher Bericht mit Fotodokumentation',
      'Empfehlung: Was lohnt sich, was nicht?',
    ],
    bookingParams: 'leistung=werterhalt&anlass=leasingrueckgabe',
  },
  {
    name: 'Leasing-Aufbereitung S',
    price: 'ab 199,00 €',
    description: 'Innenraum + Außenwäsche + Versiegelung.',
    includes: [
      'Alles aus Leasing-Check',
      'Gründliche Innenraum-Aufbereitung',
      'Handwäsche, Felgenreinigung, Glasversiegelung',
      'Lack-Schnellversiegelung (Polymer)',
    ],
    bookingParams: 'leistung=pflege-detailing&angebot=innen-aussen',
    popular: true,
  },
  {
    name: 'Leasing-Aufbereitung M',
    price: 'ab 349,00 €',
    description: 'Inkl. Politur & Smart Repair kleiner Schäden.',
    includes: [
      'Alles aus S',
      'Einstufige Glanzpolitur (Waschspuren entfernen)',
      'Smart Repair: bis 3 Kratzer/Dellen (Spot-Repair)',
      'Scheibenversiegelung + Felgenversiegelung',
    ],
    bookingParams: 'leistung=pflege-detailing&angebot=premium',
  },
]

const faqs = [
  { q: 'Wann sollte ich den Check machen lassen?', a: 'Ideal: 4–8 Wochen vor dem Rückgabetermin. So bleibt Zeit für eventuelle Reparaturen und Trocknungs-/Aushärtungszeiten bei Versiegelungen.' },
  { q: 'Was gilt als "normale Abnutzung"?', a: 'Kleine Steinschläge im Frontbereich, feine Waschspuren, leichte Sitzfalten, normale Reifenabnutzung (bis gesetzl. Mindestprofil). Das variiert aber je nach Leasinggeber – wir kennen die gängigen Kataloge.' },
  { q: 'Lohnt sich Smart Repair vor der Rückgabe?', a: 'Oft ja. Ein Spot-Repair (ca. 80–150 €) ist meist günstiger als die Leasinggeber-Abrechnung für denselben Schaden (oft 300–600 €). Wir prüfen das individuell.' },
  { q: 'Muss ich das Fahrzeug sauber abgeben?', a: 'Ja, die meisten Leasingverträge verlangen "gereinigten Zustand". Eine professionelle Innen- & Außenaufbereitung ist daher fast immer sinnvoll und spart Nachforderungen.' },
  { q: 'Übernehmt ihr die Kommunikation mit dem Leasinggeber?', a: 'Wir erstellen das Protokoll & die Fotodokumentation. Die finale Abgabe & Kommunikation bleibt beim Fahrzeughalter – wir bereiten alles so vor, dass Sie entspannt abgeben können.' },
]

export default function LeasingrueckgabePage() {
  return (
    <>
      <section className="page-intro">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Brotkrümelnavigation">
            <ol>
              <li><Link href="/" className="hover:text-primary-600">Startseite</Link></li>
              <li><Link href="/leistungen/" className="hover:text-primary-600">Leistungen</Link></li>
              <li><span aria-current="page">Leasingrückgabe</span></li>
            </ol>
          </nav>
          <p className="eyebrow"><span></span>LEASINGRÜCKGABE · PRIVAT & GEWERBLICH</p>
          <h1>Rückgabetermin steht?<br /><span>Zustand zuerst.</span></h1>
          <p>Innenraum, Lack und Gebrauchsspuren vor der Rückgabe beurteilen lassen. Wir stimmen die Aufbereitung auf dein Fahrzeug und die Rückgabebedingungen ab – damit du gezielt entscheidest, welche Arbeiten sinnvoll sind.</p>
        </div>
      </section>

      <section className="return-preview section bg-dark-50">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="return-preview-copy reveal">
              <p className="eyebrow"><span></span>DEIN NÄCHSTER SCHRITT</p>
              <h2>Fahrzeug. Termin.<br />Rückgabebedingungen.</h2>
              <p>Nenne Fahrzeug, Rückgabetermin und bekannte Spuren. Mit deinen Rückgabebedingungen können wir Pflege und mögliche Reparaturen gezielt einordnen – bei Privat- und Firmenfahrzeugen.</p>
              <Link href="/kontakt/?leistung=werterhalt&anlass=leasingrueckgabe" className="btn-primary mt-6 inline-block">
                Rückgabe besprechen
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
            <div className="return-preview-next card p-8 reveal">
              <span className="acquisition-label">VORBEREITUNGS-CHECKLISTE</span>
              <h3>4 Schritte zur entspannten Rückgabe.</h3>
              <p className="mt-4 text-dark-600">Die Checkliste hilft dir, den Überblick zu behalten. Wir gehen sie gemeinsam bei deinem Termin durch.</p>
              <div className="space-y-6 mt-8">
                {checklist.map((section, index) => (
                  <div key={section.title} className="border-t border-dark-200 pt-6">
                    <h4 className="font-semibold text-dark-900 mb-3 flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center text-sm font-medium">{index + 1}</span>
                      {section.title}
                    </h4>
                    <ul className="space-y-2 text-dark-600 text-sm">
                      {section.items.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-primary-500 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="opening-offers section" aria-label="Leasing-Rückgabe Pakete">
        <div className="container">
          <div className="section-top">
            <div className="section-heading reveal">
              <p className="eyebrow"><span></span>PAKETE FÜR DIE RÜCKGABE</p>
              <h2>Drei Stufen. Für deine Entscheidung.</h2>
              <p className="muted section-description">Vom reinen Check bis zur kompletten Aufbereitung mit Smart Repair. Wähle, was zu deinem Fahrzeug & Budget passt.</p>
            </div>
          </div>
          <h2 className="offer-validity">LEASING-RÜCKGABE PAKETE<span>Individuell kalkuliert</span></h2>
          <div className="offer-grid">
            {packages.map((pkg, index) => (
              <article key={pkg.name} className={`offer-card reveal ${pkg.popular ? 'ring-2 ring-primary-500' : ''}`} style={{ transitionDelay: `${index * 100}ms` }}>
                {pkg.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary-600 text-white text-sm font-medium rounded-full">
                    Beliebt
                  </span>
                )}
                <div className="offer-top">
                  <span>{pkg.name}</span>
                  <Car className="w-5 h-5 text-primary-500" />
                </div>
                <p className="offer-description">{pkg.description}</p>
                <p className="offer-price">{pkg.price}</p>
                <ul>
                  {pkg.includes.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-primary-500 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="offer-actions">
                  <Link href={`/buchen/?${pkg.bookingParams}`} className="btn-primary">Annahmetermin buchen</Link>
                  <Link href={`/kontakt/?${pkg.bookingParams}`} className="btn-secondary">Angebot anfragen</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-dark-50">
        <div className="container">
          <div className="section-top">
            <div className="section-heading reveal">
              <p className="eyebrow"><span></span>HÄUFIGE FRAGEN</p>
              <h2>Klarheit vor dem Termin.</h2>
            </div>
          </div>
          <div className="max-w-3xl mx-auto">
            {faqs.map((faq, index) => (
              <details key={faq.q} className="faq-list">
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container cta-inner reveal">
          <p className="eyebrow">DEIN NÄCHSTES KAPITEL</p>
          <h2>RÜCKGABE ENTSPANNT<br className="desktop-break" /> PLANEN.</h2>
          <p>Buche deinen Leasing-Check oder sprich unverbindlich mit uns über dein Fahrzeug.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/buchen/?leistung=werterhalt&anlass=leasingrueckgabe" className="btn-primary">
              Leasing-Check buchen
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link href="/kontakt/?leistung=werterhalt&anlass=leasingrueckgabe" className="btn-secondary">
              Erst beraten lassen
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}