import Link from 'next/link'
import { MapPin, Phone, Mail, Instagram, Facebook, Map } from 'lucide-react'

const locations = [
  { name: 'Auetal', slug: 'auetal' },
  { name: 'Rinteln', slug: 'rinteln' },
  { name: 'Bückeburg', slug: 'bueckeburg' },
  { name: 'Stadthagen', slug: 'stadthagen' },
  { name: 'Obernkirchen', slug: 'obernkirchen' },
  { name: 'Hannover', slug: 'hannover' },
]

const services = [
  { href: '/pflege-detailing/', label: 'Pflege & Detailing' },
  { href: '/schutz-versiegelung/', label: 'Schutz & Versiegelung' },
  { href: '/folierung/', label: 'Folierung & Design' },
  { href: '/smart-repair/', label: 'Smart Repair' },
  { href: '/leasingrueckgabe/', label: 'Leasingrückgabe vorbereiten' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-top">
        <div className="lg:col-span-2">
          <Link href="/" className="footer-brand">
            WAGENSTOLZ
          </Link>
          <p className="footer-claim">Pflege. Schutz. Perfektion.</p>
          <p className="address">
            Rehrener Straße 28<br />
            31749 Auetal<br />
            Deutschland
          </p>
          <p className="address mt-4">
            <a href="tel:+4915905689634" className="hover:text-primary-400 transition-colors">
              <Phone className="w-4 h-4 inline mr-1" />+49 159 05689634
            </a><br />
            <a href="mailto:info@wagenstolz.de" className="hover:text-primary-400 transition-colors">
              <Mail className="w-4 h-4 inline mr-1" />info@wagenstolz.de
            </a>
          </p>
          <div className="flex gap-4 mt-6">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-dark-400 hover:text-primary-400 transition-colors" aria-label="Instagram">
              <Instagram className="w-6 h-6" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-dark-400 hover:text-primary-400 transition-colors" aria-label="Facebook">
              <Facebook className="w-6 h-6" />
            </a>
            <a href="https://www.google.com/maps?cid=7179942944674704358" target="_blank" rel="noopener noreferrer" className="text-dark-400 hover:text-primary-400 transition-colors" aria-label="Google Maps">
              <Map className="w-6 h-6" />
            </a>
          </div>
        </div>
        <div className="footer-column">
          <h4 className="eyebrow text-white">ENTDECKEN</h4>
          <Link href="/leistungen/" className="block">Leistungen</Link>
          <Link href="/angebote/" className="block">Angebote</Link>
          <Link href="/ueber-uns/" className="block">Über uns</Link>
          <Link href="/projekte/" className="block">Einblicke</Link>
          <Link href="/blog/" className="block">Blog</Link>
          <Link href="/kontakt/" className="block">Kontakt</Link>
          <Link href="/buchen/" className="block">Termin buchen</Link>
          <Link href="/faq/" className="block">Fragen & Antworten</Link>
        </div>
        <div className="footer-column">
          <h4 className="eyebrow text-white">DEIN FAHRZEUG</h4>
          {services.map((s) => (
            <Link key={s.href} href={s.href} className="block">
              {s.label}
            </Link>
          ))}
        </div>
        <div className="footer-column footer-location">
          <h4 className="eyebrow text-white">VON HANNOVER NACH AUETAL</h4>
          <p className="since">Seit 2001.</p>
          <p className="muted">Erfahrung fährt mit.</p>
          <Link href="/kontakt/" className="text-link mt-4 inline-block">
            Projekt besprechen
          </Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-dark-400 text-sm">
            © 2026 WAGENSTOLZ Automotive Studio. Alle Rechte vorbehalten.
          </p>
          <div className="flex gap-6 text-sm text-dark-400">
            <Link href="/impressum/" className="hover:text-white transition-colors">Impressum</Link>
            <Link href="/datenschutz/" className="hover:text-white transition-colors">Datenschutz</Link>
            <Link href="/agb/" className="hover:text-white transition-colors">AGB</Link>
          </div>
        </div>
        <p className="text-center text-primary-400 text-sm mt-6">MIT AUFMERKSAMKEIT FÜRS DETAIL.</p>
      </div>
    </footer>
  )
}