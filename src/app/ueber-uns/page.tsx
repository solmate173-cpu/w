import Link from 'next/link'
import { MapPin, Clock, Award, Heart } from 'lucide-react'

const timeline = [
  {
    year: '2001',
    title: 'Hannover. Der Anfang.',
    description: 'Hier beginnt die Geschichte. Professionelle Fahrzeugpflege, handwerkliche Erfahrung und der Anspruch, den Zustand eines Fahrzeugs sichtbar zu verbessern.',
  },
  {
    year: '2001–2025',
    title: 'Erfahrung, die bleibt.',
    description: 'Materialkenntnis, technisches Verständnis und ein Blick für Details entstehen über Jahre. Man kann Erfahrung nicht beschleunigen.',
  },
  {
    year: '2026',
    title: 'Auetal. Ein neues Kapitel.',
    description: 'Mit dem Standort in der Rehrener Straße 28 beginnt ein neues Kapitel. Die Erfahrung aus Hannover kommt mit.',
  },
  {
    year: 'Heute',
    title: 'Mehr als Fahrzeugpflege.',
    description: 'WAGENSTOLZ verbindet Pflege, Schutz, Individualisierung und moderne Fahrzeugtechnik. Mit Aufmerksamkeit für das Ganze – und jedes Detail.',
  },
]

const values = [
  { icon: Heart, title: 'PFLEGE.', description: 'Professionelle Fahrzeugpflege und Aufbereitung für einen Zustand, den man sieht und spürt.' },
  { icon: Award, title: 'SCHUTZ.', description: 'Versiegelungen, Lackschutzfolie, Werterhalt und moderne Sicherheitslösungen. Damit Gutes erhalten bleibt.' },
  { icon: Clock, title: 'PERFEKTION.', description: 'Detailarbeit, Individualisierung, Technik und der Anspruch, Lösungen sauber umzusetzen.' },
]

export default function UeberUnsPage() {
  return (
    <>
      <section className="page-intro">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Brotkrümelnavigation">
            <ol>
              <li><Link href="/" className="hover:text-primary-600">Startseite</Link></li>
              <li><span aria-current="page">Über uns</span></li>
            </ol>
          </nav>
          <p className="eyebrow"><span></span>VON HANNOVER NACH AUETAL</p>
          <h1>Erfahrung, die man<br /><span>nicht abkürzen kann.</span></h1>
          <p>Ein neuer Standort. Dieselbe Aufmerksamkeit fürs Detail. Unsere Geschichte begann in Hannover und geht in Auetal weiter.</p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="eyebrow"><span></span>MEHR ALS EIN FORTBEWEGUNGSMITTEL</p>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-dark-900 mb-6">
                WENN AUS EINEM AUTO<br /><span>WAGENSTOLZ</span> WIRD.
              </h2>
              <div className="space-y-4 text-lg text-dark-600">
                <p className="font-semibold">Es zählt, was dir an deinem Fahrzeug liegt.</p>
                <p>Ein Fleck auf dem Sitz ist etwas anderes als verschlissenes Material. Eine matte Reflexion braucht einen anderen Blick als ein tiefer Kratzer. Wir unterscheiden Reinigung, Pflege, Schutz und Reparatur – damit der nächste Handgriff zu deinem Fahrzeug passt.</p>
                <p>Seit 2026 führt WAGENSTOLZ die in Hannover begonnene Geschichte in Auetal weiter. In der Rehrener Straße 28 besprechen wir, was sich für dein Fahrzeug sinnvoll verbinden lässt.</p>
              </div>
              <Link href="/kontakt/" className="text-link mt-6 inline-block">Projekt besprechen</Link>
            </div>
            <div className="relative aspect-[4/3] reveal">
              <picture className="media">
                <source type="image/avif" srcSet="/images/interior-640.avif 640w, /images/interior-1200.avif 1200w" sizes="100vw" />
                <img src="/images/interior-1200.webp" srcSet="/images/interior-640.webp 640w, /images/interior-1200.webp 1200w" sizes="100vw" alt="Mikrofasertuch bei der Pflege einer dunklen Türverkleidung" width="1920" height="1080" loading="lazy" decoding="async" />
              </picture>
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-xl p-6 max-w-md mx-auto">
                <p className="eyebrow text-primary-600 justify-center mb-2">PFLEGE BIS INS DETAIL</p>
                <p className="text-dark-600">Wir holen die Tiefe zurück.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-dark-50">
        <div className="container">
          <div className="pillars">
            {values.map((value, index) => (
              <div key={value.title} className="pillar reveal" style={{ transitionDelay: `${index * 100}ms` }}>
                <value.icon className="w-10 h-10 text-primary-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-dark-900 mb-2">{value.title}</h3>
                <p className="text-dark-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="history-section section">
        <div className="container">
          <div className="history-intro">
            <div className="section-heading reveal">
              <p className="eyebrow"><span></span>UNSERE GESCHICHTE</p>
              <h2>Erfahrung, die man nicht abkürzen kann.</h2>
              <p className="muted section-description">Ein neuer Standort. Dieselbe Aufmerksamkeit fürs Detail. Unsere Geschichte begann in Hannover und geht in Auetal weiter.</p>
            </div>
            <div className="history-number reveal"><span>SEIT</span>2001.</div>
          </div>
          <ol className="timeline timeline-compact">
            {timeline.map((item, index) => (
              <li key={item.year} className="reveal" style={{ transitionDelay: `${index * 100}ms` }}>
                <div className="timeline-year">{item.year}</div>
                <div className="timeline-point" aria-hidden="true"></div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section bg-dark-50">
        <div className="container text-center">
          <div className="section-heading reveal">
            <p className="eyebrow"><span></span>AUETAL · SCHAUMBURGER LAND</p>
            <h2>Fahrzeugaufbereitung<br /><span>in Auetal.</span></h2>
          </div>
          <div className="max-w-2xl mx-auto reveal">
            <p className="text-lg text-dark-600 mb-4">Innenraumreinigung, Handwäsche und Lackkorrektur: Wir stimmen die Autoaufbereitung auf den Zustand deines Fahrzeugs ab. Soll der neue Glanz länger erhalten bleiben, besprechen wir auch Keramikversiegelung und Lackschutzfolie.</p>
            <p className="text-lg text-dark-600 mb-6">Du findest WAGENSTOLZ in der Rehrener Straße 28 in 31749 Auetal. Für dein Fahrzeug aus Auetal, Rehren, Rinteln, Bückeburg, Obernkirchen oder Stadthagen führen kurze Wege zu Pflege und Schutz im Schaumburger Land. Unsere Erfahrung aus Hannover bringen wir seit 2001 mit.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="https://www.google.com/maps?cid=7179942944674704358" target="_blank" rel="noopener noreferrer" className="text-link">Standort bei Google Maps öffnen</a>
              <Link href="/blog/fahrzeugaufbereitung-auetal-hannover/" className="text-link">Autoaufbereitung in der Region: der Ratgeber</Link>
            </div>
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
    </>
  )
}