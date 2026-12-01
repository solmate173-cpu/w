import { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'
import { Calendar, Clock, Car, Shield, Sparkles, ArrowLeft, CheckCircle, XCircle, Scale, Target } from 'lucide-react'
import { JsonLd as Schema, getArticleSchema } from '@/components/Schema'

export const metadata: Metadata = {
  title: 'Keramikversiegelung oder PPF: Was ist besser für Ihr Fahrzeug? | WAGENSTOLZ',
  description: 'Keramik vs. PPF im direkten Vergleich: Haltbarkeit, Schutz, Kosten, Optik. Hydrophober Glanz oder unsichtbarer Steinschlagschutz? Entscheidungshilfe für Ihren Lackschutz.',
  openGraph: {
    title: 'Keramikversiegelung oder PPF: Was ist besser für Ihr Fahrzeug?',
    description: 'Keramik vs. PPF im direkten Vergleich: Haltbarkeit, Schutz, Kosten, Optik. Entscheidungshilfe für Ihren Lackschutz.',
    type: 'article',
    publishedTime: '2024-11-10',
    modifiedTime: '2024-11-10',
    authors: ['WAGENSTOLZ Automotive Studio'],
    tags: ['Keramikversiegelung', 'PPF', 'Lackschutz', 'Paint Protection Film', 'Fahrzeugpflege'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Keramikversiegelung oder PPF: Was ist besser für Ihr Fahrzeug?',
    description: 'Direkter Vergleich: Haltbarkeit, Schutz, Kosten, Optik. Hydrophober Glanz oder unsichtbarer Steinschlagschutz?',
  },
  robots: 'index, follow',
  other: {
    'focus-keyword': 'Keramikversiegelung oder PPF',
  },
}

const articleSchema = getArticleSchema({
  title: 'Keramikversiegelung oder PPF: Was ist besser für Ihr Fahrzeug?',
  description: 'Direkter Vergleich: Haltbarkeit, Schutz, Kosten, Optik. Entscheidungshilfe für Ihren Lackschutz.',
  publishedTime: '2024-11-10',
  modifiedTime: '2024-11-10',
  author: 'WAGENSTOLZ Automotive Studio',
  image: '/images/blog/keramik-ppf.svg',
  url: '/blog/keramikversiegelung-oder-ppf',
  category: 'Lackschutz',
  tags: ['Keramikversiegelung', 'PPF', 'Lackschutz', 'Paint Protection Film', 'Fahrzeugpflege'],
})

export default function KeramikVsPpfPage() {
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
            <span className="inline-block px-3 py-1 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-4">Lackschutz</span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-dark-900 mb-6">Keramikversiegelung oder PPF: Was ist besser für Ihr Fahrzeug?</h1>
            <div className="flex flex-wrap items-center justify-center gap-6 text-dark-600 mb-8">
              <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> 10. November 2024</span>
              <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> 10 Min Lesezeit</span>
            </div>
            <p className="text-lg text-dark-600 max-w-2xl mx-auto">Direkter Vergleich: Haltbarkeit, Schutz, Kosten, Optik. Hydrophober Easy-to-Clean-Effekt oder unsichtbarer Steinschlagschutz? Finden Sie die richtige Lösung für Ihren Lack.</p>
          </div>
        </div>
      </section>

      <article className="py-16 bg-white">
        <div className="container max-w-3xl">
          <div className="max-w-none">
            <div className="relative mb-12">
              <img src="/images/blog/keramik-ppf.svg" alt="Keramikversiegelung vs PPF Lackschutzfolie Vergleich" className="w-full rounded-2xl shadow-lg" />
            </div>

            <h2 id="kurzfazit" className="text-2xl font-display font-bold text-dark-900 mb-4">Kurzfazit für Eilige</h2>
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <div className="card p-6 border-l-4 border-primary-600 bg-primary-50">
                <h3 className="font-semibold text-dark-900 mb-3 flex items-center gap-2"><Sparkles className="w-5 h-5 text-primary-600" /> Keramikversiegelung</h3>
                <p className="text-dark-600 mb-3"><strong>Best für:</strong> Glanz, Wasserabweisung, einfache Pflege, UV-Schutz, Leasingrückgabe-Vorbereitung</p>
                <p className="text-dark-600"><strong>Preis:</strong> ab 629,10 € | <strong>Haltbarkeit:</strong> 3–5 Jahre</p>
              </div>
              <div className="card p-6 border-l-4 border-blue-600 bg-blue-50">
                <h3 className="font-semibold text-dark-900 mb-3 flex items-center gap-2"><Shield className="w-5 h-5 text-blue-600" /> PPF (Paint Protection Film)</h3>
                <p className="text-dark-600 mb-3"><strong>Best für:</strong> Steinschlagschutz, Kratzfestigkeit, maximaler physischer Schutz, Werterhalt bei Neuwagen</p>
                <p className="text-dark-600"><strong>Preis:</strong> ab 1.080 € (Teil) | <strong>Haltbarkeit:</strong> 7–10 Jahre</p>
              </div>
            </div>

            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-12">
              <p className="text-yellow-800"><strong>💡 Profi-Tipp:</strong> Die Kombination ist der Goldstandard – PPF an exponierten Stellen (Front, Spiegel, Kotflügel) + Keramik auf dem Rest (Dach, Heck, Seiten). Beste Schutz + bester Glanz.</p>
            </div>

            <h2 id="grundlagen" className="text-2xl font-display font-bold text-dark-900 mb-4 mt-12">Die Grundlagen: Wie funktionieren beide Systeme?</h2>

            <h3 className="text-xl font-semibold text-dark-900 mb-3 mt-8">Keramikversiegelung – Chemischer Schutz & Glanz</h3>
            <p className="text-dark-600 mb-4">Eine Keramikversiegelung (SiO₂-basiert) verbindet sich molekular mit dem Lack. Sie bildet eine <strong>harte, glasartige Schicht</strong> (9H Härte nach Bleistift-Härte-Test), die:</p>
            <ul className="space-y-2 mb-8 text-dark-600 list-disc list-inside">
              <li>Wasser extrem hydrophob abperlen lässt (Kontaktwinkel &gt; 110°)</li>
              <li>Schmutz, Insekten, Vogelkot & Teer kaum haften lässt (Easy-to-Clean)</li>
              <li>UV-Strahlung blockiert – Lack bleicht nicht aus</li>
              <li>Chemikalien (saurer Regen, Streusalz, Waschchemie) widersteht</li>
              <li>Den Lack optisch vertieft – extremer Tiefenglanz & "Nass-Look"</li>
            </ul>
            <p className="text-dark-600 mb-4">Mehr Details: <a href="/leistungen/keramikversiegelung" className="text-primary-600 hover:text-primary-700 underline">Unsere Keramikversiegelung-Seite</a></p>

            <h3 className="text-xl font-semibold text-dark-900 mb-3 mt-8">PPF – Physischer Schutz durch Folie</h3>
            <p className="text-dark-600 mb-4">Paint Protection Film (PPF) ist eine <strong>thermoplastische Urethan-Folie</strong> (ca. 190–200 µm dick), die physisch auf den Lack geklebt wird. Sie:</p>
            <ul className="space-y-2 mb-8 text-dark-600 list-disc list-inside">
              <li>Steinschläge, Kratzer, Parkrempler physisch absorbiert</li>
              <li>Selbstheilend: kleine Kratzer verschwinden durch Wärme (Sonne/Heißwasser)</li>
              <li>Unsichtbar ist – optisch kaum erkennbar, vertieft sogar den Glanz leicht</li>
              <li>Rückstandslos entfernbar – Originallack bleibt unversehrt</li>
              <li>10 Jahre Herstellergarantie auf Vergilbung, Rissbildung, Ablösung bietet</li>
            </ul>
            <p className="text-dark-600 mb-4">Mehr Details: <a href="/leistungen/ppf" className="text-primary-600 hover:text-primary-700 underline">Unsere PPF-Seite</a></p>

            <h2 id="vergleich" className="text-2xl font-display font-bold text-dark-900 mb-4 mt-12">Direkter Vergleich: Keramik vs. PPF</h2>

            <div className="overflow-x-auto mb-12">
              <table className="w-full min-w-[600px] text-left">
                <thead>
                  <tr className="bg-primary-600 text-white">
                    <th className="p-4 font-semibold">Kriterium</th>
                    <th className="p-4 font-semibold text-center"><Sparkles className="w-5 h-5 mx-auto" /> Keramik</th>
                    <th className="p-4 font-semibold text-center"><Shield className="w-5 h-5 mx-auto" /> PPF</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-dark-200">
                  <tr className="hover:bg-dark-50">
                    <td className="p-4 font-medium text-dark-900">Hauptschutzart</td>
                    <td className="p-4 text-center text-dark-600">Chemisch (Hydrophobie, UV, Chemie)</td>
                    <td className="p-4 text-center text-dark-600">Physisch (Steinschlag, Kratzer, Impact)</td>
                  </tr>
                  <tr className="hover:bg-dark-50">
                    <td className="p-4 font-medium text-dark-900">Haltbarkeit</td>
                    <td className="p-4 text-center text-dark-600">3–5 Jahre</td>
                    <td className="p-4 text-center text-dark-600">7–10 Jahre</td>
                  </tr>
                  <tr className="hover:bg-dark-50">
                    <td className="p-4 font-medium text-dark-900">Kosten (Einstieg)</td>
                    <td className="p-4 text-center text-dark-600">ab 629,10 €</td>
                    <td className="p-4 text-center text-dark-600">ab 1.080 € (Teil), 4.050 € (Voll)</td>
                  </tr>
                  <tr className="hover:bg-dark-50">
                    <td className="p-4 font-medium text-dark-900">Optik / Glanz</td>
                    <td className="p-4 text-center text-dark-600"><strong>Extremer Tiefenglanz</strong>, Nass-Look</td>
                    <td className="p-4 text-center text-dark-600">Unsichtbar, leichter Glanzzuwachs</td>
                  </tr>
                  <tr className="hover:bg-dark-50">
                    <td className="p-4 font-medium text-dark-900">Wasserabweisung</td>
                    <td className="p-4 text-center text-dark-600"><strong>Hervorragend</strong> (Easy-to-Clean)</td>
                    <td className="p-4 text-center text-dark-600">Gut (je nach Topcoat)</td>
                  </tr>
                  <tr className="hover:bg-dark-50">
                    <td className="p-4 font-medium text-dark-900">Kratzfestigkeit</td>
                    <td className="p-4 text-center text-dark-600">9H (Waschkratzer widerstehen)</td>
                    <td className="p-4 text-center text-dark-600"><strong>Sehr hoch</strong> + selbstheilend</td>
                  </tr>
                  <tr className="hover:bg-dark-50">
                    <td className="p-4 font-medium text-dark-900">Steinschlagschutz</td>
                    <td className="p-4 text-center text-dark-600">Nein</td>
                    <td className="p-4 text-center text-dark-600"><strong>Ja, exzellent</strong></td>
                  </tr>
                  <tr className="hover:bg-dark-50">
                    <td className="p-4 font-medium text-dark-900">Pflegeaufwand</td>
                    <td className="p-4 text-center text-dark-600">Sehr gering (Wasser & Seife reicht)</td>
                    <td className="p-4 text-center text-dark-600">Gering (normale Wäsche möglich)</td>
                  </tr>
                  <tr className="hover:bg-dark-50">
                    <td className="p-4 font-medium text-dark-900">Entfernbarkeit</td>
                    <td className="p-4 text-center text-dark-600">Polieren nötig (Schicht abtragen)</td>
                    <td className="p-4 text-center text-dark-600">Rückstandslos abziehbar</td>
                  </tr>
                  <tr className="hover:bg-dark-50">
                    <td className="p-4 font-medium text-dark-900">Leasingfreundlich</td>
                    <td className="p-4 text-center text-dark-600"><strong>Sehr</strong> (Werterhalt, keine Spuren)</td>
                    <td className="p-4 text-center text-dark-600"><strong>Sehr</strong> (Rückbau möglich, Lack neu)</td>
                  </tr>
                  <tr className="hover:bg-dark-50">
                    <td className="p-4 font-medium text-dark-900">Anwendungsdauer</td>
                    <td className="p-4 text-center text-dark-600">1–2 Tage</td>
                    <td className="p-4 text-center text-dark-600">1–3 Tage (je nach Umfang)</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2 id="entscheidung" className="text-2xl font-display font-bold text-dark-900 mb-4 mt-12">Entscheidungshilfe: Was passt zu Ihrer Situation?</h2>

            <div className="space-y-6 mb-12">
              <div className="card p-6 border-l-4 border-green-500">
                <h3 className="font-semibold text-dark-900 mb-3 flex items-center gap-2"><Target className="w-5 h-5 text-green-600" /> Neuwagen / Junge Gebrauchte (bis 2 Jahre)</h3>
                <p className="text-dark-600 mb-2"><strong>Empfehlung:</strong> PPF Teilfolierung (Front, Spiegel, Kotflügel) + Keramik auf dem Rest</p>
                <p className="text-dark-600 text-sm">Maximaler Schutz für den Neulack, Steinschlagschutz vorne, Glanz & Pflegeleichtigkeit überall. Investition: ca. 2.500–3.500 €.</p>
              </div>

              <div className="card p-6 border-l-4 border-blue-500">
                <h3 className="font-semibold text-dark-900 mb-3 flex items-center gap-2"><Target className="w-5 h-5 text-blue-600" /> Gebrauchtwagen (3–8 Jahre), guter Lackzustand</h3>
                <p className="text-dark-600 mb-2"><strong>Empfehlung:</strong> 1-Step Politur + Keramikversiegelung</p>
                <p className="text-dark-600 text-sm">Lack auffrischen, Swirls entfernen, dann langzeitschützen. Kosten: ca. 900–1.200 €. PPF lohnt sich selten bei bereits vorhandenem Lackverschleiß.</p>
              </div>

              <div className="card p-6 border-l-4 border-purple-500">
                <h3 className="font-semibold text-dark-900 mb-3 flex items-center gap-2"><Target className="w-5 h-5 text-purple-600" /> Leasingfahrzeug (Rückgabe in 1–3 Jahren)</h3>
                <p className="text-dark-600 mb-2"><strong>Empfehlung:</strong> Keramikversiegelung (ggf. + PPF Front)</p>
                <p className="text-dark-600 text-sm">Schützt vor Kratzern & Umwelteinflüssen, erleichtert Rückgabe. Keramik entfernt man durch Polieren spurlos. Mehr: <a href="/blog/leasingrueckgabe-aufbereitung" className="text-primary-600 hover:text-primary-700 underline">Leasing-Rückgabe Ratgeber</a>.</p>
              </div>

              <div className="card p-6 border-l-4 border-orange-500">
                <h3 className="font-semibold text-dark-900 mb-3 flex items-center gap-2"><Target className="w-5 h-5 text-orange-600" /> Vielfahrer / Autobahn / Landstraße</h3>
                <p className="text-dark-600 mb-2"><strong>Empfehlung:</strong> PPF Vollfolierung oder Front + Keramik</p>
                <p className="text-dark-600 text-sm">Hohe Steinschlaggefahr rechtfertigt physischen Schutz. PPF Front (1.080 €) ist Pflicht, Vollfolierung (4.050 €) bei Neuwagen sinnvoll.</p>
              </div>

              <div className="card p-6 border-l-4 border-red-500">
                <h3 className="font-semibold text-dark-900 mb-3 flex items-center gap-2"><Target className="w-5 h-5 text-red-600" /> Budget-bewusst / Älteres Fahrzeug</h3>
                <p className="text-dark-600 mb-2"><strong>Empfehlung:</strong> Keramikversiegelung oder hochwertige Polymer-Versiegelung</p>
                <p className="text-dark-600 text-sm">Keramik ab 629 € bietet 3–5 Jahre Schutz & Glanz. Polymer-Versiegelung (in Aufbereitung inklusive) 6–12 Monate für wenig Geld.</p>
              </div>
            </div>

            <h2 id="kombination" className="text-2xl font-display font-bold text-dark-900 mb-4 mt-12">Die Königsklasse: PPF + Keramik kombiniert</h2>
            <p className="text-dark-600 mb-4">Warum sich die Kombination für Neuwagen & Werterhalt-Fans lohnt:</p>
            <ul className="space-y-3 mb-8 text-dark-600">
              <li className="flex gap-3"><CheckCircle className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" /><div><strong>PPF an exponierten Stellen:</strong> Frontstoßfänger, Motorhaube (teil/voll), Kotflügel, Außenspiegel, Türkanten – dort wo Steinschlag & Kratzer drohen</div></li>
              <li className="flex gap-3"><CheckCircle className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" /><div><strong>Keramik auf PPF & Rest:</strong> Dach, Heck, Seitenteile, Heckklappe – hydrophober Effekt, Glanz, UV-Schutz überall</div></li>
              <li className="flex gap-3"><CheckCircle className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" /><div><strong>Keramik AUF der PPF:</strong> Veredelt die Folie, macht sie noch hydrophober, schützt Folie vor Vergilbung, verlängert Lebensdauer</div></li>
            </ul>

            <div className="bg-primary-600 text-white rounded-2xl p-8 text-center mb-12">
              <h3 className="text-2xl font-display font-bold mb-4">Individuelle Beratung gewünscht?</h3>
              <p className="text-primary-100 text-lg mb-6 max-w-2xl mx-auto">Wir prüfen Ihren Lack vor Ort, messen Lackdicke, besprechen Ihre Nutzung & empfehlen die passende Lösung – ehrlich, ohne Upselling. 10 % unter Konkurrenzpreisen.</p>
              <Link href="/kontakt" className="btn-primary bg-white text-primary-600 hover:bg-primary-50 inline-flex items-center gap-2">
                Jetzt unverbindlich anfragen
                <ArrowLeft className="w-5 h-5 rotate-180" />
              </Link>
            </div>

            <h2 id="faq" className="text-2xl font-display font-bold text-dark-900 mb-4 mt-12">FAQ – Keramik vs. PPF</h2>
            <dl className="space-y-6 mb-12">
              <div className="card p-6">
                <dt className="font-semibold text-dark-900 mb-2">Kann man Keramik AUF PPF machen?</dt>
                <dd className="text-dark-600">Ja, absolut empfehlenswert! Die Keramik versiegelt die PPF-Oberfläche, macht sie noch hydrophober, schützt vor Vergilbung und verlängert die Lebensdauer der Folie. Wir machen das standardmäßig bei Kombi-Aufträgen.</dd>
              </div>
              <div className="card p-6">
                <dt className="font-semibold text-dark-900 mb-2">Sieht man PPF auf dem Lack?</dt>
                <dd className="text-dark-600">Nein – hochwertige PPF (wir nutzen Top-Marken) ist optisch unsichtbar. Sie vertieft den Glanz sogar leicht. Nur bei sehr genauem Hinsehen an Kanten manchmal minimal sichtbar. Kein "Foliereffekt" wie bei Farbfolien.</dd>
              </div>
              <div className="card p-6">
                <dt className="font-semibold text-dark-900 mb-2">Kann man PPF wieder entfernen?</dt>
                <dd className="text-dark-600">Ja, rückstandslos. Der Originallack bleibt vollständig unversehrt. Ideal für Leasingrückgabe: PPF abziehen → Lack wie neu. Entfernung dauert ca. 4–8 Stunden je nach Fahrzeug.</dd>
              </div>
              <div className="card p-6">
                <dt className="font-semibold text-dark-900 mb-2">Wie pflege ich Keramik richtig?</dt>
                <dd className="text-dark-600">Handwäsche oder schonende Maschinenwäsche (keine Wachse/Shampoos mit Wachs). Alle 6–12 Monate einen Keramik-Topper/Booster auftragen (wir bieten Pflegesets an). Keine aggressiven Chemie, keine Bürstenwäsche.</dd>
              </div>
              <div className="card p-6">
                <dt className="font-semibold text-dark-900 mb-2">Lohnt sich PPF bei einem 5 Jahre alten Auto?</dt>
                <dd className="text-dark-600">Meist nicht. Der Lack hat bereits Mikrokratzer & Alterungsspuren. PPF konserviert den Zustand – wenn der Lack nicht mehr neuwertig ist, "konserviert" man den verschlissenen Zustand. Besser: Politur + Keramik.</dd>
              </div>
              <div className="card p-6">
                <dt className="font-semibold text-dark-900 mb-2">Was kostet die Kombination PPF Front + Keramik Rest?</dt>
                <dd className="text-dark-600">Ca. 2.500–3.500 € je nach Fahrzeuggröße & Lackzustand (Vorbereitung). Enthält: PPF Front (Motorhaube, Stoßfänger, Kotflügel, Spiegel) + 1-Step-Politur Gesamtfahrzeug + Keramikversiegelung Komplettfahrzeug (inkl. auf PPF).</dd>
              </div>
            </dl>

            <nav aria-label="Blog Navigation" className="flex justify-between border-t border-dark-200 pt-8">
              <Link href="/blog/autoaufbereitung-kosten" className="text-primary-600 hover:text-primary-700 font-medium">← Vorheriger Ratgeber: Autoaufbereitung Kosten</Link>
              <Link href="/blog/leasingrueckgabe-aufbereitung" className="text-primary-600 hover:text-primary-700 font-medium">Nächster Ratgeber: Leasing-Rückgabe →</Link>
            </nav>
          </div>
        </div>
      </article>
    </React.Fragment>
  )
}