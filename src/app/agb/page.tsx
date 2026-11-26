import Link from 'next/link'

export default function AGBPage() {
  return (
    <>
      <section className="page-intro">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Brotkrümelnavigation">
            <ol>
              <li><Link href="/" className="hover:text-primary-600">Startseite</Link></li>
              <li><span aria-current="page">AGB</span></li>
            </ol>
          </nav>
          <h1>Allgemeine Geschäftsbedingungen</h1>
          <p className="text-dark-600 mt-2">Stand: November 2026</p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container max-w-3xl">
          <div className="prose prose-dark max-w-none">
            <h2>§ 1 Geltungsbereich</h2>
            <p>
              Diese Allgemeinen Geschäftsbedingungen (AGB) gelten für alle Verträge, Lieferungen und sonstigen Leistungen der
              WAGENSTOLZ Automotive Studio (im Folgenden: „WAGENSTOLZ“ oder „wir“), Inhaber: [Dein Name], Rehrener Straße 28, 31749 Auetal,
              gegenüber ihren Kunden (im Folgenden: „Kunde“ oder „Sie“).
            </p>
            <p>Abweichende Bedingungen des Kunden erkennen wir nicht an, es sei denn, wir stimmen ihrer Geltung ausdrücklich schriftlich zu.</p>

            <h2>§ 2 Vertragsschluss</h2>
            <p>
              Die Darstellung unserer Leistungen auf der Website, in Angeboten oder in sozialen Medien stellt kein rechtlich bindendes Angebot dar.
              Ein Vertrag kommt erst durch die schriftliche Auftragsbestätigung durch WAGENSTOLZ oder durch Beginn der Ausführung der Leistung zustande.
            </p>
            <p>
              Mündliche Absprachen bedürfen zu ihrer Wirksamkeit der schriftlichen Bestätigung. Änderungen und Ergänzungen des Vertrages bedürfen der Schriftform.
            </p>

            <h2>§ 3 Leistungsumfang</h2>
            <p>
              Der Leistungsumfang ergibt sich aus der jeweiligen Auftragsbestätigung bzw. dem gewählten Paket.
              Nicht ausdrücklich aufgeführte Arbeiten (z. B. Demontage/Montage von Anbauteilen, Lackierung, mechanische Reparaturen)
              sind nicht Bestandteil des Vertrages, sofern nicht gesondert vereinbart.
            </p>
            <p>
              WAGENSTOLZ behält sich vor, die Ausführung der Leistung abzulehnen, wenn der Zustand des Fahrzeugs (z. B. starke Verschmutzung,
              Schimmel, Beschädigungen, die die Ausführung unmöglich machen oder unverhältnismäßigen Mehraufwand bedeuten) dies erfordert.
              In diesem Fall wird der Kunde vorab informiert und ein angepasstes Angebot unterbreitet.
            </p>

            <h2>§ 4 Preise und Zahlung</h2>
            <p>
              Es gelten die Preise zum Zeitpunkt der Auftragsbestätigung. Alle Preise verstehen sich in Euro inklusive der gesetzlichen Mehrwertsteuer.
              Preisänderungen aufgrund von Materialpreissteigerungen oder gesetzlichen Vorgaben bleiben vorbehalten; der Kunde wird vorab informiert.
            </p>
            <p>
              Die Zahlung erfolgt nach Abschluss der Arbeiten bei Fahrzeugabholung in bar, per EC-Karte oder Kreditkarte.
              Eine Zahlung per Überweisung ist nur nach vorheriger Vereinbarung möglich.
            </p>
            <p>
              Bei Zahlungsverzug ist WAGENSTOLZ berechtigt, Verzugszinsen in gesetzlicher Höhe zu fordern.
              Mahnkosten gehen zu Lasten des Kunden.
            </p>

            <h2>§ 5 Terminvereinbarung & Annahme</h2>
            <p>
              Vereinbarte Annahmetermine sind verbindlich. Der Kunde hat das Fahrzeug zum vereinbarten Termin in fahrbereitem Zustand zu übergeben.
              Bei nicht fristgerechter Übergabe ist WAGENSTOLZ berechtigt, eine angemessene Entschädigung für entgangene Arbeitszeit zu verlangen.
            </p>
            <p>
              Das Fahrzeug wird bei Annahme gemeinsam auf sichtbare Vorschäden (Kratzer, Dellen, Steinschläge, Beschädigungen an Anbauteilen)
              geprüft und in einem Übernahmeprotokoll festgehalten. Der Kunde erhält eine Kopie.
            </p>

            <h2>§ 6 Ausführung & Qualität</h2>
            <p>
              Die Arbeiten werden nach dem Stand der Technik und mit branchenüblicher Sorgfalt ausgeführt.
              Verwendete Materialien (Pflegeprodukte, Versiegelungen, Folien) entsprechen den Herstellervorgaben und werden fachgerecht appliziert.
            </p>
            <p>
              Bei Keramikversiegelungen und PPF-Folierungen hängen Haltbarkeit und Schutzwirkung von der anschließenden Pflege,
              der Nutzung und Umwelteinflüssen ab. WAGENSTOLZ übernimmt keine Garantie für eine bestimmte Haltbarkeitsdauer,
              sofern nicht Herstellergarantien (z. B. bei PPF-Folien) ausdrücklich vereinbart wurden.
            </p>

            <h2>§ 7 Abnahme & Mängelhaftung</h2>
            <p>
              Nach Fertigstellung wird der Kunde zur Abnahme aufgefordert. Die Abnahme erfolgt durch gemeinsame Inaugenscheinnahme am Fahrzeug.
              Mängel sind bei Abnahme unverzüglich anzuzeigen. Spätere Mängelrügen sind ausgeschlossen, sofern es sich nicht um versteckte Mängel handelt.
            </p>
            <p>
              Bei berechtigten Mängeln ist WAGENSTOLZ zur Nacherfüllung (Nachbesserung oder Ersatzleistung) berechtigt und verpflichtet.
              Schlägt die Nacherfüllung fehl, kann der Kunde Minderung verlangen oder vom Vertrag zurücktreten.
            </p>
            <p>
              Gewährleistungsansprüche verjähren innerhalb der gesetzlichen Fristen (2 Jahre bei Neuerstellung eines Werkes,
              1 Jahr bei sonstigen Werken), soweit nicht zwingende gesetzliche Vorschriften entgegenstehen.
            </p>

            <h2>§ 8 Haftung</h2>
            <p>
              WAGENSTOLZ haftet unbeschränkt für Vorsatz und grobe Fahrlässigkeit.
              Bei leichter Fahrlässigkeit haftet WAGENSTOLZ nur bei Verletzung wesentlicher Vertragspflichten (Kardinalpflichten)
              und beschränkt auf den vertragstypischen, vorhersehbaren Schaden.
            </p>
            <p>
              Die Haftung für Schäden an vom Kunden am Fahrzeug verbleibenden Gegenständen (persönliche Gegenstände, Navigationsgeräte, etc.)
              wird ausgeschlossen, sofern nicht vorsätzliches oder grob fahrlässiges Handeln vorliegt.
              Der Kunde wird gebeten, alle persönlichen Gegenstände vor der Übergabe zu entfernen.
            </p>
            <p>
              Für Schäden, die durch unsachgemäße Nutzung, Pflege oder Nachbehandlung durch den Kunden nach Abnahme entstehen,
              übernimmt WAGENSTOLZ keine Haftung.
            </p>

            <h2>§ 9 Eigentumsvorbehalt</h2>
            <p>
              Eingebaute Teile und aufgebrachte Materialien (z. B. Folien, Versiegelungen) bleiben bis zur vollständigen Bezahlung
              aller Forderungen aus dem Vertrag Eigentum von WAGENSTOLZ.
            </p>

            <h2>§ 10 Datenschutz</h2>
            <p>
              Personenbezogene Daten werden gemäß der Datenschutzerklärung (verfügbar unter /datenschutz/) verarbeitet.
              Der Kunde stimmt der Verarbeitung seiner Daten zur Vertragsabwicklung zu.
            </p>

            <h2>§ 11 Schlussbestimmungen</h2>
            <p>
              Erfüllungsort und Gerichtsstand für alle Streitigkeiten aus dem Vertragsverhältnis ist der Sitz von WAGENSTOLZ,
              sofern der Kunde Kaufmann, juristische Person des öffentlichen Rechts oder öffentlich-rechtliches Sondervermögen ist.
            </p>
            <p>
              Es gilt das Recht der Bundesrepublik Deutschland unter Ausschluss des UN-Kaufrechts (CISG).
            </p>
            <p>
              Sollte eine Bestimmung dieser AGB unwirksam sein oder werden, bleibt die Wirksamkeit der übrigen Bestimmungen unberührt.
              Die unwirksame Bestimmung ist durch eine wirksame zu ersetzen, die dem wirtschaftlichen Zweck am nächsten kommt.
            </p>

            <hr className="my-12" />

            <h2>Ergänzende Bedingungen für Terminbuchung über die Website</h2>
            <h3>1. Buchungsprozess</h3>
            <p>
              Die Online-Terminbuchung ist eine unverbindliche Terminanfrage. Der Termin wird erst durch Bestätigung per E-Mail oder Telefon durch WAGENSTOLZ verbindlich.
            </p>

            <h3>2. Stornierung & Verschiebung</h3>
            <p>
              Termine können bis 24 Stunden vor dem vereinbarten Zeitpunkt kostenfrei storniert oder verschoben werden.
              Bei kurzfristigerer Absage oder Nichterscheinen behält sich WAGENSTOLZ vor, eine Ausfallpauschale von 50 % des geschätzten Auftragswerts zu berechnen.
            </p>

            <h3>3. Fahrzeugübergabe</h3>
            <p>
              Das Fahrzeug soll in fahrbereitem Zustand (Tankinhalt mind. 20 %, keine Warndämpfe, alle Schlüssel vorhanden) übergeben werden.
              Persönliche Gegenstände sind zu entfernen. Wertgegenstände sind vom Kunden selbst zu verwahren.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}