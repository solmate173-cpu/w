import Link from 'next/link'
import { Clock, Calendar, ArrowRight } from 'lucide-react'

const posts = [
  {
    slug: 'autoaufbereitung-kosten',
    category: 'Pflege',
    readTime: '5 Min.',
    number: '01',
    title: 'Was kostet eine Autoaufbereitung – und was bekommst du dafür?',
    excerpt: 'Autoaufbereitung in Auetal: Innenraum ab 134,10 €, Rundumpflege ab 152,10 € und Keramik ab 629,10 €. Umfang und Preisfaktoren vergleichen.',
    date: '2026-10-26',
    updated: '2026-10-26',
  },
  {
    slug: 'keramikversiegelung-oder-ppf',
    category: 'Schutz',
    readTime: '5 Min.',
    number: '02',
    title: 'Keramikversiegelung oder PPF: Welcher Lackschutz passt?',
    excerpt: 'Keramikversiegelung oder PPF? Reinigung und mechanischen Schutz unterscheiden, beanspruchte Flächen auswählen und Folienränder, Untergrund und Pflege vorab klären.',
    date: '2026-10-26',
    updated: '2026-10-26',
  },
  {
    slug: 'leasingrueckgabe-aufbereitung',
    category: 'Werterhalt',
    readTime: '6 Min.',
    number: '03',
    title: 'Leasingrückgabe: Welche Aufbereitung ist wirklich sinnvoll?',
    excerpt: 'Leasingrückgabe vorbereiten: Schäden prüfen, Aufbereitung gezielt wählen, Zubehör und persönliche Daten rechtzeitig klären. Checkliste von WAGENSTOLZ in Auetal.',
    date: '2026-10-26',
    updated: '2026-10-26',
  },
  {
    slug: 'auto-polieren-kratzer-entfernen',
    category: 'Pflege',
    readTime: '4 Min.',
    number: '04',
    title: 'Auto polieren: Kratzer entfernen oder Lack schonen?',
    excerpt: 'Was Politur leistet, wo ihre Grenzen sind und wann Smart Repair die bessere Wahl ist. Entscheidungshilfe für deinen Lack.',
    date: '2026-11-02',
    updated: '2026-11-02',
  },
  {
    slug: 'winter-check-fahrzeug',
    category: 'Saison',
    readTime: '4 Min.',
    number: '05',
    title: 'Winter-Check: Das prüfen wir an deinem Fahrzeug.',
    excerpt: 'Batterie, Reifen, Frostschutz, Beleuchtung, Scheibenwischer – der komplette Check für sichere Fahrt in der kalten Jahreszeit.',
    date: '2026-11-10',
    updated: '2026-11-10',
  },
  {
    slug: 'fahrzeugaufbereitung-auetal-hannover',
    category: 'Standort',
    readTime: '3 Min.',
    number: '06',
    title: 'Autoaufbereitung in der Region: der Ratgeber.',
    excerpt: 'Auetal, Rinteln, Bückeburg, Stadthagen, Obernkirchen – was du über Anfahrtswege, Abholung und regionale Besonderheiten wissen solltest.',
    date: '2026-11-15',
    updated: '2026-11-15',
  },
]

export default function BlogPage() {
  return (
    <>
      <section className="page-intro">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Brotkrümelnavigation">
            <ol>
              <li><Link href="/" className="hover:text-primary-600">Startseite</Link></li>
              <li><span aria-current="page">Blog</span></li>
            </ol>
          </nav>
          <p className="eyebrow"><span></span>DER WAGENSTOLZ BLOG</p>
          <h1>Gute Entscheidungen<br /><span>beginnen mit Wissen.</span></h1>
          <p>Pflege, Schutz und Technik verständlich erklärt. Für dein Fahrzeug – und deinen nächsten Schritt.</p>
        </div>
      </section>

      <section className="blog-teaser section">
        <div className="container">
          <div className="blog-grid">
            {posts.map((post, index) => (
              <article key={post.slug} className="blog-card reveal" style={{ transitionDelay: `${index * 100}ms` }}>
                <div className="blog-card-top">
                  <span>{post.category} / {post.readTime} Lesezeit</span>
                  <span className="blog-card-number">{post.number}</span>
                </div>
                <Link href={`/blog/${post.slug}/`} className="block">
                  <h3>{post.title}</h3>
                </Link>
                <p>{post.excerpt}</p>
                <time className="blog-card-updated" dateTime={post.updated}>
                  Aktualisiert am {new Date(post.updated).toLocaleDateString('de-DE', { day: '2-digit', month: 'long', year: 'numeric' })}
                </time>
                <Link href={`/blog/${post.slug}/`} className="blog-card-link">
                  Ratgeber lesen
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </article>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/blog/archiv/" className="btn-secondary">
              Alle Ratgeber entdecken
            </Link>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container cta-inner reveal">
          <p className="eyebrow">DEIN NÄCHSTES KAPITEL</p>
          <h2>FRAGEN, DIE DER BLOG<br className="desktop-break" /> NICHT BEANTWORTET?</h2>
          <p>Du hast ein konkretes Vorhaben oder möchtest deine Situation persönlich besprechen? Schreib uns – wir nehmen uns Zeit.</p>
          <Link href="/kontakt/" className="btn-primary">Projekt besprechen</Link>
        </div>
      </section>
    </>
  )
}