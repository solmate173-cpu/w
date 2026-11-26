import Link from 'next/link'
import { Shield, CheckCircle, Sparkles, ArrowRight } from 'lucide-react'

const packages = [
  {
    name: 'Keramikversiegelung',
    price: 'ab 629,10 €',
    description: 'Gezielt vorbereiten. Mit Keramik schützen.',
    includes: [
      'Handwäsche & Lackdekontamination (Eisenpartikel, Teer)',
      'Einstufige Glanzpolitur (Defekte reduzieren)',
      'Vorbereitung & Entfettung der Lackflächen (IPA)',
      'Keramikversiegelung der lackierten Außenflächen',
      'Scheibenversiegelung (Seiten & Heck)',
      'Felgenversiegelung (innen & außen)',
      'Pflegehinweise & Nachkontrolle nach 4 Wochen',
    ],
    bookingParams: 'leistung=schutz-versiegelung&angebot=keramik',
    popular: true,
  },
  {
    name: 'PPF Lackschutzfolie (Front)',
    price: 'ab 1.080 €',
    description: 'Unsichtbarer Schutz vor Steinschlag & Kratzern.',
    includes: [
      'Motorhaube, Kotflügel, Stoßfänger, Außenspiegel',
      'Selbstheilende Top-Coat-Schicht',
      '10 Jahre Herstellergarantie (Gelbfrei, Rissfrei)',
      'Präzise Plotter-Zuschnitte oder Hand-Schnitt',
      'Keramik-Topper als Abschluss',
    ],
    bookingParams: 'leistung=schutz-versiegelung&angebot=ppf-front',
  },
  {
    name: 'PPF Vollfolierung',
    price: 'auf Anfrage',
    description: 'Rundum-Schutz für Neuwagen & Sammlerfahrzeuge.',
    includes: [
      'Gesamter Lack inkl. Türen, Dach, Heck, Schweller',
      'Türgriffe, Einstiegsleisten, Ladekante',
      'Nahtlose Verlegung ohne sichtbare Kanten',
      'Keramikversiegelung auf der Folie',
      'Individuelle Beratung & Fahrzeug-Check vorab',
    ],
    bookingParams: 'leistung=schutz-versiegelung&angebot=ppf-voll',
  },
]

const comparison = [
  { feature: 'Schutz vor Steinschlag', ceramic: '✗', pff: '✓' },
  { feature: 'Schutz vor Kratzern (Waschanlage)', ceramic: '△', pff: '✓' },
  { feature: 'Hydrophobe Wirkung / Wasserabweisend', ceramic: '✓✓✓', pff: '✓' },
  { feature: 'Selbstheilend bei feinen Kratzern', ceramic: '✗', pff: '✓✓✓' },
  { feature: 'Glanz & Farbtiefe', ceramic: '✓✓✓', pff: '✓✓' },
  { feature: 'UV-Schutz / Lackalterung', ceramic: '✓✓', pff: '✓✓' },
  { feature: 'Einfache Reinigung', ceramic: '✓✓✓', pff: '✓✓' },
  { feature: 'Haltbarkeit', ceramic: '2–5 Jahre', pff: '7–10 Jahre' },
  { feature: 'Entfernbar ohne Lackschaden', ceramic: '—', pff: '✓' },
]

const processSteps = [
  { step: '01', title: 'Lack-Check & Beratung', desc: 'Lackdicke messen, Defekte dokumentieren, passendes System wählen.' },
  { step: '02', title: 'Dekontamination', desc: 'Eisenpartikel, Teer, Baumharz chemisch & mechanisch entfernen.' },
  { step: '03', title: 'Politur (nur Keramik)', desc: 'Defekte reduzieren, Glanz maximieren – Basis für Haftung.' },
  { step: '04', title: 'Versiegelung / Folierung', desc: 'Keramik: Schicht für Schicht auftragen, aushärten lassen. PPF: Nassverklebung, präzise anpassen.' },
  { step: '05', title: 'Top-Coat & Abnahme', desc: 'Keramik-Topper, Scheiben & Felgen versiegeln. Gemeinsame Kontrolle im Tageslicht.' },
]

