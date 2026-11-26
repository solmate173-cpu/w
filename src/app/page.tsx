import Link from 'next/link'
import { Car, Shield, Sparkles, Truck, MapPin, Clock, Phone, Mail, ArrowRight, CheckCircle, Star } from 'lucide-react'

const services = [
  {
    icon: Sparkles,
    title: 'Keramikversiegelung',
    description: 'Langzeitschutz mit hydrophoben Eigenschaften. Wasser & Schmutz perlen einfach ab.',
    price: 'ab 629,10 €',
    features: ['Bis zu 5 Jahre Schutz', 'Extremer Glanz', 'Leichte Reinigung', 'UV-Schutz'],
  },
  {
    icon: Shield,
    title: 'PPF Lackschutzfolie',
    description: 'Unsichtbarer Schutz vor Steinschlag, Kratzern & Umwelteinflüssen. Selbstheilend.',
    price: 'ab 1.080 €',
    features: ['Front-Schutz', 'Vollfolierung möglich', 'Selbstheilend', '10 Jahre Garantie'],
  },
  {
    icon: Car,
    title: 'Smart Repair',
    description: 'Kostengünstige Instandsetzung kleiner Lackschäden ohne Neulackierung.',
    price: 'ab 134,10 €',
    features: ['Kratzer entfernen', 'Dellen drücken', 'Spot-Repair', 'Farbgenau'],
  },
  {
    icon: Truck,
    title: 'Fahrzeugaufbereitung',
    description: 'Professionelle Innen- & Außenreinigung bis ins Detail. Vom Alltag bis zum Showcar.',
    price: 'ab 152,10 €',
    features: ['Innenraum', 'Außenwäsche', 'Polieren', 'Lederpflege'],
  },
]

const packages = [
  {
    name: 'Winter-Schutz S',
    price: '149 €',
    description: 'Grundschutz für die kalte Jahreszeit',
    includes: ['Intensive Handwäsche', 'Keramik-Sprühversiegelung', 'Unterbodenwäsche', 'Reifenpflege'],
    cta: 'S anfragen',
  },
  {
    name: 'Winter-Schutz M',
    price: '349 €',
    description: 'Erweiterter Schutz mit Politur',
    includes: ['Alles aus S', '1-Step-Politur', 'Scheibenversiegelung', 'Felgenversiegelung'],
    cta: 'M anfragen',
    popular: true,
  },
  {
    name: 'Winter-Schutz L',
    price: '599 €',
    description: 'Rundum-Sorglos-Paket',
    includes: ['Alles aus M', 'Komplette Keramikversiegelung', 'Felgenversiegelung', 'Innenraum-Schutz'],
    cta: 'L anfragen',
  },
]

const locations = [
  { name: 'Auetal', slug: 'auetal' },
  { name: 'Rinteln', slug: 'rinteln' },
  { name: 'Bückeburg', slug: 'bueckeburg' },
  { name: 'Stadthagen', slug: 'stadthagen' },
  { name: 'Obernkirchen', slug: 'obernkirchen' },
  { name: 'Hannover', slug: 'hannover' },
]

