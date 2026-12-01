import { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle, Wrench, Sparkles, Car, Clock, Euro } from 'lucide-react'
import { JsonLd as Schema, getServiceSchema } from '@/components/Schema'

export const metadata: Metadata = {
  title: 'Smart Repair Auetal | WAGENSTOLZ',
  description: 'Smart Repair Auetal – Kratzer, Dellen, Steinschlag punktgenau reparieren. Ab 134€, bis 70% günstiger als Lackiererei. 10% Preisvorteil. Anfragen!',
}

const features = [
  { icon: Wrench, title: 'Kratzerentfernung', desc: 'Lackkratzer, Parkrempler & Scheuerstellen punktgenau ausbessern – farbgenau & unsichtbar' },
  { icon: Car, title: 'Dellendrücken (PDR)', desc: 'Kleine Dellen & Hagelschaden ohne Lackieren entfernen – Originallack bleibt erhalten' },
  { icon: Sparkles, title: 'Steinschlag-Reparatur', desc: 'Steinschläge in der Windschutzscheibe fachgerecht reparieren – verhindert Rissausbreitung' },
  { icon: CheckCircle, title: 'Farbgenaue Lackierung', desc: 'Original-Farbcode wird verwendet – Reparaturstelle ist nachher unsichtbar' },
  { icon: Clock, title: 'Meist in 1 Tag fertig', desc: 'Kein tagelanger Werkstattaufenthalt – Abgabe morgens, Abholung nachmittags' },
  { icon: Euro, title: 'Bis zu 70% günstiger', desc: 'Im Vergleich zur klassischen Lackiererei sparen Sie massiv Kosten & Zeit' },
]

const faqs = [
  { q: 'Welche Schäden kann Smart Repair beheben?', a: 'Kratzer (bis Lackgrundierung), kleine Dellen (bis 3 cm), Steinschläge in der Scheibe, Parkrempler, Hagelschäden. Tiefe Risse oder gerissener Lack brauchen Lackierung.' },
  { q: 'Wie lange dauert die Reparatur?', a: 'Meist 2–6 Stunden. Kleine Kratzer in 30 Min, Dellendrücken 1–2 Std. Wir geben vorab einen genauen Zeitrahmen.' },
  { q: 'Ist die Reparatur wirklich unsichtbar?', a: 'Bei fachgerechter Ausführung: ja. Wir nutzen Original-Farbcode, mehrschichtigen Lackaufbau & Klarlack. Bei direktem Licht & Nahsicht minimal sichtbar.' },
  { q: 'Übernimmt die Versicherung Smart Repair?', a: 'Bei Teilkasko (Steinschlag) meist ja – oft sogar ohne Selbstbeteiligung. Bei Parkremplern (Vollkasko) kommt es auf den Vertrag an. Wir helfen bei Abwicklung.' },
]

const serviceSchema = getServiceSchema({
  name: 'Smart Repair',
  description: 'Kostengünstige Instandsetzung kleiner Lackschäden ohne Neulackierung. Kratzer, Parkrempler, Steinschläge & Dellen – wir reparieren punktgenau. Farbgenau, schnell & bis zu 70% günstiger als Lackiererei.',
  price: 'ab 134,10 €',
  category: 'Fahrzeuginstandsetzung & Reparatur',
  features: ['Kratzerentfernung', 'Dellendrücken (PDR)', 'Steinschlag-Reparatur', 'Farbgenaue Lackierung', 'Meist in 1 Tag fertig', 'Bis zu 70% günstiger'],
  url: '/leistungen/smart-repair',
  image: '/images/smart-repair-auetal-1.svg',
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
            <h1 className="text-4xl sm:text-5xl font-display font-bold text-dark-900 mb-6">Smart Repair</h1>
            <p className="text-lg text-dark-600 mb-8 max-w-2xl mx-auto">Kostengünstige Instandsetzung kleiner Schäden – Kratzer, Dellen, Steinschlag. Ab <strong>134,10 €</strong>.</p>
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
          <h2 className="text-3xl font-display font-bold mb-4">Spuren gehen. Charakter bleibt.</h2>
          <p className="text-primary-100 text-lg mb-8 max-w-2xl mx-auto">Kratzer, Delle, Steinschlag? Wir reparieren punktgenau, farbgenau & bis zu 70% günstiger als Lackiererei.</p>
          <Link href="/kontakt" className="btn-primary bg-white text-primary-600 hover:bg-primary-50">Jetzt unverbindlich anfragen</Link>
        </div>
      </section>
    </>
  )
}