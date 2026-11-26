import Link from 'next/link'
import { MapPin, Clock, Phone, Mail, Car, CheckCircle, ArrowRight, Shield } from 'lucide-react'

export default function StandortAuetalPage() {
  return (
    <>
      <section className="page-intro">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Brotkrümelnavigation">
            <ol>
              <li><Link href="/" className="hover:text-primary-600">Startseite</Link></li>
              <li><Link href="/leistungen/" className="hover:text-primary-600">Leistungen</Link></li>
              <li><span aria-current="page">Standort Auetal</span></li>
            </ol>
          </nav>
          <p className="eyebrow"><span></span>AUETAL · SCHAUMBURGER LAND</p>
          <h1>Fahrzeugaufbereitung<br /><span>in Auetal.</span></h1>
          <p>Innenraumreinigung, Handwäsche und Lackkorrektur: Wir stimmen die Autoaufbereitung auf den Zustand deines Fahrzeugs ab. Soll der neue Glanz länger erhalten bleiben, besprechen wir auch Keramikversiegelung und Lackschutzfolie.</p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="reveal">
              <p className="text-lg text-dark-600 mb-6">
                Du findest WAGENSTOLZ in der <strong>Rehrener Straße 28</strong> in <strong>31749 Auetal</strong>.
                Für dein Fahrzeug aus Auetal, Rehren, Rinteln, Bückeburg, Obernkirchen oder Stadthagen führen kurze Wege zu Pflege und Schutz im Schaumburger Land.
                Unsere Erfahrung aus Hannover bringen wir seit 2001 mit.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-4 p-4 card">
                  <MapPin className="w-6 h-6 text-primary-500" />
                  <div>
                    <p className="font-medium text-dark-900">Rehrener Straße 28</p>
                    <p className="text-dark-600">31749 Auetal</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 card">
                  <Phone className="w-6 h-6 text-primary-500" />
                  <div>
                    <p className="font-medium text-dark-900"><a href="tel:+4915905689634" className="hover:text-primary-600">+49 159 05689634</a></p>
                    <p className="text-dark-600">Mo–Fr 08–18 Uhr · Sa 09–13 Uhr</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 card">
                  <Mail className="w-6 h-6 text-primary-500" />
                  <div>
                    <p className="font-medium text-dark-900"><a href="mailto:info@wagenstolz.de" className="hover:text-primary-600">info@wagenstolz.de</a></p>
                    <p className="text-dark-600">Antwort innerhalb 24h</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="https://www.google.com/maps?cid=7179942944674704358" target="_blank" rel="noopener noreferrer" className="btn-primary">
                  <MapPin className="w-5 h-5 mr-2" />
                  Bei Google Maps öffnen
                </a>
                <Link href="/kontakt/" className="btn-secondary">Projekt besprechen</Link>
              </div>
            </div>
            <div className="reveal">
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-dark-100 flex items-center justify-center">
                <div className="text-center p-8">
                  <MapPin className="w-16 h-16 text-primary-300 mx-auto mb-4" />
                  <p className="text-dark-500">Kartenansicht lädt bei Google Maps</p>
                  <a href="https://www.google.com/maps?cid=7179942944674704358" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline mt-4 inline-block">
                    Karte in groß öffnen →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-dark-50">
        <div className="container">
          <div className="section-top">
            <div className="section-heading reveal">
              <p className="eyebrow"><span></span>EINZUGSGEBIET</p>
              <h2>Kurze Wege für dein Fahrzeug.</h2>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: 'Auetal', slug: 'auetal', time: '0 min' },
              { name: 'Rehren', slug: 'auetal', time: '3 min' },
              { name: 'Rinteln', slug: 'rinteln', time: '10 min' },
              { name: 'Bückeburg', slug: 'bueckeburg', time: '12 min' },
              { name: 'Stadthagen', slug: 'stadthagen', time: '15 min' },
              { name: 'Obernkirchen', slug: 'obernkirchen', time: '12 min' },
              { name: 'Bad Eilsen', slug: 'auetal', time: '8 min' },
              { name: 'Luhden', slug: 'auetal', time: '5 min' },
            ].map((loc, index) => (
              <Link key={loc.name} href={`/standort/${loc.slug}/`} className="card p-6 text-center group hover:bg-primary-50 reveal" style={{ transitionDelay: `${index * 50}ms` }}>
                <MapPin className="w-8 h-8 text-primary-500 mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold text-dark-900 group-hover:text-primary-600 transition-colors">{loc.name}</h3>
                <p className="text-sm text-primary-600 font-medium">{loc.time} Anfahrt</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          <div className="section-top">
            <div className="section-heading reveal">
              <p className="eyebrow"><span></span>UNSERE LEISTUNGEN VOR ORT</p>
              <h2>Alles aus einer Hand in Auetal.</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Car, title: 'Fahrzeugaufbereitung', desc: 'Innen & Außen', href: '/pflege-detailing/' },
              { icon: Shield, title: 'Keramik & PPF', desc: 'Langzeitschutz', href: '/schutz-versiegelung/' },
              { icon: Car, title: 'Smart Repair', desc: 'Kratzer & Dellen', href: '/smart-repair/' },
            ].map((svc, index) => (
              <Link key={svc.title} href={svc.href} className="card p-6 reveal" style={{ transitionDelay: `${index * 100}ms` }}>
                <svc.icon className="w-10 h-10 text-primary-500 mb-4" />
                <h3 className="text-xl font-bold text-dark-900 mb-2">{svc.title}</h3>
                <p className="text-dark-600 mb-4">{svc.desc}</p>
                <span className="text-primary-600 font-medium">Mehr erfahren →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container cta-inner reveal">
          <p className="eyebrow">DEIN NÄCHSTES KAPITEL</p>
          <h2>BEREIT FÜR DEINEN<br className="desktop-break" /> TERMIN IN AUETAL?</h2>
          <p>Wähle deine Leistung, buche deinen Annahmetermin oder frag unverbindlich an.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/buchen/" className="btn-primary">
              Annahmetermin buchen
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link href="/kontakt/" className="btn-secondary">
              Erst Fragen klären
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}