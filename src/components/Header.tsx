'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { Menu, X, ChevronDown } from 'lucide-react'

const navItems = [
  { href: '/leistungen/', label: 'Leistungen', hasDropdown: true },
  { href: '/angebote/', label: 'Angebote' },
  { href: '/ueber-uns/', label: 'Über uns' },
  { href: '/projekte/', label: 'Einblicke' },
  { href: '/blog/', label: 'Blog' },
  { href: '/kontakt/', label: 'Kontakt' },
]

const dropdownItems = [
  { href: '/pflege-detailing/', label: 'Pflege & Detailing' },
  { href: '/schutz-versiegelung/', label: 'Schutz & Versiegelung' },
  { href: '/folierung/', label: 'Folierung & Design' },
  { href: '/smart-repair/', label: 'Smart Repair' },
  { href: '/tuning-individualisierung/', label: 'Tuning & Individualisierung' },
  { href: '/nachruestung/', label: 'Nachrüstung & Technik' },
  { href: '/security/', label: 'Security & Fahrzeugschutz' },
  { href: '/werterhalt/', label: 'Werterhalt' },
  { href: '/raeder-zubehoer/', label: 'Räder & Zubehör' },
]

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`header ${isScrolled ? 'shadow-sm' : ''}`}>
      <div className="header-inner">
        <Link href="/" className="wordmark" title="Zur Startseite">
          WAGEN<span>STOLZ</span>
          <small>PFLEGE. SCHUTZ. PERFEKTION.</small>
        </Link>

        <nav className="desktop-nav" aria-label="Hauptnavigation">
          {navItems.map((item) => (
            <div key={item.href} className="relative">
              {item.hasDropdown ? (
                <>
                  <button
                    className="flex items-center gap-1 text-dark-600 hover:text-primary-600 font-medium text-sm transition-colors"
                    onMouseEnter={() => setIsDropdownOpen(true)}
                    onMouseLeave={() => setIsDropdownOpen(false)}
                    aria-expanded={isDropdownOpen}
                    aria-haspopup="true"
                  >
                    {item.label}
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  {isDropdownOpen && (
                    <div
                      className="absolute left-0 top-full mt-2 w-56 bg-white rounded-xl border border-dark-200 shadow-lg py-2 z-50"
                      onMouseEnter={() => setIsDropdownOpen(true)}
                      onMouseLeave={() => setIsDropdownOpen(false)}
                    >
                      {dropdownItems.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          className="block px-4 py-2 text-dark-600 hover:bg-primary-50 hover:text-primary-600 text-sm transition-colors"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  href={item.href}
                  className="text-dark-600 hover:text-primary-600 font-medium text-sm transition-colors"
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}
          <Link href="/buchen/" className="button button-small header-cta btn-primary">
            Termin buchen
          </Link>
        </nav>

        <button
          className="menu-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? 'Menü schließen' : 'Menü öffnen'}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <dialog id="mobile-navigation" className="mobile-menu" open={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)}>
        <div className="mobile-menu-top">
          <span className="eyebrow">WAGENSTOLZ</span>
          <button
            className="menu-toggle"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-label="Menü schließen"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        <nav aria-label="Mobile Hauptnavigation" className="flex flex-col gap-4">
          <Link href="/" className="font-medium text-dark-900 py-2" onClick={() => setIsMobileMenuOpen(false)}>Startseite</Link>
          <Link href="/leistungen/" className="font-medium text-dark-900 py-2" onClick={() => setIsMobileMenuOpen(false)}>Leistungen</Link>
          <Link href="/angebote/" className="font-medium text-dark-900 py-2" onClick={() => setIsMobileMenuOpen(false)}>Angebote</Link>
          <Link href="/ueber-uns/" className="font-medium text-dark-900 py-2" onClick={() => setIsMobileMenuOpen(false)}>Über uns</Link>
          <Link href="/projekte/" className="font-medium text-dark-900 py-2" onClick={() => setIsMobileMenuOpen(false)}>Einblicke</Link>
          <Link href="/blog/" className="font-medium text-dark-900 py-2" onClick={() => setIsMobileMenuOpen(false)}>Blog</Link>
          <Link href="/kontakt/" className="font-medium text-dark-900 py-2" onClick={() => setIsMobileMenuOpen(false)}>Kontakt</Link>
        </nav>
        <Link href="/buchen/" className="btn-primary w-full text-center mt-4" onClick={() => setIsMobileMenuOpen(false)}>
          Termin buchen
        </Link>
        <p className="muted text-center mt-4 text-sm">Seit 2001. Hannover → Auetal.</p>
      </dialog>
    </header>
  )
}