import { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle, Sparkles, Shield, Car, Wrench, Sparkle, Palette, Settings, Layers, Wind, Sun, Droplets, Clock, MapPin, Phone, Mail, DollarSign } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Häufige Fragen | WAGENSTOLZ',
  description: 'Antworten auf häufige Fragen zu Keramikversiegelung, PPF, Smart Repair, Aufbereitung, Preisen, Ablauf & Terminvereinbarung. WAGENSTOLZ Auetal – transparent & ehrlich.',
}

const faqs = [
  {
    category: 'Allgemein',
    items: [
      { q: 'Wo befindet sich WAGENSTOLZ?', a: 'Unser Studio befindet sich in der Rehrener Straße 28, 31749 Auetal (OT Rehren). Wir betreuen Kunden aus Auetal, Rinteln, Bückeburg, Stadthagen, Obernkirchen & Hannover mit Abhol- & Bringservice.' },
      { q: 'Wie sind die Öffnungszeiten?', a: 'Montag bis Freitag 08:00–18:00 Uhr, Samstag 09:00–13:00 Uhr. Termine außerhalb der Öffnungszeiten auf Anfrage möglich.' },
      { q: 'Bieten Sie Abhol- & Bringservice an?', a: 'Ja, wir holen Ihr Fahrzeug im Umkreis von 30 km (Auetal, Rinteln, Bückeburg, Stadthagen, Obernkirchen, Hannover) ab und bringen es nach Fertigstellung zurück. Leihwagen auf Anfrage möglich.' },
      { q: 'Wie vereinbare ich einen Termin?', a: 'Rufen Sie uns an (05752-XXXXX), schreiben Sie eine E-Mail an info@wagenstolz.de oder nutzen Sie unser Kontaktformular. Wir melden uns zeitnah mit Terminvorschlägen.' },
    ],
  },
  {
    category: 'Preise & Angebot',
    items: [
      { q: 'Warum sind Sie 10% günstiger als die Konkurrenz?', a: 'Wir haben schlanke Strukturen, keine teuren Ladenmieten in bester Lage und kaufen Material direkt beim Hersteller. Den Vorteil geben wir 1:1 an Sie weiter – garantiert.' },
      { q: 'Sind die Preise Festpreise?', a: 'Die angegebenen Preise sind Einstiegspreise. Fahrzeuggröße, Lackzustand & Aufwand können den Endpreis beeinflussen – wir klären das transparent VOR dem Termin. Keine versteckten Kosten.' },
      { q: 'Muss ich für ein Angebot vor Ort sein?', a: 'Für ein verbindliches Festpreis-Angebot prüfen wir das Fahrzeug idealerweise vor Ort. Für eine erste Einschätzung reichen oft Fotos & Beschreibung per E-Mail/WhatsApp.' },
      { q: 'Gibt es Finanzierung oder Ratenzahlung?', a: 'Aktuell bieten wir keine eigene Finanzierung an. Sie können den Betrag bar, per EC-Karte oder Kreditkarte bezahlen. Bei größeren Aufträgen sprechen wir individuelle Lösungen ab.' },
    ],
  },
  {
    category: 'Keramikversiegelung',
    items: [
      { q: 'Wie lange hält eine Keramikversiegelung?', a: 'Bei fachgerechter Anwendung und Pflege 3–5 Jahre. Wir geben auf unsere Versiegelungen Herstellergarantie. Jährliche Inspektion empfohlen.' },
      { q: 'Kann man das Auto danach normal waschen?', a: 'Ja, sogar einfacher! Durch den hydrophoben Effekt perlen Wasser und Schmutz ab. Handwäsche oder schonende Maschinenwäsche sind ideal. Keine aggressiven Chemie-Produkte.' },
      { q: 'Lohnt sich das bei einem Leasingfahrzeug?', a: 'Absolut. Die Versiegelung schützt den Lack vor Kratzern und Umwelteinflüssen – bei der Rückgabe sparen Sie Nachlackierungskosten.' },
      { q: 'Wie lange dauert die Anwendung?', a: 'Je nach Fahrzeuggröße und Lackzustand 1–2 Tage. Wir bereiten den Lack gründlich vor (Waschen, Kneten, Polieren) bevor wir versiegeln.' },
    ],
  },
  {
    category: 'PPF Lackschutzfolie',
    items: [
      { q: 'Wie lange hält PPF Folie?', a: 'Qualitativ hochwertige PPF hält 7–10 Jahre. Wir geben 10 Jahre Herstellergarantie auf Vergilbung, Rissbildung und Ablösung.' },
      { q: 'Kann man die Folie wieder entfernen?', a: 'Ja, die Folie ist rückstandslos entfernbar. Der Originallack bleibt dabei vollständig unversehrt.' },
      { q: 'Sieht man die Folie?', a: 'Nein, hochwertige PPF ist optisch unsichtbar. Sie vertieft sogar den Glanz des Lacks leicht.' },
      { q: 'Lohnt sich Teil- oder Vollfolierung?', a: 'Für maximalen Schutz empfiehlt sich Vollfolierung. Teilfolierung (Front, Spiegel, Kotflügel) schützt die exponiertesten Bereiche zu niedrigeren Kosten.' },
    ],
  },
  {
    category: 'Smart Repair',
    items: [
      { q: 'Welche Schäden kann Smart Repair beheben?', a: 'Kratzer (bis Lackgrundierung), kleine Dellen (bis 3 cm), Steinschläge in der Scheibe, Parkrempler, Hagelschäden. Tiefe Risse oder gerissener Lack brauchen Lackierung.' },
      { q: 'Wie lange dauert die Reparatur?', a: 'Meist 2–6 Stunden. Kleine Kratzer in 30 Min, Dellendrücken 1–2 Std. Wir geben vorab einen genauen Zeitrahmen.' },
      { q: 'Ist die Reparatur wirklich unsichtbar?', a: 'Bei fachgerechter Ausführung: ja. Wir nutzen Original-Farbcode, mehrschichtigen Lackaufbau & Klarlack. Bei direktem Licht & Nahsicht minimal sichtbar.' },
      { q: 'Übernimmt die Versicherung Smart Repair?', a: 'Bei Teilkasko (Steinschlag) meist ja – oft sogar ohne Selbstbeteiligung. Bei Parkremplern (Vollkasko) kommt es auf den Vertrag an. Wir helfen bei Abwicklung.' },
    ],
  },
  {
    category: 'Fahrzeugaufbereitung',
    items: [
      { q: 'Was ist der Unterschied zur normalen Autowäsche?', a: 'Aufbereitung ist Tiefenreinigung & Pflege bis ins Detail: Polieren, Versiegeln, Lederpflege, Fleckenentfernung – nicht nur oberflächliches Waschen.' },
      { q: 'Wie lange dauert eine komplette Aufbereitung?', a: 'Je nach Fahrzeuggröße & Zustand 4–8 Stunden. Wir vereinbaren einen Annahmetermin & rufen an, wenn das Fahrzeug fertig ist.' },
      { q: 'Lohnt sich Aufbereitung vor Leasingrückgabe?', a: 'Definitiv. Eine professionelle Aufbereitung kostet oft weniger als die Nachberechnung des Leasinggebers für Verschmutzungen & Kratzer.' },
      { q: 'Entfernt Aufbereitung alle Kratzer?', a: 'Leichte Waschkratzer & Swirls werden durch Politur entfernt. Tiefe Kratzer brauchen Smart Repair oder Lackierung – wir beraten ehrlich.' },
    ],
  },
]

