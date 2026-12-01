import { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle, Shield, Sparkles, Droplets, Sun, Clock } from 'lucide-react'
import { JsonLd as Schema, getServiceSchema } from '@/components/Schema'

export const metadata: Metadata = {
  title: 'Keramikversiegelung Auetal | WAGENSTOLZ',
  description: 'Professionelle Keramikversiegelung Auetal – bis 5 Jahre Schutz, 9H Härte, hydrophob. Ab 629€. 10% unter Konkurrenz. Jetzt unverbindlich anfragen!',
}

const features = [
  { icon: Shield, title: 'Bis zu 5 Jahre Haltbarkeit', desc: 'Langzeitschutz für Ihren Lack mit Herstellergarantie' },
  { icon: Sparkles, title: 'Extremer Tiefenglanz', desc: 'Spiegelglatter Hochglanz, der den Lack optisch vertieft' },
  { icon: Droplets, title: 'Hydrophober Easy-to-Clean-Effekt', desc: 'Wasser, Schmutz & Insekten perlen einfach ab – Wäsche wird zum Kinderspiel' },
  { icon: Sun, title: 'UV- & Chemikalienschutz', desc: 'Schützt vor Ausbleichen, Vogelexkrementen, Insekten & Straßensalz' },
  { icon: CheckCircle, title: 'Kratzfestigkeit 9H', desc: 'Extrem harte Oberfläche widersteht Waschkratzern & leichten Berührungen' },
  { icon: Clock, title: 'Werterhalt & Leasingfreundlich', desc: 'Erhält den Originallack – ideal für Leasingrückgabe & Wiederverkauf' },
]

const faqs = [
  { q: 'Wie lange hält eine Keramikversiegelung?', a: 'Bei fachgerechter Anwendung und Pflege 3–5 Jahre. Wir geben auf unsere Versiegelungen Herstellergarantie.' },
  { q: 'Kann man das Auto danach normal waschen?', a: 'Ja, sogar einfacher! Durch den hydrophoben Effekt perlen Wasser und Schmutz ab. Handwäsche oder schonende Maschinenwäsche sind ideal.' },
  { q: 'Lohnt sich das bei einem Leasingfahrzeug?', a: 'Absolut. Die Versiegelung schützt den Lack vor Kratzern und Umwelteinflüssen – bei der Rückgabe sparen Sie Nachlackierungskosten.' },
  { q: 'Wie lange dauert die Anwendung?', a: 'Je nach Fahrzeuggröße und Lackzustand 1–2 Tage. Wir bereiten den Lack gründlich vor (Waschen, Kneten, Polieren) bevor wir versiegeln.' },
]

const serviceSchema = getServiceSchema({
  name: 'Keramikversiegelung',
  description: 'Professionelle Keramikversiegelung schützt Ihren Lack bis zu 5 Jahre. Wasser, Schmutz & Insekten perlen einfach ab – der Easy-to-Clean-Effekt macht die Wäsche zum Kinderspiel.',
  price: 'ab 629,10 €',
  category: 'Fahrzeugaufbereitung & Lackschutz',
  features: ['Bis zu 5 Jahre Haltbarkeit', 'Extremer Tiefenglanz', 'Hydrophober Easy-to-Clean-Effekt', 'UV- & Chemikalienschutz', 'Kratzfestigkeit 9H', 'Werterhalt & Leasingfreundlich'],
  url: '/leistungen/keramikversiegelung',
  image: '/images/keramikversiegelung-auetal-1.svg',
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
            <h1 className="text-4xl sm:text-5xl font-display font-bold text-dark-900 mb-6">Keramikversiegelung</h1>
            <p className="text-lg text-dark-600 mb-8 max-w-2xl mx-auto">Langzeitschutz mit hydrophoben Eigenschaften – bis zu 5 Jahre Schutz, extremer Tiefenglanz & Easy-to-Clean-Effekt. Ab <strong>629,10 €</strong>.</p>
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
          <h2 className="text-3xl font-display font-bold mb-4">Bereit für langanhaltenden Schutz?</h2>
          <p className="text-primary-100 text-lg mb-8 max-w-2xl mx-auto">Wir beraten ehrlich, prüfen Ihren Lack & machen ein faires Angebot – 10% unter Konkurrenz.</p>
          <Link href="/kontakt" className="btn-primary bg-white text-primary-600 hover:bg-primary-50">Jetzt unverbindlich anfragen</Link>
        </div>
      </section>
    </>
  )
}