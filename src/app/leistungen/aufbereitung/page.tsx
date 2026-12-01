import { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle, Car, Sparkles, Droplets, Wind, Sun } from 'lucide-react'
import { JsonLd as Schema, getServiceSchema } from '@/components/Schema'

export const metadata: Metadata = {
  title: 'Fahrzeugaufbereitung Auetal | WAGENSTOLZ',
  description: 'Fahrzeugaufbereitung Auetal – Innen & Außen, Lederpflege, Versiegelung. Ab 152€. Full Detailing, Leasing-Rückgabe. 10% unter Konkurrenz. Termin buchen!',
}

const features = [
  { icon: Car, title: 'Außenwäsche & Trocknen', desc: 'Schonende Handwäsche mit pH-neutralem Shampoo, Felgenreinigung & Trocknen ohne Kratzer' },
  { icon: Sparkles, title: 'Felgen & Reifenpflege', desc: 'Bremsstaub-Entfernung, Felgenversiegelung & Reifenglanz für perfekten Auftritt' },
  { icon: Sparkles, title: 'Innenraum-Saugen & Shampoonieren', desc: 'Tiefenreinigung von Polstern, Teppichen, Fußmatten & Himmel – inkl. Fleckenentfernung' },
  { icon: Droplets, title: 'Lederreinigung & Pflege', desc: 'Spezielle Lederreinigung, Pflege & Imprägnierung – verhindert Austrocknen & Rissbildung' },
  { icon: Wind, title: 'Glasreinigung & Versiegelung', desc: 'Innen & außen streifenfreie Scheiben + Glasversiegelung für bessere Sicht bei Regen' },
  { icon: Sun, title: 'Lackversiegelung inklusive', desc: 'Wachse oder Polymer-Versiegelung für Glanz, Wasserabweisung & Schutz bis 6 Monate' },
]

const faqs = [
  { q: 'Was ist der Unterschied zur normalen Autowäsche?', a: 'Aufbereitung ist Tiefenreinigung & Pflege bis ins Detail: Polieren, Versiegeln, Lederpflege, Fleckenentfernung – nicht nur oberflächliches Waschen.' },
  { q: 'Wie lange dauert eine komplette Aufbereitung?', a: 'Je nach Fahrzeuggröße & Zustand 4–8 Stunden. Wir vereinbaren einen Annahmetermin & rufen an, wenn das Fahrzeug fertig ist.' },
  { q: 'Lohnt sich Aufbereitung vor Leasingrückgabe?', a: 'Definitiv. Eine professionelle Aufbereitung kostet oft weniger als die Nachberechnung des Leasinggebers für Verschmutzungen & Kratzer.' },
  { q: 'Entfernt Aufbereitung alle Kratzer?', a: 'Leichte Waschkratzer & Swirls werden durch Politur entfernt. Tiefe Kratzer brauchen Smart Repair oder Lackierung – wir beraten ehrlich.' },
]

const serviceSchema = getServiceSchema({
  name: 'Fahrzeugaufbereitung',
  description: 'Professionelle Innen- & Außenreinigung bis ins Detail. Vom Alltag bis zum Showcar. Sorgfalt bis ins Detail – auch für Leasingrückgabe & Verkaufsvorbereitung.',
  price: 'ab 152,10 €',
  category: 'Fahrzeugaufbereitung & Reinigung',
  features: ['Außenwäsche & Trocknen', 'Felgen & Reifenpflege', 'Innenraum-Saugen & Shampoonieren', 'Lederreinigung & Pflege', 'Glasreinigung & Versiegelung', 'Lackversiegelung inklusive'],
  url: '/leistungen/aufbereitung',
  image: '/images/fahrzeugaufbereitung-auetal-1.svg',
})

export default function Page() {
  return (
    <>
      <Schema data={serviceSchema} />
      <section className="relative bg-gradient-to-b from-primary-50 via-white to-white py-20 lg:py-32">
        <div className="container">
          <Link href="/leistungen" className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 mb-8">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            Zurück zu Leistungen
          </Link>
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl font-display font-bold text-dark-900 mb-6">Fahrzeugaufbereitung</h1>
            <p className="text-lg text-dark-600 mb-8 max-w-2xl mx-auto">Professionelle Innen- & Außenreinigung, Lederpflege, Versiegelung. Ab <strong>152,10 €</strong>.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/kontakt" className="btn-primary">Unverbindlich anfragen</Link>
              <Link href="/leistungen" className="btn-secondary">Zurück zu Leistungen</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container max-w-4xl">
          <h2 className="text-3xl font-display font-bold text-dark-900 text-center mb-12">Ihre Vorteile</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <div key={i} className="card p-6 reveal" style={{ transitionDelay: `${i * 100}ms` }}>
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-dark-900 mb-2">{feature.title}</h3>
                <p className="text-dark-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-dark-50">
        <div className="container max-w-3xl">
          <h2 className="text-3xl font-display font-bold text-dark-900 text-center mb-12">FAQ</h2>
          <dl className="space-y-6">
            {faqs.map((faq, i) => (
              <div key={i} className="card p-6">
                <dt className="font-semibold text-dark-900 mb-2">{faq.q}</dt>
                <dd className="text-dark-600">{faq.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="py-16 bg-primary-600 text-white">
        <div className="container text-center">
          <h2 className="text-3xl font-display font-bold mb-4">Ihr Fahrzeug verdient Aufmerksamkeit</h2>
          <p className="text-primary-100 text-lg mb-8 max-w-2xl mx-auto">Vom sauberen Innenraum bis zur Lackversiegelung – wir bringen Ihren Wagen wieder auf Neuzustand.</p>
          <Link href="/kontakt" className="btn-primary bg-white text-primary-600 hover:bg-primary-50">Jetzt Termin anfragen</Link>
        </div>
      </section>
    </>
  )
}