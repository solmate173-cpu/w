'use client'

import Link from 'next/link'
import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, Send, Loader2, CheckCircle, AlertCircle } from 'lucide-react'

const services = [
  { value: 'pflege-detailing', label: 'Pflege & Detailing' },
  { value: 'schutz-versiegelung', label: 'Schutz & Versiegelung' },
  { value: 'folierung', label: 'Folierung & Design' },
  { value: 'smart-repair', label: 'Smart Repair' },
  { value: 'tuning-individualisierung', label: 'Tuning & Individualisierung' },
  { value: 'nachruestung', label: 'Nachrüstung & Technik' },
  { value: 'security', label: 'Security & Fahrzeugschutz' },
  { value: 'werterhalt', label: 'Werterhalt' },
  { value: 'raeder-zubehoer', label: 'Räder & Zubehör' },
  { value: 'leasingrueckgabe', label: 'Leasingrückgabe' },
  { value: 'beratung', label: 'Persönliche Beratung' },
  { value: 'mehrere', label: 'Mehrere Leistungen' },
]

export default function KontaktPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
    privacy: false,
  })
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.name.trim()) newErrors.name = 'Name ist erforderlich'
    if (!formData.email.trim()) newErrors.email = 'E-Mail ist erforderlich'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Ungültige E-Mail-Adresse'
    if (!formData.phone.trim()) newErrors.phone = 'Telefonnummer ist erforderlich'
    if (!formData.service) newErrors.service = 'Bitte wählen Sie eine Leistung'
    if (!formData.message.trim()) newErrors.message = 'Nachricht ist erforderlich'
    if (!formData.privacy) newErrors.privacy = 'Sie müssen der Datenschutzerklärung zustimmen'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setStatus('submitting')
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      setStatus('success')
      setFormData({ name: '', email: '', phone: '', service: '', message: '', privacy: false })
    } catch {
      setStatus('error')
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    if (type === 'checkbox') {
      setFormData(prev => ({ ...prev, [name]: (e.target as HTMLInputElement).checked }))
    } else {
      setFormData(prev => ({ ...prev, [name]: value }))
    }
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  return (
    <>
      <section className="page-intro">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Brotkrümelnavigation">
            <ol>
              <li><Link href="/" className="hover:text-primary-600">Startseite</Link></li>
              <li><span aria-current="page">Kontakt</span></li>
            </ol>
          </nav>
          <p className="eyebrow"><span></span>DEIN PROJEKT STARTET HIER</p>
          <h1>Erzähl uns<br /><span>von deinem Fahrzeug.</span></h1>
          <p>Du hast ein Ziel, wir den Weg. Beschreibe dein Vorhaben – wir melden uns zeitnah mit einer ehrlichen Einschätzung und einem fairen Angebot.</p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <div className="section-heading reveal" style={{ textAlign: 'left' }}>
                <p className="eyebrow"><span></span>KONTAKT</p>
                <h2>Dein direkter Draht zu uns.</h2>
              </div>
              <div className="space-y-6 mt-8">
                <a href="tel:+4915905689634" className="flex items-center gap-4 p-4 card group hover:bg-primary-50 reveal">
                  <div className="w-12 h-12 rounded-xl bg-primary-100 text-primary-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-dark-500">Telefonisch erreichen</p>
                    <p className="font-medium text-dark-900">+49 159 05689634</p>
                    <p className="text-xs text-dark-500">Mo–Sa · 08–18 Uhr</p>
                  </div>
                </a>
                <a href="mailto:info@wagenstolz.de" className="flex items-center gap-4 p-4 card group hover:bg-primary-50 reveal">
                  <div className="w-12 h-12 rounded-xl bg-primary-100 text-primary-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-dark-500">E-Mail schreiben</p>
                    <p className="font-medium text-dark-900">info@wagenstolz.de</p>
                    <p className="text-xs text-dark-500">Antwort innerhalb 24h</p>
                  </div>
                </a>
                <div className="flex items-center gap-4 p-4 card reveal">
                  <div className="w-12 h-12 rounded-xl bg-primary-100 text-primary-600 flex items-center justify-center">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-dark-500">Standort</p>
                    <p className="font-medium text-dark-900">Rehrener Straße 28</p>
                    <p className="text-xs text-dark-500">31749 Auetal</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 card reveal">
                  <div className="w-12 h-12 rounded-xl bg-primary-100 text-primary-600 flex items-center justify-center">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-dark-500">Öffnungszeiten</p>
                    <p className="font-medium text-dark-900">Mo–Fr 08–18 Uhr</p>
                    <p className="text-xs text-dark-500">Sa 09–13 Uhr</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="card p-6 lg:p-8 reveal">
              <div className="section-heading reveal" style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
                <p className="eyebrow"><span></span>UNVERBINDLICH ANFRAGEN</p>
                <h3>Dein Vorhaben in wenigen Schritten.</h3>
              </div>

              {status === 'success' && (
                <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-lg text-green-800 mb-6 reveal">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" />
                  <p>Deine Anfrage wurde gesendet. Wir melden uns innerhalb von 24 Stunden bei dir.</p>
                </div>
              )}

              {status === 'error' && (
                <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-lg text-red-800 mb-6 reveal">
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  <p>Etwas ist schiefgelaufen. Bitte versuche es später erneut oder rufe uns an.</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-dark-700 mb-1">Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-lg border ${errors.name ? 'border-red-500' : 'border-dark-300'} focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors`}
                      placeholder="Max Mustermann"
                      disabled={status === 'submitting'}
                    />
                    {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-dark-700 mb-1">E-Mail *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-lg border ${errors.email ? 'border-red-500' : 'border-dark-300'} focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors`}
                      placeholder="max@mustermann.de"
                      disabled={status === 'submitting'}
                    />
                    {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-dark-700 mb-1">Telefon *</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-lg border ${errors.phone ? 'border-red-500' : 'border-dark-300'} focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors`}
                      placeholder="+49 159 05689634"
                      disabled={status === 'submitting'}
                    />
                    {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
                  </div>
                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-dark-700 mb-1">Leistung *</label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-lg border ${errors.service ? 'border-red-500' : 'border-dark-300'} focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors`}
                      disabled={status === 'submitting'}
                    >
                      <option value="">Bitte wählen</option>
                      {services.map((s) => (
                        <option key={s.value} value={s.value}>{s.label}</option>
                      ))}
                    </select>
                    {errors.service && <p className="mt-1 text-sm text-red-600">{errors.service}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-dark-700 mb-1">Deine Nachricht *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className={`w-full px-4 py-3 rounded-lg border ${errors.message ? 'border-red-500' : 'border-dark-300'} focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors resize-none`}
                    placeholder="Beschreibe dein Vorhaben: Fahrzeugtyp, Zustand, gewünschte Leistung, Zeitrahmen, besondere Wünsche..."
                    disabled={status === 'submitting'}
                  />
                  {errors.message && <p className="mt-1 text-sm text-red-600">{errors.message}</p>}
                </div>

                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="privacy"
                    name="privacy"
                    checked={formData.privacy}
                    onChange={handleChange}
                    className="mt-1 w-4 h-4 rounded border-dark-300 text-primary-600 focus:ring-primary-500"
                    disabled={status === 'submitting'}
                  />
                  <label htmlFor="privacy" className="text-sm text-dark-600">
                    Ich habe die <a href="/datenschutz/" className="text-primary-600 hover:underline">Datenschutzerklärung</a> gelesen und stimme der Verarbeitung meiner Daten zur Bearbeitung dieser Anfrage zu. *
                  </label>
                  {errors.privacy && <p className="mt-1 text-sm text-red-600 ml-7">{errors.privacy}</p>}
                </div>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="btn-primary w-full md:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin mr-2" />
                      Wird gesendet...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      Unverbindlich anfragen
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-dark-50">
        <div className="container">
          <div className="text-center mb-12">
            <p className="eyebrow"><span></span>FAHRZEUGFOTO SCHICKEN</p>
            <h2 className="section-title">WhatsApp für schnelle Einschätzung</h2>
            <p className="section-subtitle">Schick uns Fotos deines Fahrzeugs per WhatsApp. Wir geben dir eine erste Einschätzung zu Aufwand, passender Leistung und Preisrahmen.</p>
          </div>
          <div className="max-w-xl mx-auto text-center">
            <a
              href="https://wa.me/4915905689634?text=Hallo%20WAGENSTOLZ%2C%20ich%20m%C3%B6chte%20mein%20Fahrzeug%20aufbereiten%20lassen.%20Ich%20schicke%20euch%20Fotos%20und%20w%C3%BCrde%20gern%20wissen%2C%20welches%20Paket%20passt."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center gap-3 text-lg px-8 py-4"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
              </svg>
              <span>Jetzt per WhatsApp kontaktieren</span>
            </a>
            <p className="mt-4 text-sm text-dark-500">Öffnet WhatsApp mit vorgefülltem Text</p>
          </div>
        </div>
      </section>
    </>
  )
}