import { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle, Shield, Sparkles, Car, Wrench, Sparkle } from 'lucide-react'
import { JsonLd as Schema, getServiceSchema } from '@/components/Schema'

export const metadata: Metadata = {
  title: 'PPF Lackschutzfolie Auetal | WAGENSTOLZ',
  description: 'PPF Lackschutzfolie Auetal – selbstheilend, Steinschlagschutz, 10 Jahre Garantie. Teil- & Vollfolierung. Ab 1.080€. 10% günstiger. Jetzt anfragen!',
}

const features = [
  { icon: Shield, title: 'Selbstheilend bei Kratzern', desc: 'Kleine Kratzer verschwinden durch Wärme (Sonne/Heißwasser) von selbst' },
  { icon: Sparkle, title: 'Unsichtbarer Steinschlagschutz', desc: 'Schützt Frontstoßfänger, Motorhaube, Kotflügel & Außenspiegel unsichtbar' },
  { icon: Car, title: 'Teil- oder Vollfolierung', desc: 'Schutz nur für exponierte Bereiche oder komplette Fahrzeugfolierung möglich' },
  { icon: CheckCircle, title: '10 Jahre Herstellergarantie', desc: 'Langzeitschutz mit Garantie auf Vergilbung, Rissbildung & Ablösung' },
  { icon: Wrench, title: 'Rückstandslos entfernbar', desc: 'Bei Bedarf rückstandsfrei entfernbar – Originallack bleibt unversehrt' },
  { icon: Sparkles, title: 'Glanzsteigerung inklusive', desc: 'Die Folie vertieft den Glanz und schützt gleichzeitig vor UV-Strahlung' },
]

const faqs = [
  { q: 'Wie lange hält PPF Folie?', a: 'Qualitativ hochwertige PPF hält 7–10 Jahre. Wir geben 10 Jahre Herstellergarantie auf Vergilbung, Rissbildung und Ablösung.' },
  { q: 'Kann man die Folie wieder entfernen?', a: 'Ja, die Folie ist rückstandslos entfernbar. Der Originallack bleibt dabei vollständig unversehrt.' },
  { q: 'Sieht man die Folie?', a: 'Nein, hochwertige PPF ist optisch unsichtbar. Sie vertieft sogar den Glanz des Lacks leicht.' },
  { q: 'Lohnt sich Teil- oder Vollfolierung?', a: 'Für maximalen Schutz empfiehlt sich Vollfolierung. Teilfolierung (Front, Spiegel, Kotflügel) schützt die exponiertesten Bereiche zu niedrigeren Kosten.' },
]

const serviceSchema = getServiceSchema({
  name: 'PPF Lackschutzfolie',
  description: 'Die selbstheilende Paint Protection Film (PPF) schützt exponierte Bereiche wie Frontstoßfänger, Motorhaube, Kotflügel & Außenspiegel. Unsichtbar, langlebig & mit 10 Jahren Garantie.',
  price: 'ab 1.080 €',
  category: 'Fahrzeugaufbereitung & Lackschutz',
  features: ['Selbstheilend bei Kratzern', 'Unsichtbarer Steinschlagschutz', 'Teil- oder Vollfolierung', '10 Jahre Herstellergarantie', 'Rückstandslos entfernbar', 'Glanzsteigerung inklusive'],
  url: '/leistungen/ppf',
  image: '/images/ppf-auetal-1.svg',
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
            <h1 className="text-4xl sm:text-5xl font-display font-bold text-dark-900 mb-6">PPF Lackschutzfolie</h1>
            <p className="text-lg text-dark-600 mb-8 max-w-2xl mx-auto">Unsichtbarer Steinschlagschutz, selbstheilend, 10 Jahre Garantie. Teil- oder Vollfolierung. Ab <strong>1.080 €</strong>.</p>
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
          <h2 className="text-3xl font-display font-bold mb-4">Ihr Lack verdient besten Schutz</h2>
          <p className="text-primary-100 text-lg mb-8 max-w-2xl mx-auto">Unsichtbar, selbstheilend, 10 Jahre Garantie. Jetzt beraten lassen & fairen Preis sichern.</p>
          <Link href="/kontakt" className="btn-primary bg-white text-primary-600 hover:bg-primary-50">Jetzt unverbindlich anfragen</Link>
        </div>
      </section>
    </>
  )
}