export default function SchutzVersiegelungPage() {
  return (
    <>
      <section className="page-intro">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Brotkrümelnavigation">
            <ol>
              <li><Link href="/" className="hover:text-primary-600">Startseite</Link></li>
              <li><Link href="/leistungen/" className="hover:text-primary-600">Leistungen</Link></li>
              <li><span aria-current="page">Schutz & Versiegelung</span></li>
            </ol>
          </nav>
          <p className="eyebrow"><span></span>SCHUTZ. LEISTUNG ENTDECKEN</p>
          <h1>Ein guter Zustand<br /><span>verdient Schutz.</span></h1>
          <p>Keramikversiegelung für hydrophoben Glanz & einfache Pflege. PPF Lackschutzfolie für mechanischen Schutz vor Steinschlag & Kratzern. Wir beraten ehrlich, was zu deinem Fahrzeug & deiner Nutzung passt.</p>
        </div>
      </section>

      <section className="section opening-offers" aria-label="Schutz-Pakete">
        <div className="container">
          <div className="section-top">
            <div className="section-heading reveal">
              <p className="eyebrow"><span></span>DIE SYSTEM</p>
              <h2>Zwei Wege. Ein Ziel: Langzeitschutz.</h2>
            </div>
          </div>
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
                  <Shield className="w-5 h-5 text-primary-500" />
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
              <p className="eyebrow"><span></span>KERAMIK VS. PPF</p>
              <h2>Was schützt wovor?</h2>
              <p className="muted section-description">Kein System kann alles. Die Tabelle hilft, die passende Entscheidung zu treffen.</p>
            </div>
          </div>
          <div className="overflow-x-auto reveal">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-dark-300">
                  <th className="pb-3 font-medium text-dark-900">Eigenschaft</th>
                  <th className="pb-3 font-medium text-center text-dark-900">Keramik</th>
                  <th className="pb-3 font-medium text-center text-dark-900">PPF Folie</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row, index) => (
                  <tr key={row.feature} className="border-b border-dark-200 {index % 2 === 0 ? 'bg-white' : 'bg-dark-50'}">
                    <td className="py-3 font-medium text-dark-900">{row.feature}</td>
                    <td className="py-3 text-center text-dark-600">{row.ceramic}</td>
                    <td className="py-3 text-center text-dark-600">{row.pff}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-center text-sm text-dark-500 mt-6 max-w-2xl mx-auto">
            ✓✓✓ = Sehr gut · ✓✓ = Gut · ✓ = Basis · △ = Eingeschränkt · ✗ = Nicht gegeben · — = Nicht anwendbar
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          <div className="section-top">
            <div className="section-heading reveal">
              <p className="eyebrow"><span></span>WIE WIR ARBEITEN</p>
              <h2>Dein Lack in 5 Schritten.</h2>
            </div>
          </div>
          <div className="process-grid">
            {processSteps.map((step, index) => (
              <div key={step.title} className="process-step reveal" style={{ transitionDelay: `${index * 100}ms` }}>
                <span>{step.step} / VORBEREITUNG</span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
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
            <details className="faq-list">
              <summary>Wie lange hält eine Keramikversiegelung?</summary>
              <p>2–5 Jahre, abhängig von Pflege, Laufleistung & Umwelteinflüssen. Wir empfehlen jährliche Nachkontrolle & Topper-Auffrischung.</p>
            </details>
            <details className="faq-list">
              <summary>Kann man PPF wieder entfernen?</summary>
              <p>Ja, professionell entfernt hinterlässt PPF keinen Kleberest und schädigt den Lack nicht – Voraussetzung: fachgerechte Montage & Entfernung.</p>
            </details>
            <details className="faq-list">
              <summary>Muss der Lack neu sein für PPF?</summary>
              <p>Ideal: Neuwagen direkt nach Zulassung. Bei Gebrauchtwagen prüfen wir Lackdicke & Zustand. Feine Kratzer lassen sich vor der Folierung oft polieren.</p>
            </details>
            <details className="faq-list">
              <summary>Kann man Keramik & PPF kombinieren?</summary>
              <p>Ja. Keramik auf der PPF erhöht Hydrophobie & erleichtert Reinigung. Wir bieten das als Topper standardmäßig an.</p>
            </details>
            <details className="faq-list">
              <summary>Wie pflege ich ein keramikversiegeltes Fahrzeug?</summary>
              <p>Nur pH-neutrale Shampoos, keine Wachse, keine aggressiven Reiniger. Wir geben dir ein Pflege-Set & Anleitung mit.</p>
            </details>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container cta-inner reveal">
          <p className="eyebrow">DEIN NÄCHSTES KAPITEL</p>
          <h2>WELCHER SCHUTZ PASST<br className="desktop-break" /> ZU DEINEM FAHRZEUG?</h2>
          <p>Keramik für Glanz & Pflegeleichtigkeit. PPF für Steinschlag- & Kratzschutz. Oder beides kombiniert. Wir beraten dich ehrlich.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/buchen/?leistung=schutz-versiegelung" className="btn-primary">
              Annahmetermin buchen
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link href="/kontakt/?leistung=schutz-versiegelung" className="btn-secondary">
              Erst beraten lassen
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}