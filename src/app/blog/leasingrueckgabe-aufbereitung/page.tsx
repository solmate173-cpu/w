import { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'
import { Calendar, Clock, Car, Shield, Sparkles, ArrowLeft, CheckCircle, AlertTriangle, Euro, FileText, Gavel, Wrench, XCircle } from 'lucide-react'
import { JsonLd as Schema, getArticleSchema } from '@/components/Schema'

export const metadata: Metadata = {
  title: 'Leasing-Rückgabe: So vermeiden Sie teure Nachzahlungen | WAGENSTOLZ Checkliste',
  description: 'Leasing-Rückgabe Checkliste: Was prüft der Gutachter? Welche Schäden sind akzeptabel? Professionelle Aufbereitung spart Geld. Jetzt informieren & Nachzahlungen vermeiden!',
  openGraph: {
    title: 'Leasing-Rückgabe: So vermeiden Sie teure Nachzahlungen',
    description: 'Leasing-Rückgabe Checkliste: Was prüft der Gutachter? Welche Schäden sind akzeptabel? Professionelle Vorbereitung spart Geld.',
    type: 'article',
    publishedTime: '2024-11-05',
    modifiedTime: '2024-11-05',
    authors: ['WAGENSTOLZ Automotive Studio'],
    tags: ['Leasing-Rückgabe', 'Leasing', 'Fahrzeugrückgabe', 'Gutachten', 'Nachzahlungen vermeiden'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Leasing-Rückgabe: So vermeiden Sie teure Nachzahlungen',
    description: 'Checkliste für die Rückgabe: Was prüft der Gutachter? Welche Schäden sind akzeptabel? Professionelle Vorbereitung spart Geld.',
  },
  robots: 'index, follow',
  other: {
    'focus-keyword': 'Leasing-Rückgabe',
  },
}

const articleSchema = getArticleSchema({
  title: 'Leasing-Rückgabe: So vermeiden Sie teure Nachzahlungen',
  description: 'Checkliste für die Rückgabe: Was prüft der Gutachter? Welche Schäden sind akzeptabel? Professionelle Vorbereitung spart Geld.',
  publishedTime: '2024-11-05',
  modifiedTime: '2024-11-05',
  author: 'WAGENSTOLZ Automotive Studio',
  image: '/images/blog/leasing.svg',
  url: '/blog/leasingrueckgabe-aufbereitung',
  category: 'Leasing',
  tags: ['Leasing-Rückgabe', 'Leasing', 'Fahrzeugrückgabe', 'Gutachten', 'Nachzahlungen vermeiden'],
})

export default function LeasingRueckgabePage() {
  return (
    <React.Fragment>
      <Schema data={articleSchema} />
      <section className="relative bg-gradient-to-b from-primary-50 via-white to-white py-16 lg:py-24">
        <div className="container">
          <Link href="/blog" className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 mb-8">
            <ArrowLeft className="w-5 h-5" />
            Zurück zum Blog
          </Link>
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block px-3 py-1 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-4">Leasing</span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-dark-900 mb-6">Leasing-Rückgabe: So vermeiden Sie teure Nachzahlungen</h1>
            <div className="flex flex-wrap items-center justify-center gap-6 text-dark-600 mb-8">
              <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> 5. November 2024</span>
              <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> 7 Min Lesezeit</span>
            </div>
            <p className="text-lg text-dark-600 max-w-2xl mx-auto">Checkliste für die Rückgabe: Was prüft der Gutachter? Welche Schäden sind akzeptabel? Professionelle Vorbereitung spart oft hunderte Euro Nachzahlungen.</p>
          </div>
        </div>
      </section>

      <article className="py-16 bg-white">
        <div className="container max-w-3xl">
          <div className="max-w-none">
            <div className="relative mb-12">
              <img src="/images/blog/leasing.svg" alt="Leasing-Rückgabe Fahrzeugprüfung Gutachter" className="w-full rounded-2xl shadow-lg" />
            </div>

            <div className="bg-red-50 border-l-4 border-red-400 p-4 mb-8">
              <h3 className="font-semibold text-red-800 mb-2 flex items-center gap-2"><AlertTriangle className="w-5 h-5" /> Wichtig vorab</h3>
              <p className="text-red-700">Dieser Ratgeber gibt allgemeine Orientierung. Die endgültige Bewertung liegt beim unabhängigen Gutachter (z. B. DEKRA, TÜV, KÜS) und den Richtlinien Ihres Leasinggebers. Wir beraten Sie gerne vor Ort in Auetal – <a href="/kontakt" className="underline hover:text-red-600">Termin vereinbaren</a>.</p>
            </div>

            <h2 id="warum" className="text-2xl font-display font-bold text-dark-900 mb-4">Warum lohnt sich Vorbereitung zur Leasing-Rückgabe?</h2>
            <p className="text-dark-600 mb-4">Leasinggeber lassen das Fahrzeug vor der Rückgabe von einem unabhängigen Gutachter prüfen. Jeder Mangel, der über die <strong>vertraglich definierte "normale Abnutzung"</strong> hinausgeht, wird Ihnen in Rechnung gestellt – oft zu Werkstatt-Stundensätzen + Materialaufschlag.</p>
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-8">
              <p className="text-yellow-800"><strong>Rechenbeispiel:</strong> Ein kleiner Kratzer an der Stoßstange: Gutachter 350 € + Lackierung 280 € = <strong>630 € Nachzahlung</strong>. Professionelle Smart Repair vorab: <strong>ab 134,10 €</strong>. Ersparnis: <strong>ca. 500 €</strong>.</p>
            </div>

            <h2 id="checkliste" className="text-2xl font-display font-bold text-dark-900 mb-4 mt-12">Die WAGENSTOLZ Checkliste zur Leasing-Rückgabe</h2>

            <h3 className="text-xl font-semibold text-dark-900 mb-3 mt-8">1. Außenbereich – Lack & Karosserie</h3>
            <ul className="space-y-2 mb-6 text-dark-600 list-disc list-inside">
              <li><strong>Steinschläge Front:</strong> Bis 3 mm Ø meist toleriert (Prüfen: Leasingvertrag), darüber → Smart Repair</li>
              <li><strong>Kratzer Lack:</strong> Bis zur Klarlack-Oberfläche (nicht tastbar) oft OK, tastbar/tief → Smart Repair</li>
              <li><strong>Dellen & Beulen:</strong> Hagel, Parkrempler – fast immer kostenpflichtig, <a href="/leistungen/smart-repair" className="text-primary-600 hover:text-primary-700 underline">Dellendrücken</a> lohnt sich fast immer</li>
              <li><strong>Felgen:</strong> Bordsteinschäden &gt; 1 cm → kostenpflichtig. Felgenreparatur ab 89 € pro Felge</li>
              <li><strong>Stoßfänger:</strong> Kratzer, Risse, Absplitterungen → sehr häufig beanstandet</li>
            </ul>

            <h3 className="text-xl font-semibold text-dark-900 mb-3 mt-8">2. Glas & Beleuchtung</h3>
            <ul className="space-y-2 mb-6 text-dark-600 list-disc list-inside">
              <li><strong>Windschutzscheibe:</strong> Steinschläge im Sichtbereich → immer Austausch (Versicherung prüfen!). Randbereich oft toleriert</li>
              <li><strong>Seitenscheiben/Heckscheibe:</strong> Kratzer, Risse → beanstandet</li>
              <li><strong>Scheinwerfer/Rückleuchten:</strong> Beschlag, Risse, Kratzer, defekte LEDs → Austausch nötig</li>
            </ul>

            <h3 className="text-xl font-semibold text-dark-900 mb-3 mt-8">3. Innenraum – Zustand & Sauberkeit</h3>
            <ul className="space-y-2 mb-6 text-dark-600 list-disc list-inside">
              <li><strong>Polster/Sitze:</strong> Flecken, Risse, Brandlöcher, starke Abnutzung → Reinigung/Reparatur</li>
              <li><strong>Leder:</strong> Rissbildung, Farbabrieb, Austrocknung → <a href="/leistungen/aufbereitung" className="text-primary-600 hover:text-primary-700 underline">Lederpflege</a> vorher!</li>
              <li><strong>Teppich/Fußmatten:</strong> Durchgerieben, Flecken, Geruch → Shampoonieren/Austausch</li>
              <li><strong>Kunststoff/Armaturentafel:</strong> Kratzer, Risse, klebrige Flächen → Aufbereitung</li>
              <li><strong>Himmel:</strong> Hängend, Flecken, Risse → oft teuer, früh prüfen lassen</li>
            </ul>

            <h3 className="text-xl font-semibold text-dark-900 mb-3 mt-8">4. Technik & Ausstattung</h3>
            <ul className="space-y-2 mb-6 text-dark-600 list-disc list-inside">
              <li><strong>Alle Funktionen:</strong> Klima, Sitzheizung, Navi, Kamera, Sensoren, Schiebedach – alles muss funktionieren</li>
              <li><strong>Reifen:</strong> Mindestprofiltiefe 3 mm (Sommer), 4 mm (Winter), gleichmäßiger Abrieb, keine Schäden</li>
              <li><strong>Reserverad/Notrad/Reparaturset:</strong> Muss vollständig & funktionsfähig sein</li>
              <li><strong>Schlüssel:</strong> Alle Schlüssel (meist 2) + Codekarte vorhanden?</li>
            </ul>

            <h3 className="text-xl font-semibold text-dark-900 mb-3 mt-8">5. Dokumente & Historie</h3>
            <ul className="space-y-2 mb-8 text-dark-600 list-disc list-inside">
              <li><strong>Scheckheft/Serviceheft:</strong> Alle Inspektionen lückenlos eingetragen & gestempelt?</li>
              <li><strong>Reparaturrechnungen:</strong> Unfälle, Glasschäden, Lackarbeiten dokumentiert?</li>
              <li><strong>Zulassungsbescheinigung I & II:</strong> Beide Teile vorhanden?</li>
              <li><strong>Bedienungsanleitung:</strong> Im Handschuhfach?</li>
            </ul>

            <h2 id="akzeptabel" className="text-2xl font-display font-bold text-dark-900 mb-4 mt-12">Was gilt als "normale Abnutzung" (meist toleriert)?</h2>
            <p className="text-dark-600 mb-4">Die Definition variiert je Leasinggeber (VW Bank, Mercedes-Benz Bank, BMW Bank, Santander, etc.), aber folgende Faustregeln gelten oft:</p>
            <div className="grid md:grid-cols-2 gap-4 mb-8">
              <div className="card p-4 border-l-4 border-green-500">
                <h4 className="font-semibold text-green-800 mb-2 flex items-center gap-2"><CheckCircle className="w-4 h-4" /> Meist toleriert</h4>
                <ul className="text-sm text-dark-600 space-y-1">
                  <li>Kleine Steinschläge Front (&lt; 3 mm)</li>
                  <li>Feine Waschkratzer (nicht tastbar)</li>
                  <li>Leichte Sitzfalten bei Leder</li>
                  <li>Minimale Teppichabnutzung</li>
                  <li>Kleine Kratzer an Felgenrand (&lt; 5 mm)</li>
                </ul>
              </div>
              <div className="card p-4 border-l-4 border-red-500">
                <h4 className="font-semibold text-red-800 mb-2 flex items-center gap-2"><XCircle className="w-4 h-4" /> Meist kostenpflichtig</h4>
                <ul className="text-sm text-dark-600 space-y-1">
                  <li>Tastbare Kratzer (Fingernagel-Test)</li>
                  <li>Dellen & Beulen (jede Größe)</li>
                  <li>Bordsteinschäden Felgen</li>
                  <li>Risse in Leder/Sitzen</li>
                  <li>Flecken, die nicht rausgehen</li>
                  <li>Defekte Technik/Beleuchtung</li>
                </ul>
              </div>
            </div>

            <h2 id="wann" className="text-2xl font-display font-bold text-dark-900 mb-4 mt-12">Wann sollten Sie WAGENSTOLZ beauftragen?</h2>
            <div className="space-y-4 mb-8">
              <div className="card p-6 border-l-4 border-primary-600">
                <h3 className="font-semibold text-dark-900 mb-2 flex items-center gap-2"><Calendar className="w-5 h-5 text-primary-600" /> 4–8 Wochen vor Rückgabetermin</h3>
                <p className="text-dark-600">Optimaler Zeitpunkt: Wir prüfen das Fahrzeug, erstellen eine <strong>eigene Schadensdokumentation</strong> (Fotos + Protokoll) und besprechen, was sich lohnt zu reparieren. Sie haben noch Puffer für Termine.</p>
              </div>
              <div className="card p-6 border-l-4 border-blue-600">
                <h3 className="font-semibold text-dark-900 mb-2 flex items-center gap-2"><Euro className="w-5 h-5 text-blue-600" /> Bei sichtbaren Schäden</h3>
                <p className="text-dark-600">Kratzer, Dellen, Felgenschäden, Flecken, defekte Leuchten – lassen Sie uns <strong>vor</strong> dem Gutachter schauen. Meist 50–80 % günstiger als Leasinggeber-Nachberechnung.</p>
              </div>
              <div className="card p-6 border-l-4 border-green-600">
                <h3 className="font-semibold text-dark-900 mb-2 flex items-center gap-2"><Shield className="w-5 h-5 text-green-600" /> Für maximalen Werterhalt</h3>
                <p className="text-dark-600">Auch bei "gutem Zustand": <a href="/leistungen/aufbereitung" className="text-primary-600 hover:text-primary-700 underline">Professionelle Aufbereitung</a> (ab 152,10 €) wirkt sich positiv auf den Gutachter-Eindruck aus – "gepflegtes Fahrzeug" = kulantere Bewertung.</p>
              </div>
            </div>

            <h2 id="unsere-leistungen" className="text-2xl font-display font-bold text-dark-900 mb-4 mt-12">Unsere Leistungen für die Leasing-Rückgabe</h2>
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <Link href="/leistungen/aufbereitung" className="card p-6 group hover:bg-primary-50 transition-colors">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"><Car className="w-6 h-6 text-primary-600" /></div>
                <h3 className="text-xl font-semibold text-dark-900 mb-2">Fahrzeugaufbereitung Komplett</h3>
                <p className="text-dark-600 mb-2">Innen & Außen, Lederpflege, Versiegelung. Ab <strong>152,10 €</strong>.</p>
                <span className="text-primary-600 font-medium">Details →</span>
              </Link>
              <Link href="/leistungen/smart-repair" className="card p-6 group hover:bg-primary-50 transition-colors">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"><Wrench className="w-6 h-6 text-blue-600" /></div>
                <h3 className="text-xl font-semibold text-dark-900 mb-2">Smart Repair</h3>
                <p className="text-dark-600 mb-2">Kratzer, Dellen, Steinschläge, Felgen. Ab <strong>134,10 €</strong> pro Stelle.</p>
                <span className="text-blue-600 font-medium">Details →</span>
              </Link>
              <Link href="/leistungen/detailing" className="card p-6 group hover:bg-primary-50 transition-colors">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"><Sparkles className="w-6 h-6 text-green-600" /></div>
                <h3 className="text-xl font-semibold text-dark-900 mb-2">Detailing & Politur</h3>
                <p className="text-dark-600 mb-2">Swirls entfernen, Lack perfektionieren. Ab <strong>299 €</strong>.</p>
                <span className="text-green-600 font-medium">Details →</span>
              </Link>
              <Link href="/leistungen/keramikversiegelung" className="card p-6 group hover:bg-primary-50 transition-colors">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"><Shield className="w-6 h-6 text-purple-600" /></div>
                <h3 className="text-xl font-semibold text-dark-900 mb-2">Keramikversiegelung</h3>
                <p className="text-dark-600 mb-2">Langzeitschutz für Rückgabe & Wiederverkauf. Ab <strong>629,10 €</strong>.</p>
                <span className="text-purple-600 font-medium">Details →</span>
              </Link>
            </div>

            <h2 id="ablauf" className="text-2xl font-display font-bold text-dark-900 mb-4 mt-12">Ablauf: So begleiten wir Sie zur Leasing-Rückgabe</h2>
            <ol className="space-y-6 mb-12">
              <li className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-lg">1</div>
                <div>
                  <h3 className="font-semibold text-dark-900">Kostenlose Vorab-Prüfung (15 Min)</h3>
                  <p className="text-dark-600">Sie kommen vorbei, wir schauen uns das Fahrzeug an, fotografieren alle relevanten Stellen, geben erste Einschätzung.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-lg">2</div>
                <div>
                  <h3 className="font-semibold text-dark-900">Schriftliches Angebot & Empfehlung</h3>
                  <p className="text-dark-600">Sie erhalten eine Übersicht: Was lohnt sich zu reparieren (Kosten vs. erwartete Nachzahlung), was kann so bleiben. Transparent & fair.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-lg">3</div>
                <div>
                  <h3 className="font-semibold text-dark-900">Durchführung der Arbeiten</h3>
                  <p className="text-dark-600">Termin vereinbaren, Fahrzeug abgeben (Leihwagen auf Anfrage), wir reparieren & bereiten auf. Meist 1–2 Tage.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-lg">4</div>
                <div>
                  <h3 className="font-semibold text-dark-900">Dokumentation für Gutachter</h3>
                  <p className="text-dark-600">Sie erhalten Fotos "Vorher/Nachher" + Rechnungen + Protokoll. Das stärkt Ihre Position bei Diskussionen.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-lg">5</div>
                <div>
                  <h3 className="font-semibold text-dark-900">Rückgabe & Nachbetreuung</h3>
                  <p className="text-dark-600">Gutachtertermin wahrnehmen. Falls doch Nachfragen kommen: Wir stehen mit unseren Belegen zur Seite.</p>
                </div>
              </li>
            </ol>

            <h2 id="faq" className="text-2xl font-display font-bold text-dark-900 mb-4 mt-12">FAQ – Leasing-Rückgabe</h2>
            <dl className="space-y-6 mb-12">
              <div className="card p-6">
                <dt className="font-semibold text-dark-900 mb-2">Muss ich zum Gutachter des Leasinggebers?</dt>
                <dd className="text-dark-600">Ja, der Leasinggeber beauftragt einen unabhängigen Gutachter (DEKRA, TÜV, KÜS, GTÜ). Sie können bei der Begutachtung anwesend sein – wir empfehlen das.</dd>
              </div>
              <div className="card p-6">
                <dt className="font-semibold text-dark-900 mb-2">Kann ich einen eigenen Gutachter hinzuziehen?</dt>
                <dd className="text-dark-600">Ja, Sie dürfen einen eigenen Sachverständigen beauftragen (Kosten: ca. 150–300 €). Dessen Gutachten kann bei Streitigkeiten als Gegenbeweis dienen. Unsere Dokumentation (Fotos, Protokoll) hilft dabei.</dd>
              </div>
              <div className="card p-6">
                <dt className="font-semibold text-dark-900 mb-2">Was passiert bei Meinungsverschiedenheiten?</dt>
                <dd className="text-dark-600">Erst: Schriftlicher Widerspruch beim Leasinggeber mit eigenen Belegen (unsere Fotos/Rechnungen). Zweit: Schlichtungsstelle der Kfz-Branche. Dritt: Anwalt/Gericht. Meist klärt sich schon auf Ebene 1.</dd>
              </div>
              <div className="card p-6">
                <dt className="font-semibold text-dark-900 mb-2">Lohnt sich Reparatur bei Kleinwagen (Restwert gering)?</dt>
                <dd className="text-dark-600">Ja, weil Leasinggeber nicht nach Restwert, sondern nach <strong>Reparaturkosten im Vertragsnetz</strong> abrechnen. Ein 300 € Smart Repair spart oft 800 € Nachberechnung – unabhängig vom Fahrzeugwert.</dd>
              </div>
              <div className="card p-6">
                <dt className="font-semibold text-dark-900 mb-2">Übernimmt die Versicherung Steinschlag in der Windschutzscheibe?</dt>
                <dd className="text-dark-600">Meist ja (Teilkasko, SB 150 €). Prüfen Sie Ihre Police. Reparatur (nicht Austausch) ist oft SB-frei. Wir klären das mit Ihrem Versicherer ab.</dd>
              </div>
              <div className="card p-6">
                <dt className="font-semibold text-dark-900 mb-2">Was kostet die Vorab-Prüfung bei WAGENSTOLZ?</dt>
                <dd className="text-dark-600">Kostenlos & unverbindlich. Wir schauen uns das Fahrzeug an, machen Fotos, geben Empfehlung. Nur wenn Sie Aufträge erteilen, fallen Kosten an – die wir vorab fest vereinbaren.</dd>
              </div>
            </dl>

            <div className="bg-primary-600 text-white rounded-2xl p-8 md:p-12 text-center">
              <h2 className="text-2xl sm:text-3xl font-display font-bold mb-4">Leasing-Rückgabe bald fällig?</h2>
              <p className="text-primary-100 text-lg mb-8 max-w-2xl mx-auto">Lassen Sie uns 4–8 Wochen vor Termin einen kostenlosen Check machen. Wir zeigen Ihnen ehrlich, was sich lohnt – und was nicht. 10 % unter Konkurrenzpreisen in Auetal, Rinteln, Bückeburg, Stadthagen & Obernkirchen.</p>
              <Link href="/kontakt" className="btn-primary bg-white text-primary-600 hover:bg-primary-50 inline-flex items-center gap-2">
                Jetzt kostenlosen Check-Termin sichern
                <ArrowLeft className="w-5 h-5 rotate-180" />
              </Link>
            </div>

            <nav aria-label="Blog Navigation" className="flex justify-between border-t border-dark-200 pt-8">
              <Link href="/blog/keramikversiegelung-oder-ppf" className="text-primary-600 hover:text-primary-700 font-medium">← Vorheriger Ratgeber: Keramik vs PPF</Link>
              <Link href="/blog" className="text-primary-600 hover:text-primary-700 font-medium">Alle Ratgeber ansehen →</Link>
            </nav>
          </div>
        </div>
      </article>
    </React.Fragment>
  )
}