export default function FAQPage() {
  return (
    <>
      <section className="relative bg-gradient-to-b from-primary-50 via-white to-white py-20 lg:py-32">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block px-3 py-1 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-4">Häufige Fragen</span>
            <h1 className="text-4xl sm:text-5xl font-display font-bold text-dark-900 mb-6">FAQ – Ihre Fragen, unsere Antworten</h1>
            <p className="text-lg text-dark-600 mb-8">
              Hier finden Sie Antworten auf die häufigsten Fragen zu unseren Leistungen, Preisen & Abläufen. 
              Ihre Frage ist nicht dabei? <Link href="/kontakt" className="text-primary-600 hover:underline font-medium">Kontaktieren Sie uns direkt</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container max-w-4xl">
          {faqs.map((cat, catIndex) => (
            <div key={cat.category} className="mb-16">
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-dark-900 mb-8 pb-4 border-b border-dark-200 flex items-center gap-3">
                {cat.category}
              </h2>
              <dl className="space-y-4">
                {cat.items.map((faq, itemIndex) => (
                  <div key={itemIndex} className="card p-6 group hover:border-primary-300">
                    <dt className="font-semibold text-dark-900 mb-2 flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
                      {faq.q}
                    </dt>
                    <dd className="text-dark-600 ml-8">{faq.a}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 bg-primary-600 text-white">
        <div className="container text-center">
          <h2 className="text-3xl font-display font-bold mb-4">Noch Fragen offen?</h2>
          <p className="text-primary-100 text-lg mb-8 max-w-2xl mx-auto">Kein Problem – wir nehmen uns Zeit für Ihre individuellen Fragen. Rufen Sie an, schreiben Sie uns oder kommen Sie vorbei.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/kontakt" className="btn-primary bg-white text-primary-600 hover:bg-primary-50">
              Jetzt fragen
            </Link>
            <a href="tel:+495752XXXXXX" className="btn-secondary border-white text-white hover:bg-white/10">
              Anrufen: 05752 - XXXXX
            </a>
          </div>
        </div>
      </section>
    </>
  )
}