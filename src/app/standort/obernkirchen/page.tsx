import Link from 'next/link'
import { MapPin, Clock, Phone, Mail, Car, ArrowRight } from 'lucide-react'

const loc = { name: 'Obernkirchen', time: '12 min', desc: 'Über L442/B65 direkt nach Rehren/Auetal. Ihr Partner für Lackschutz & Pflege.' }

export default function StandortObernkirchenPage() {
  return (
    <>
      <section className="page-intro">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Brotkrümelnavigation">
            <ol>
              <li><Link href="/" className="hover:text-primary-600">Startseite</Link></li>
              <li><Link href="/leistungen/" className="hover:text-primary-600">Leistungen</Link></li>
              <li><span aria-current="page">Standort Obernkirchen</span></li>
            </ol>
          </nav>
          <p className="eyebrow"><span></span>OBERNKIRCHEN · SCHAUMBURGER LAND</p>
          <h1>Fahrzeugaufbereitung<br /><span>für Obernkirchen.</span></h1>
          <p>Über L442/B65 direkt nach Rehren/Auetal. Ihr Partner für Lackschutz & Pflege.</p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="reveal">
              <p className="text-lg text-dark-600 mb-6">
                WAGENSTOLZ in Auetal ist für Obernkirchen in nur <strong>12 min</strong> erreichbar.
                Über die L442/B65 führen kurze Wege zu professioneller Fahrzeugpflege, Keramikversiegelung, PPF Lackschutzfolie & Smart Repair.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-4 p-4 card">
                  <MapPin className="w-6 h-6 text-primary-500" />
                  <div>
                    <p className="font-medium text-dark-900">WAGENSTOLZ Automotive Studio</p>
                    <p className="text-dark-600">Rehrener Straße 28 · 31749 Auetal</p>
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
                  <MapPin className="w-5 h-5 mr-2" /> Bei Google Maps öffnen
                </a>
                <Link href="/kontakt/" className="btn-secondary">Projekt besprechen</Link>
              </div>
            </div>
            <div className="reveal">
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-dark-100 flex items-center justify-center">
                <div className="text-center p-8">
                  <MapPin className="w-16 h-16 text-primary-300 mx-auto mb-4" />
                  <p className="text-dark-500">Karte lädt bei Google Maps</p>
                  <a href="https://www.google.com/maps?cid=7179942944674704358" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline mt-4 inline-block">
                    Karte in groß öffnen →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container cta-inner reveal">
          <p className="eyebrow">DEIN NÄCHSTES KAPITEL</p>
          <h2>AUS OBERNKIRCHEN IN<br className="desktop-break" /> 12 MIN BEI UNS.</h2>
          <p>Wähle deine Leistung, buche deinen Annahmetermin oder frag unverbindlich an.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/buchen/" className="btn-primary">Annahmetermin buchen<ArrowRight className="ml-2 w-5 h-5" /></Link>
            <Link href="/kontakt/" className="btn-secondary">Erst Fragen klären</Link>
          </div>
        </div>
      </section>
    </>
  )
}