import Link from 'next/link'

export default function DatenschutzPage() {
  return (
    <>
      <section className="page-intro">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Brotkrümelnavigation">
            <ol>
              <li><Link href="/" className="hover:text-primary-600">Startseite</Link></li>
              <li><span aria-current="page">Datenschutz</span></li>
            </ol>
          </nav>
          <h1>Datenschutzerklärung</h1>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container max-w-3xl">
          <div className="prose prose-dark max-w-none">
            <p className="mb-8">
              Stand: November 2026<br />
              Verantwortlicher im Sinne der DSGVO: WAGENSTOLZ Automotive Studio, Inhaber: [Dein Name], Rehrener Straße 28, 31749 Auetal, E-Mail: info@wagenstolz.de
            </p>

            <h2>1. Allgemeine Hinweise</h2>
            <p>
              Der Schutz Ihrer persönlichen Daten ist uns ein wichtiges Anliegen. Wir verarbeiten Ihre Daten ausschließlich auf Grundlage der gesetzlichen Bestimmungen
              (DSGVO, BDSG, TTDSG). In dieser Datenschutzerklärung informieren wir Sie über Art, Umfang und Zweck der Erhebung und Verwendung personenbezogener Daten.
            </p>

            <h2>2. Erhebung und Speicherung personenbezogener Daten</h2>
            <h3>a) Beim Besuch der Website</h3>
            <p>
              Beim Aufrufen unserer Website werden durch den Browser automatisch Informationen an den Server unserer Website gesendet.
              Folgende Daten werden temporär in einem Logfile gespeichert:
            </p>
            <ul>
              <li>IP-Adresse des anfragenden Rechners</li>
              <li>Datum und Uhrzeit des Zugriffs</li>
              <li>Name und URL der abgerufenen Datei</li>
              <li>Website, von der aus der Zugriff erfolgt (Referrer-URL)</li>
              <li>Verwendeter Browser und ggf. das Betriebssystem Ihres Rechners sowie der Name Ihres Access-Providers</li>
            </ul>
            <p>
              Die genannten Daten werden zu folgenden Zwecken verarbeitet: Gewährleistung eines reibungslosen Verbindungsaufbaus,
              Gewährleistung einer komfortablen Nutzung unserer Website, Auswertung der Systemsicherheit und -stabilität sowie zu weiteren administrativen Zwecken.
              Rechtsgrundlage ist Art. 6 Abs. 1 S. 1 lit. f DSGVO (berechtigtes Interesse).
            </p>

            <h3>b) Kontaktformular & Terminbuchung</h3>
            <p>
              Bei Nutzung des Kontaktformulars oder der Terminbuchung erheben wir folgende Pflichtangaben: Name, E-Mail-Adresse, Telefonnummer, Fahrzeugtyp,
              gewünschte Leistung, Wunschdatum, Wunschzeit, Kennzeichen (optional), Nachrichteninhalt.
              Die Verarbeitung erfolgt zur Bearbeitung Ihrer Anfrage und Terminvereinbarung (Art. 6 Abs. 1 S. 1 lit. b DSGVO).
              Die Daten werden nach Erledigung der Anfrage gelöscht, sofern keine gesetzlichen Aufbewahrungspflichten entgegenstehen.
            </p>

            <h3>c) WhatsApp-Kontakt</h3>
            <p>
              Über den WhatsApp-Button können Sie uns direkt kontaktieren. Dabei werden Ihre Telefonnummer und die von Ihnen gesendeten Inhalte
              (Text, Bilder) an WhatsApp (Meta Platforms Ireland Ltd.) übermittelt. Wir haben keinen Einfluss auf die Datenverarbeitung durch WhatsApp.
              Rechtsgrundlage ist Ihre Einwilligung (Art. 6 Abs. 1 S. 1 lit. a DSGVO), die Sie durch Klick auf den Button erteilen.
            </p>

            <h2>3. Cookies & Tracking</h2>
            <p>
              Unsere Website verwendet technisch notwendige Cookies, die für den Betrieb der Seite erforderlich sind (z. B. Session-Cookies, CSRF-Schutz).
              Diese werden auf Basis von Art. 6 Abs. 1 S. 1 lit. f DSGVO gesetzt.
            </p>
            <p>
              Analytische Cookies (Google Analytics) werden nur mit Ihrer ausdrücklichen Einwilligung gesetzt (Art. 6 Abs. 1 S. 1 lit. a DSGVO).
              Sie können Ihre Einwilligung jederzeit über den Button "Datenschutz-Einstellungen" im Footer widerrufen oder anpassen.
            </p>

            <h2>4. Google Analytics</h2>
            <p>
              Diese Website nutzt Google Analytics, einen Webanalysedienst der Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland.
              Google Analytics verwendet Cookies, die eine Analyse der Benutzung der Website durch Sie ermöglichen.
              Die durch den Cookie erzeugten Informationen über Ihre Benutzung dieser Website werden in der Regel an einen Server von Google in den USA
              übertragen und dort gespeichert. Wir haben die IP-Anonymisierung aktiviert, sodass Ihre IP-Adresse von Google innerhalb von Mitgliedstaaten
              der EU oder in anderen Vertragsstaaten des Abkommens über den Europäischen Wirtschaftsraum zuvor gekürzt wird.
            </p>
            <p>
              Sie können die Speicherung der Cookies durch eine entsprechende Einstellung Ihrer Browser-Software verhindern;
              wir weisen Sie jedoch darauf hin, dass Sie in diesem Fall gegebenenfalls nicht sämtliche Funktionen dieser Website vollumfänglich nutzen können.
              Sie können darüber hinaus die Erfassung der durch das Cookie erzeugten und auf Ihre Nutzung der Website bezogenen Daten
              (inkl. Ihrer IP-Adresse) an Google sowie die Verarbeitung dieser Daten durch Google verhindern, indem Sie das unter dem folgenden Link
              verfügbare Browser-Plugin herunterladen und installieren:
              <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline">
                https://tools.google.com/dlpage/gaoptout
              </a>
            </p>

            <h2>5. Cloudflare</h2>
            <p>
              Diese Website wird über das CDN und die Sicherheitsdienste von Cloudflare (Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA)
              ausgeliefert. Cloudflare verarbeitet Metadaten (IP-Adresse, Request-Header) zum Schutz vor DDoS-Angriffen, zur Performance-Optimierung
              und zur SSL/TLS-Terminierung. Rechtsgrundlage ist Art. 6 Abs. 1 S. 1 lit. f DSGVO (berechtigtes Interesse an Sicherheit & Verfügbarkeit).
            </p>

            <h2>6. Cloudflare Zaraz (Analytics/Consent)</h2>
            <p>
              Wir nutzen Cloudflare Zaraz für Consent-Management und optionale Analytics-Skripte. Zaraz lädt Skripte serverseitig,
              wodurch keine Drittanbieter-Cookies im Browser gesetzt werden, bevor Sie eingewilligt haben.
            </p>

            <h2>7. Google Fonts (lokal eingebunden)</h2>
            <p>
              Die auf dieser Website verwendeten Schriftarten (Inter, Poppins) werden lokal von unserem Server geladen.
              Es findet keine Verbindung zu Google-Servern statt. Somit werden keine Daten an Google übermittelt.
            </p>

            <h2>8. Lucide Icons</h2>
            <p>
              Die auf dieser Website verwendeten Icons stammen aus der Open-Source-Bibliothek Lucide (MIT License) und werden lokal eingebunden.
              Es findet keine Verbindung zu externen Servern statt.
            </p>

            <h2>9. Ihre Rechte</h2>
            <p>Sie haben gegenüber uns folgende Rechte hinsichtlich der Sie betreffenden personenbezogenen Daten:</p>
            <ul>
              <li>Recht auf Auskunft (Art. 15 DSGVO)</li>
              <li>Recht auf Berichtigung (Art. 16 DSGVO)</li>
              <li>Recht auf Löschung (Art. 17 DSGVO)</li>
              <li>Recht auf Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
              <li>Recht auf Datenübertragbarkeit (Art. 20 DSGVO)</li>
              <li>Recht auf Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)</li>
              <li>Recht auf Beschwerde bei einer Aufsichtsbehörde (Art. 77 DSGVO)</li>
            </ul>
            <p>Zur Ausübung Ihrer Rechte wenden Sie sich bitte an: info@wagenstolz.de</p>

            <h2>10. Widerspruchsrecht</h2>
            <p>
              Sofern wir Ihre personenbezogenen Daten auf Grundlage von berechtigten Interessen (Art. 6 Abs. 1 S. 1 lit. f DSGVO) verarbeiten,
              haben Sie das Recht, aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit gegen diese Verarbeitung Widerspruch einzulegen.
              Wir verarbeiten die personenbezogenen Daten dann nicht mehr, es sei denn, wir können zwingende schutzwürdige Gründe für die Verarbeitung
              nachweisen, die Ihre Interessen, Rechte und Freiheiten überwiegen, oder die Verarbeitung dient der Geltendmachung, Ausübung oder Verteidigung
              von Rechtsansprüchen.
            </p>

            <h2>11. Speicherdauer</h2>
            <p>
              Personenbezogene Daten werden gelöscht, sobald der Zweck der Verarbeitung entfällt oder Sie Ihre Einwilligung widerrufen,
              sofern keine gesetzlichen Aufbewahrungspflichten (z. B. steuerrechtliche Aufbewahrungspflichten nach AO/HGB) entgegenstehen.
            </p>

            <h2>12. Datensicherheit</h2>
            <p>
              Wir verwenden innerhalb des Website-Besuchs das verbreitete SSL/TLS-Verfahren (HTTPS) in Verbindung mit der jeweils höchsten
              Verschlüsselungsstufe, die von Ihrem Browser unterstützt wird. Unsere Sicherheitsmaßnahmen werden entsprechend der technologischen
              Entwicklung fortlaufend verbessert.
            </p>

            <h2>13. Änderung dieser Datenschutzerklärung</h2>
            <p>
              Wir behalten uns vor, diese Datenschutzerklärung anzupassen, damit sie stets den aktuellen rechtlichen Anforderungen entspricht
              oder um Änderungen unserer Leistungen in der Datenschutzerklärung umzusetzen. Für Ihren nächsten Besuch gilt dann die neue Datenschutzerklärung.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}