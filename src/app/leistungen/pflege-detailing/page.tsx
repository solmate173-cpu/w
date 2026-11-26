import Link from 'next/link'
import { Sparkles, CheckCircle, ArrowRight } from 'lucide-react'

const packages = [
  {
    name: 'Innenraum-Aufbereitung',
    price: 'ab 134,10 €',
    description: 'Für den Ort, an dem du jede Fahrt verbringst.',
    includes: [
      'Gründliches Saugen von Innenraum und Kofferraum',
      'Reinigung von Stoffsitzen und Fußmatten',
      'Pflege von Kunststoffflächen und Türverkleidungen',
      'Glasreinigung innen',
      'Luftdüsen & schwer erreichbare Stellen',
      'Geruchsneutralisierung auf Wunsch',
    ],
    bookingParams: 'leistung=pflege-detailing&angebot=innenraum',
  },
  {
    name: 'Innen- & Außenaufbereitung',
    price: 'ab 152,10 €',
    description: 'Ein gepflegter Begleiter. Innen wie außen.',
    includes: [
      'Alles aus Innenraum-Aufbereitung',
      'Schonende Handwäsche & Felgenreinigung',
      'Glasreinigung innen & außen',
      'Lackversiegelung (Wachs/Polymer)',
      'Reifenpflege & Kunststoffaußenpflege',
    ],
    bookingParams: 'leistung=pflege-detailing&angebot=innen-aussen',
    popular: true,
  },
  {
    name: 'Premium Detailing',
    price: 'ab 349,00 €',
    description: 'Für höchste Ansprüche bis ins Detail.',
    includes: [
      'Alles aus Innen- & Außenaufbereitung',
      'Zweistufige Politur (Defektkorrektur + Glanz)',
      'Motorraum-Reinigung (trocken)',
      'Lederreinigung & -pflege (falls vorhanden)',
      'Scheibenversiegelung',
      'Keramik-Sprühversiegelung als Topper',
    ],
    bookingParams: 'leistung=pflege-detailing&angebot=premium',
  },
]

const processSteps = [
  { step: '01', title: 'Fahrzeug-Check', desc: 'Zustand gemeinsam aufnehmen, Erwartungen abgleichen, Leistung festlegen.' },
  { step: '02', title: 'Grobreinigung', desc: 'Loser Schmutz, Staub, Steine entfernen – Basis für schonende Weiterarbeit.' },
  { step: '03', title: 'Feinreinigung', desc: 'Materialgerechte Reiniger für Sitz, Kunststoff, Glas, Leder, Teppich.' },
  { step: '04', title: 'Pflege & Schutz', desc: 'UV-Schutz, Imprägnierung, Lederpflege – Materialien bleiben elastisch & farbecht.' },
  { step: '05', title: 'Endkontrolle', desc: 'Gemeinsame Abnahme, Pflegehinweise für den Alltag, Fotodokumentation.' },
]

export default function PflegeDetailingPage() {
  return (
    <>
      <section className="page-intro">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Brotkrümelnavigation">
            <ol>
              <li><Link href="/" className="hover:text-primary-600">Startseite</Link></li>
              <li><Link href="/leistungen/" className="hover:text-primary-600">Leistungen</Link></li>
              <li><span aria-current="page">Pflege & Detailing</span></li>
            </ol>
          </nav>
          <p className="eyebrow"><span></span>PFLEGE. LEISTUNG ENTDECKEN</p>
          <h1>Wir holen<br /><span>die Tiefe zurück.</span></h1>
          <p>Vom sauberen Alltagsinnenraum bis zum Showcar-Detailing: Wir unterscheiden Schmutz, Flecken und Materialspuren und stimmen die Pflege darauf ab. Wähle das Paket, das zu deinem Fahrzeug passt.</p>
        </div>
      </section>

      <section className="section opening-offers" aria-label="Pflege & Detailing Pakete">
        <div className="container">
          <div className="section-top">
            <div className="section-heading reveal">
              <p className="eyebrow"><span></span>DIE PAKETE</p>
              <h2>Drei Stufen. Ein Ziel: Sauberkeit, die man spürt.</h2>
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
                  <Sparkles className="w-5 h-5 text-primary-500" />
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
              <p className="eyebrow"><span></span>WIE WIR ARBEITEN</p>
              <h2>Dein Fahrzeug in 5 Schritten.</h2>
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

      <section className="section bg-white">
        <div className="container">
          <div className="section-top">
            <div className="section-heading reveal">
              <p className="eyebrow"><span></span>HÄUFIGE FRAGEN</p>
              <h2>Klarheit vor dem Termin.</h2>
            </div>
          </div>
          <div className="max-w-3xl mx-auto">
            <details className="faq-list">
              <summary>Wie lange dauert eine Innenraum-Aufbereitung?</summary>
              <p>Je nach Paket und Fahrzeugzustand 2–6 Stunden. Premium Detailing kann einen ganzen Tag in Anspruch nehmen. Wir geben dir vorab einen Zeitrahmen.</p>
            </details>
            <details className="faq-list">
              <summary>Muss ich das Fahrzeug vorbereitet bringen?</summary>
              <p>Nein. Nimm nur persönliche Gegenstände mit. Wir kümmern uns um alles – vom Ausräumen bis zur Endkontrolle.</p>
            </details>
            <details className="faq-list">
              <summary>Werden Flecken garantiert entfernt?</summary>
              <p>Wir unterscheiden Fleck (lösbar) von Materialschaden (nicht lösbar). Bei Altflecken, Verfärbungen oder beschädigtem Gewebe klären wir das vorab ehrlich.</p>
            </details>
            <details className="faq-list">
              <summary>Ist eine Lederpflege im Preis enthalten?</summary>
              <p>Bei der Innenraum- und Innen-&-Außenaufbereitung pflegen wir Kunststoff & Stoff. Lederpflege ist im Premium Detailing enthalten oder als Zusatz buchbar.</p>
            </details>
            <details className="faq-list">
              <summary>Kann ich während der Arbeit warten?</summary>
              <p>Ja, wir haben einen Wartebereich mit WLAN & Getränken. Oder du nutzt unseren Hol- & Bringservice im Umkreis.</p>
            </details>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container cta-inner reveal">
          <p className="eyebrow">DEIN NÄCHSTES KAPITEL</p>
          <h2>BEREIT FÜR EINEN<br className="desktop-break" /> SAUBEREN START?</h2>
          <p>Wähle dein Paket, buche deinen Annahmetermin oder frag unverbindlich an.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/buchen/?leistung=pflege-detailing" className="btn-primary">
              Annahmetermin buchen
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link href="/kontakt/?leistung=pflege-detailing" className="btn-secondary">
              Erst Fragen klären
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}