const reviews = [
  { name: 'M. Weber', location: 'Rinteln', rating: 5, text: 'Meine Keramikversiegelung hält seit 3 Jahren perfekt. Wasser perlt wie am ersten Tag. Top Beratung, fairer Preis.' },
  { name: 'S. Hoffmann', location: 'Bückeburg', rating: 5, text: 'PPF an der Front gemacht - sieht man nicht, schützt aber super vor Steinschlag. Sehr professionell!' },
  { name: 'T. Müller', location: 'Stadthagen', rating: 5, text: 'Winter-Check mit Geschenkaktion genutzt. Eiskratzer gratis, Check gründlich. Komme wieder.' },
]

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-primary-50 via-white to-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/hero-pattern.svg')] opacity-5" />
        <div className="container relative z-10 py-20">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-block px-4 py-2 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-6 animate-fade-in">
              🎁 Winter-Check + Eiskratzer gratis – solange Vorrat reicht
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-dark-900 mb-6 animate-slide-up text-balance">
              PFLEGE. SCHUTZ. PERFEKTION.
            </h1>
            <p className="text-lg sm:text-xl text-dark-600 mb-10 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '100ms' }}>
              WAGENSTOLZ Automotive Studio – Ihr Experte für Fahrzeugaufbereitung, Keramikversiegelung, PPF & Smart Repair in Auetal & Umgebung.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: '200ms' }}>
              <Link href="/kontakt" className="btn-primary w-full sm:w-auto">
                Termin anfragen
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link href="/angebote" className="btn-secondary w-full sm:w-auto">
                Pakete ansehen
              </Link>
            </div>
            <div className="flex flex-wrap justify-center gap-8 mt-16 animate-slide-up" style={{ animationDelay: '300ms' }}>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600">15+</div>
                <div className="text-sm text-dark-500">Jahre Erfahrung</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600">2.500+</div>
                <div className="text-sm text-dark-500">Fahrzeuge betreut</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600">5</div>
                <div className="text-sm text-dark-500">Standorte im Umkreis</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600">4.9★</div>
                <div className="text-sm text-dark-500">Google Bewertung</div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ArrowRight className="w-6 h-6 text-primary-500" />
        </div>
      </section>

      {/* Services Overview */}
      <section id="leistungen" className="section bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <span className="inline-block px-3 py-1 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-4">Unsere Leistungen</span>
            <h2 className="section-title">Alles für Ihr Fahrzeug</h2>
            <p className="section-subtitle mx-auto">Von der einfachen Wäsche bis zur High-End-Versiegelung – wir bieten das passende Paket für jeden Anspruch.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <article key={service.title} className="card p-6 group reveal" style={{ transitionDelay: `${index * 100}ms` }}>
                <div className="w-14 h-14 rounded-xl bg-primary-100 text-primary-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-dark-900 mb-2">{service.title}</h3>
                <p className="text-dark-600 mb-4">{service.description}</p>
                <div className="text-2xl font-bold text-primary-600 mb-4">{service.price}</div>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-dark-600">
                      <CheckCircle className="w-4 h-4 text-primary-500 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link href="/kontakt" className="btn-secondary w-full text-center">
                  Unverbindlich anfragen
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Winter Packages */}
      <section id="winter" className="section bg-dark-50">
        <div className="container">
          <div className="text-center mb-16">
            <span className="inline-block px-3 py-1 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-4">Saisonale Aktion</span>
            <h2 className="section-title">Winter-Schutz Pakete</h2>
            <p className="section-subtitle mx-auto">Bereiten Sie Ihr Fahrzeug optimal auf die kalte Jahreszeit vor. Streusalz, Splitt & Frost – wir schützen was Ihnen wichtig ist.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {packages.map((pkg, index) => (
              <article key={pkg.name} className={`card p-6 relative reveal ${pkg.popular ? 'ring-2 ring-primary-500' : ''}`} style={{ transitionDelay: `${index * 100}ms` }}>
                {pkg.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary-600 text-white text-sm font-medium rounded-full">
                    Beliebt
                  </span>
                )}
                <h3 className="text-xl font-bold text-dark-900 mb-1">{pkg.name}</h3>
                <p className="text-dark-500 text-sm mb-4">{pkg.description}</p>
                <div className="text-4xl font-bold text-dark-900 mb-6">{pkg.price}</div>
                <ul className="space-y-3 mb-6">
                  {pkg.includes.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-dark-600">
                      <CheckCircle className="w-5 h-5 text-primary-500 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href="/kontakt" className={`w-full text-center ${pkg.popular ? 'btn-primary' : 'btn-secondary'}`}>
                  {pkg.cta}
                </Link>
              </article>
            ))}
          </div>
          <p className="text-center text-sm text-dark-500 mt-8 max-w-2xl mx-auto">
            * Preise sind Einstiegspreise. Fahrzeuggröße & Zustand können den Aufwand beeinflussen – wir klären das transparent vorab.
          </p>
        </div>
      </section>

      {/* Locations */}
      <section id="standorte" className="section bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <span className="inline-block px-3 py-1 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-4">Unser Einzugsgebiet</span>
            <h2 className="section-title">Vor Ort für Sie da</h2>
            <p className="section-subtitle mx-auto">Wir bedienen Auetal und die umliegenden Städte. 10% günstiger als die Konkurrenz vor Ort – garantiert.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {locations.map((loc, index) => (
              <Link key={loc.name} href={`/standort/${loc.slug}`} className="card p-6 text-center group hover:bg-primary-50 reveal" style={{ transitionDelay: `${index * 50}ms` }}>
                <MapPin className="w-8 h-8 text-primary-500 mx-auto mb-3 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="font-semibold text-dark-900 group-hover:text-primary-600 transition-colors">{loc.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="section bg-dark-50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="section-title">Das sagen unsere Kunden</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {reviews.map((review, index) => (
              <article key={review.name} className="card p-6 reveal" style={{ transitionDelay: `${index * 100}ms` }}>
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-dark-600 mb-4 italic">"{review.text}"</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-dark-900">{review.name}</p>
                    <p className="text-sm text-dark-500">{review.location}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/bewertungen" className="btn-secondary">
              Alle Bewertungen ansehen
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-primary-600 text-white">
        <div className="container text-center">
          <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4">
            Bereit für den besten Schutz Ihres Fahrzeugs?
          </h2>
          <p className="text-primary-100 text-lg mb-8 max-w-2xl mx-auto">
            Vereinbaren Sie jetzt Ihren unverbindlichen Beratungstermin. Wir prüfen Ihr Fahrzeug, beraten ehrlich und machen ein faires Angebot – 10% unter Konkurrenzpreisen.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/kontakt" className="btn-primary bg-white text-primary-600 hover:bg-primary-50 w-full sm:w-auto">
              <Phone className="w-5 h-5 mr-2" />
              Termin telefonisch: 05752-XXXXXX
            </Link>
            <Link href="/kontakt" className="btn-secondary border-white text-white hover:bg-white/10 w-full sm:w-auto">
              <Mail className="w-5 h-5 mr-2" />
              Online anfragen
            </Link>
          </div>
        </div>
      </section>

      {/* WhatsApp Desktop */}
      <a className="whatsapp-desktop" href="https://wa.me/4915905689634?text=Hallo%20WAGENSTOLZ%2C%20ich%20m%C3%B6chte%20mein%20Fahrzeug%20aufbereiten%20lassen.%20Ich%20schicke%20euch%20Fotos%20und%20w%C3%BCrde%20gern%20wissen%2C%20welches%20Paket%20passt." target="_blank" rel="noopener noreferrer" aria-label="Fahrzeugfoto per WhatsApp schicken – öffnet WhatsApp">
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-message-circle" aria-hidden="true">
          <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
        </svg>
        <span>Foto schicken<small>PER WHATSAPP</small></span>
      </a>

      {/* Mobile Actions */}
      <nav className="mobile-actions" aria-label="Schneller Kontakt">
        <a href="tel:+4915905689634">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-phone" aria-hidden="true">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
          Anrufen
        </a>
        <a href="https://wa.me/4915905689634?text=Hallo%20WAGENSTOLZ%2C%20ich%20m%C3%B6chte%20mein%20Fahrzeug%20aufbereiten%20lassen.%20Ich%20schicke%20euch%20Fotos%20und%20w%C3%BCrde%20gern%20wissen%2C%20welches%20Paket%20passt." target="_blank" rel="noopener noreferrer" aria-label="WhatsApp – Fahrzeugfoto schicken">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-message-circle" aria-hidden="true">
            <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
          </svg>
          WhatsApp
        </a>
        <a href="/buchen/">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-calendar" aria-hidden="true">
            <path d="M8 2v4" />
            <path d="M16 2v4" />
            <rect width="18" height="18" x="3" y="4" rx="2" />
            <path d="M3 10h18" />
          </svg>
          Termin
        </a>
      </nav>
    </>
  )
}