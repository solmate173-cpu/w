import Link from 'next/link'
import { ArrowRight, CheckCircle } from 'lucide-react'

export default function BlogAutoaufbereitungKostenPage() {
  return (
    <>
      <section className="page-intro">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Brotkrümelnavigation">
            <ol>
              <li><Link href="/" className="hover:text-primary-600">Startseite</Link></li>
              <li><Link href="/blog/" className="hover:text-primary-600">Blog</Link></li>
              <li><span aria-current="page">Autoaufbereitung Kosten</span></li>
            </ol>
          </nav>
          <p className="eyebrow"><span></span>PFLEGE / 5 MIN. LESEZEIT</p>
          <h1>Was kostet eine Autoaufbereitung<br /><span>– und was bekommst du dafür?</span></h1>
          <time dateTime="2026-10-26" className="blog-card-updated">
            Aktualisiert am 26. Oktober 2026
          </time>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container max-w-3xl">
          <article className="max-w-none">
            <p className="lead text-lg text-dark-600 mb-8">
              Du suchst nach Preisen für Autoaufbereitung in Auetal, Rinteln, Bückeburg, Stadthagen oder Obernkirchen?
              Hier findest du transparente Einstiegspreise, was darin enthalten ist – und worauf du beim Vergleichen achten solltest.
            </p>

            <h2 className="text-2xl font-bold text-dark-900 mt-12 mb-4">Unsere Eröffnungsangebote 2026</h2>
            <p className="text-dark-600 mb-6">
              Gültig bis 31.12.2026. Alle Preise sind Einstiegspreise – Fahrzeuggröße, Zustand & gewünschter Umfang können den Aufwand beeinflussen.
              Wir klären das transparent vorab.
            </p>

            <div className="space-y-6 mb-12">
              <div className="card p-6 border-l-4 border-primary-500">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold text-dark-900">Innenraum. Neu erleben.</h3>
                  <span className="text-2xl font-bold text-primary-600">ab 134,10 €</span>
                </div>
                <p className="text-dark-600 mb-4">Für den Ort, an dem du jede Fahrt verbringst.</p>
                <ul className="space-y-2">
                  {['Gründliches Saugen von Innenraum und Kofferraum', 'Reinigung von Stoffsitzen und Fußmatten', 'Pflege von Kunststoffflächen und Türverkleidungen', 'Glasreinigung innen'].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-dark-600">
                      <CheckCircle className="w-5 h-5 text-primary-500 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href="/buchen/?leistung=pflege-detailing&angebot=innenraum" className="btn-primary mt-4 inline-block">Annahmetermin buchen</Link>
              </div>

              <div className="card p-6 border-l-4 border-primary-500 ring-2 ring-primary-500 relative">
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary-600 text-white text-sm font-medium rounded-full">
                  Beliebt
                </span>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold text-dark-900">Frischer Auftritt. Rundum.</h3>
                  <span className="text-2xl font-bold text-primary-600">ab 152,10 €</span>
                </div>
                <p className="text-dark-600 mb-4">Ein gepflegter Begleiter. Innen wie außen.</p>
                <ul className="space-y-2">
                  {['Schonende Handwäsche und Felgenreinigung', 'Innenraum saugen, Oberflächen reinigen', 'Glasreinigung innen und außen', 'Lackversiegelung und Reifenpflege'].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-dark-600">
                      <CheckCircle className="w-5 h-5 text-primary-500 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href="/buchen/?leistung=pflege-detailing&angebot=innen-aussen" className="btn-primary mt-4 inline-block">Annahmetermin buchen</Link>
              </div>

              <div className="card p-6 border-l-4 border-primary-500">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold text-dark-900">Lacktiefe. Die bleibt.</h3>
                  <span className="text-2xl font-bold text-primary-600">ab 629,10 €</span>
                </div>
                <p className="text-dark-600 mb-4">Gezielt vorbereiten. Mit Keramik schützen.</p>
                <ul className="space-y-2">
                  {['Handwäsche und Lackdekontamination', 'Einstufige Glanzpolitur', 'Vorbereitung und Entfettung der Lackflächen', 'Keramikversiegelung der lackierten Außenflächen'].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-dark-600">
                      <CheckCircle className="w-5 h-5 text-primary-500 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href="/buchen/?leistung=schutz-versiegelung&angebot=keramik" className="btn-primary mt-4 inline-block">Annahmetermin buchen</Link>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-dark-900 mt-12 mb-4">Was beeinflusst den Preis?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {[
                { title: 'Fahrzeuggröße', desc: 'Kleinwagen < Kompaktklasse < SUV/Van. Mehr Fläche = mehr Zeit & Material.' },
                { title: 'Zustand & Verschmutzung', desc: 'Stark verschmutzte Sitze, Tierhaare, Gerüche oder verkratzter Lack brauchen mehr Aufwand.' },
                { title: 'Material & Ausstattung', desc: 'Leder, Alcantara, Piano-Lack, Panorama-Dach – jedes Material braucht eigene Pflege.' },
                { title: 'Gewünschter Schutz', desc: 'Nur reinigen, oder auch versiegeln (Wachs, Polymer, Keramik)? Das verändert den Preis deutlich.' },
              ].map((factor) => (
                <div key={factor.title} className="card p-6">
                  <h3 className="font-bold text-dark-900 mb-3">{factor.title}</h3>
                  <p className="text-dark-600">{factor.desc}</p>
                </div>
              ))}
            </div>

            <h2 className="text-2xl font-bold text-dark-900 mt-12 mb-4">Einzelpreise (Auszug)</h2>
            <div className="overflow-x-auto mb-12">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-dark-300">
                    <th className="pb-3 font-medium text-dark-900">Leistung</th>
                    <th className="pb-3 font-medium text-right text-dark-900">Preis ab</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Handwäsche (Außen)', '49,00 €'],
                    ['Felgenreinigung (4 Stk.)', '39,00 €'],
                    ['Scheibenversiegelung', '49,00 €'],
                    ['Einzelsitz reinigen (Stoff)', '49,00 €'],
                    ['Lederpflege (komplett)', '89,00 €'],
                    ['Motorraum trockenreinigen', '79,00 €'],
                    ['Glanzpolitur (1-Stufig)', '199,00 €'],
                    ['Keramik-Sprühversiegelung', '69,00 €'],
                  ].map((row) => (
                    <tr key={row[0]} className="border-b border-dark-200">
                      <td className="py-3 text-dark-600">{row[0]}</td>
                      <td className="py-3 text-right font-medium text-dark-900">{row[1]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 className="text-2xl font-bold text-dark-900 mt-12 mb-4">10% günstiger als die Konkurrenz – garantiert.</h2>
            <p className="text-dark-600 mb-8">
              Wir prüfen regelmäßig die Preise vergleichbarer Anbieter in Auetal, Rinteln, Bückeburg, Stadthagen & Obernkirchen.
              Unsere Einstiegspreise liegen mindestens 10 % darunter – bei gleicher oder besserer Leistung.
              Solltest du ein vergleichbares Angebot günstiger finden, sprich uns an.
            </p>

            <div className="bg-primary-50 p-8 rounded-xl text-center">
              <p className="eyebrow text-primary-700">DEIN NÄCHSTER SCHRITT</p>
              <h3 className="text-2xl font-bold text-dark-900 mb-4">Bereit für dein Paket?</h3>
              <p className="text-dark-600 mb-6 max-w-xl mx-auto">Wähle deine Leistung, buche deinen Annahmetermin oder frag unverbindlich an.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/buchen/" className="btn-primary">
                  Annahmetermin buchen
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
                <Link href="/kontakt/" className="btn-secondary">
                  Vorab beraten lassen
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>
    </>
  )
}