/**
 * DRAFT – Wochenplan Ratgeber ab 28.10.2026 (Amin-Freigabe 03.12.2026).
 * NOCH NICHT in content/ratgeber.ts eingebunden – kein Live-Deploy ohne Freigabe.
 *
 * Nach Freigabe:
 * 1) Datei nach content/ratgeber-articles-wochenplan-okt-nov-2026.ts verschieben (ohne drafts/)
 * 2) In ratgeber.ts importieren + Spread
 * 3) Slugs in ratgeber-published-dates.ts setzen (siehe Kommentarende)
 * 4) Cluster in ratgeber-clusters.ts ergänzen
 *
 * Quellen: PfleBeR 22.09.2026 / gelt. 06.10.2026 + Erläuterungen;
 * IndBauR NRW Sicherheitskategorien; Ausarbeitung Schiebleitern Bestand.
 */
import type { RatgeberArticle } from "./ratgeber-types";

export const RATGEBER_ARTICLES_WOCHENPLAN_OKT_NOV_2026: RatgeberArticle[] = [
  {
    slug: "pfleber-nrw-2026-aenderungen-pflege-betreuungsrichtlinie",
    title: "PfleBeR NRW 2026: Was sich gegenüber der alten Pflege-Betreuungsrichtlinie ändert",
    excerpt:
      "Seit 6.10.2026 gilt die neue Pflege- und Betreuungsbaurichtlinie. Netto-Raumfläche statt Brutto-Grundfläche, stiller Alarm, Feststellanlagen an Privattüren und die Löschanlagen-Variante – was Planung und Brandschutzkonzept in NRW jetzt anders machen müssen.",
    metaTitle: "PfleBeR NRW 2026 Änderungen | H&S+",
    metaDescription:
      "PfleBeR NRW ab 6.10.2026: NRF statt BGF, stiller Alarm, Raumgruppen-Türen, Feuerlöschanlage. Delta zur Richtlinie 2011 für Planung und Konzept.",
    keywords: [
      "PfleBeR NRW 2026",
      "Pflege Betreuungsbaurichtlinie NRW",
      "Pflegeheim Brandschutz NRW",
      "Netto-Raumfläche Pflegeeinrichtung",
      "stille Alarmierung Pflegeheim",
      "Sonderbau Pflegeeinrichtung NRW",
      "Brandschutzkonzept Pflege NRW",
    ],
    publishedAt: "2026-10-28",
    sections: [
      {
        id: "einordnung",
        title: "Warum die neue Richtlinie zählt – und was sie rechtlich ist",
        paragraphs: [
          "Am 6. Oktober 2026 ist die Pflege- und Betreuungsbaurichtlinie Nordrhein-Westfalen (kurz: PfleBeR) in Kraft getreten. Sie ersetzt die Richtlinie vom 17. März 2011. Für Neubauten und genehmigungspflichtige Änderungen von Einrichtungen mit Pflege- und Betreuungsleistungen ist das die neue Orientierung der Bauaufsicht.",
          "Die PfleBeR ist keine Verordnung und kein Gesetz. Sie ist eine besondere Verwaltungsvorschrift zu § 50 Abs. 1 der Bauordnung für das Land Nordrhein-Westfalen 2018 (BauO NRW 2018), erlassen nach § 87 Abs. 1 Satz 3. Sie konkretisiert besondere bauaufsichtliche Anforderungen und mögliche Erleichterungen für Sonderbauten mit Pflege und Betreuung.",
          "Für Bauherrinnen und Bauherren in Köln und NRW heißt das: Wer ein Pflegeheim, eine betreute Wohngruppe oder eine vergleichbare Einrichtung plant, sollte die Fassung 2026 lesen – und nicht die alten PDF aus dem Archiv. Die lokalen Dateien der Fassung 2011 sind historisch; die verbindliche Textfassung steht auf recht.nrw.de.",
          "Dieser Ratgeber fasst das Delta zur alten Richtlinie so zusammen, dass Sie es in Brandschutzkonzept, Stellungnahme und Angebotspraxis nutzen können. Er ersetzt keine behördliche Einordnung und kein prüffähiges Konzept.",
        ],
      },
      {
        id: "geltung",
        title: "Wann die PfleBeR überhaupt greift",
        paragraphs: [
          "Zwei Filter müssen passen. Erstens: Es muss ein Sonderbau nach § 50 BauO NRW vorliegen – typisch über § 47 Abs. 5 in Verbindung mit § 50 Abs. 2 Nr. 8 (Pflege oder Betreuung bei eingeschränkter Selbstrettungsfähigkeit, abhängig von Personenzahl oder Intensivpflege). Zweitens: Die Einrichtung muss größer als 200 Quadratmeter Netto-Raumfläche sein – einzeln oder summiert, wenn mehrere Einheiten auf gemeinsame Rettungswege angewiesen sind.",
          "Netto-Raumfläche (NRF) meint die Fläche nach DIN 277:2021-08. Das ist der erste große Wechsel gegenüber 2011: Damals maß man in Brutto-Grundfläche (BGF). Wer noch mit BGF rechnet, riskiert falsche Schwellenentscheidungen. Die Prüfverordnung (PrüfVO NRW) spricht in den Erläuterungen zur PfleBeR weiterhin von 500 Quadratmetern BGF für Prüfsachverständigenpflichten – das ist ein anderes Maß und darf nicht mit der 200-Quadratmeter-NRF-Schwelle vermischt werden.",
          "Ausgenommen bleiben Krankenhäuser, Kindertageseinrichtungen und Einrichtungen der Kindertagespflege sowie Einrichtungen der Tagespflege mit zwei stufenlosen Ausgängen ins Freie. Nicht jede Tagespflege ist also ausgenommen – nur die mit zwei stufenlosen Ausgängen.",
        ],
        list: [
          "Zuerst Sonderbau prüfen, dann Anwendungsbereich der Richtlinie",
          "200 m² NRF: einzeln oder summiert bei gemeinsamen Rettungswegen",
          "Pflege und Betreuung kumulativ – reine Betreuung ohne Pflege fällt typischerweise raus",
          "Wohnungen mit Pflege „auf Veranlassung der Wohnungsinhaber“ sind keine Einrichtung im Sinne der Richtlinie",
        ],
      },
      {
        id: "delta",
        title: "Die wichtigsten Änderungen 2011 → 2026",
        paragraphs: [
          "Die folgende Übersicht ist die Arbeitsliste für Konzept und Bauvorlagen. Details zu Raumgruppen und zur Löschanlagen-Variante vertiefen die Folgearartikel dieser Serie.",
        ],
        table: {
          caption: "Delta Pflege-Betreuungsrichtlinie 2011 → PfleBeR 2026 (Auswahl)",
          headers: ["Thema", "2011", "2026"],
          rows: [
            ["Rechtsgrundlage", "§ 85 Abs. 9 / § 54 BauO alt", "§ 87 Abs. 1 S. 3 / § 50 Abs. 1 BauO 2018"],
            ["Flächenmaß", "Brutto-Grundfläche (BGF)", "Netto-Raumfläche (NRF) DIN 277:2021-08"],
            ["Tagespflege-Ausnahme", "Ausgänge nicht über notwendige Treppen", "zwei stufenlose Ausgänge ins Freie"],
            ["WTG-Abwägung", "§ 15 Abs. 1 WTG (alt)", "§ 12 Abs. 1 Wohn- und Teilhabegesetz (WTG)"],
            ["Privattüren Raumgruppe", "Freilauftürschließer; Alternative Personalnachweis", "Feststellanlage mit Freilauftürschließer; Alternative selektive Ansteuerung durch Brandmeldeanlage"],
            ["Kleine Raumgruppe ≤ 250 m²", "andere Nummernschema", "Erleichterungen Nr. 4.4, 7.2–7.5, 8.3 bei Voraussetzungen a–c; zusätzlich Nr. 5.4.4 bei ≤ 6 Personen ohne Intensivpflege"],
            ["Feuerlöscheinrichtungen", "Feuerlöscher; trockene Leitungen bei „mittlerer Höhe“", "Wandhydranten Typ F oder trockene Leitungen oder keine – jeweils mit Brandschutzdienststelle"],
          ],
        },
      },
      {
        id: "alarm-tueren",
        title: "Stiller Alarm und Türen in Raumgruppen – was sich im Alltag ändert",
        paragraphs: [
          "Die Brandmeldeanlage (BMA) muss flächendeckend und selbsttätig sein und zur einheitlichen Leitstelle aufgeschaltet werden. Gleichzeitig verlangt Nr. 7.5 eine stille Alarmierung des zuständigen Personals – zum Beispiel über Funkmeldeempfänger – mit Anzeige von Zimmernummer und Geschoss. Eine flächige Sirene für alle Bewohnerinnen und Bewohner ist im Regelfall nicht das Ziel: Viele Menschen können sich nicht selbst retten oder reagieren bei Alarm falsch.",
          "In Raumgruppen müssen Türen zu Privaträumen selbstschließend sein und über Feststellanlagen mit elektrisch betriebenen Freilauftürschließern verfügen (Nr. 5.4.4). Ein Freilauftürschließer allein reicht nicht. Alternative: selektive Ansteuerung durch die Brandmeldeanlage – nur mit Grundzügen im Brandschutzkonzept und ohne flächiges Zuschlagen aller Türen, das die Selbstrettung blockiert. Das ist eine besondere Anforderung nach § 50, keine Abweichung nach § 69.",
          "Grenzfall ja: Raumgruppe mit Feststellanlagen an Privattüren, stiller Personalalarm, Leitstellenaufschaltung. Grenzfall nein: „Wir nehmen Rauchwarnmelder und lassen die Zimmertüren offen“ – ohne die Voraussetzungen der kleinen Raumgruppe nach Nr. 6.2 oder der Löschanlagen-Variante nach Nr. 7.8.",
        ],
      },
      {
        id: "varianten",
        title: "Drei Wege: Standard, kleine Raumgruppe, Löschanlage",
        paragraphs: [
          "Die Richtlinie bietet Varianten. Standard: vollständige technische Ausrüstung mit Brandmeldeanlage, Sicherheitsbeleuchtung, Sicherheitsstromversorgung und Blitzschutz. Kleine Raumgruppen mit höchstens 250 Quadratmetern NRF können unter kumulativen Voraussetzungen (Höhe, Anzahl gemeinsamer Rettungswege, Brandfrüherkennung) auf Teile der Technik verzichten. Mit selbsttätiger Feuerlöschanlage entfallen in geschützten Bereichen mehrere bauliche Sonderanforderungen – die Früherkennung bleibt trotzdem Pflicht.",
          "Im Brandschutzkonzept ist nach Nr. 9 und § 9 Abs. 2 Satz 1 Nr. 16 BauPrüfVO der sichere Verbleib hilfsbedürftiger Personen nachzuweisen: Personalzahlen, Maßnahmen (zum Beispiel Türschließen) und Hilfsmaßnahmen bis zum Eintreffen der Feuerwehr. Fehlen die Angaben bei Antragstellung, kann die Bauaufsicht die Nachreichung vor Genehmigung gestatten – nicht endlos aufschieben.",
        ],
        list: [
          "Variante A: Standard-Technik mit stiller Brandmeldeanlage",
          "Variante B: Raumgruppe ≤ 250 m² NRF nach Nr. 6.2",
          "Variante C: selbsttätige Feuerlöschanlage nach Nr. 7.8",
          "Immer: sicherer Verbleib und Personal im Konzept (Nr. 9)",
        ],
      },
      {
        id: "bestand",
        title: "Bestand: keine pauschale Aufrüstung auf 2026",
        paragraphs: [
          "Rechtmäßig bestehende Einrichtungen genießen Bestandsschutz. Die PfleBeR 2026 zielt auf neue Einrichtungen. Eine Anpassung des Bestands an die neue Richtlinie verlangt § 59 Abs. 1 BauO NRW nur bei Gefahr für Leben und Gesundheit im Einzelfall. Wesentliche Änderungen und Nutzungsänderungen folgen § 59 Abs. 2 – etwa der Wechsel vom Wohn-Pflege-Bereich zum Raumgruppenmodell.",
          "Praxis in NRW: Mehrbett- zu Einzelzimmern ohne Personenerhöhung ist typischerweise keine Nutzungsänderung. Wer aber die Grundstruktur wechselt, braucht ein neues Genehmigungsverfahren. Details und Entscheidungslogik: [Bestandsschutz im Brandschutz](/ratgeber/bestandsschutz-technische-sanierung-bauo-nrw) und [Nutzungsänderung Brandschutz](/ratgeber/nutzungsaenderung-brandschutz-bauo-nrw).",
        ],
      },
      {
        id: "checkliste",
        title: "Checkliste für Konzept und Bauvorlagen",
        paragraphs: [
          "Nutzen Sie die Liste als Arbeitskontrolle, bevor Sie Unterlagen einreichen oder ein Angebot schreiben.",
        ],
        list: [
          "Sonderbau-Tatbestand und 200 m² NRF (ggf. Summierung) dokumentiert",
          "Flächenmodell NRF DIN 277 – nicht versehentlich BGF der alten Richtlinie",
          "Wohnen (Kriterien a–e) oder Einrichtung? Wohn- und Teilhabegesetz (WTG) nicht mit PfleBeR gleichsetzen",
          "Typ: Wohn-Pflege-Bereich oder Raumgruppe; Variante A/B/C gewählt",
          "Brandmeldeanlage: still + Leitstelle – oder Lösch-/Früherkennungsvariante sauber beschrieben",
          "Raumgruppen-Türen Nr. 5.4.4: Feststellanlage oder selektive Brandmeldeanlage im Konzept",
          "Nr. 9: Verbleibflächen, Personal Tag/Nacht, Rettungsmittel",
          "PrüfVO: Gesamt-BGF Pflege/Betreuung über 500 m²?",
        ],
      },
      {
        id: "hinweis",
        title: "Grenzen dieses Ratgebers",
        paragraphs: [
          "Dieser Text fasst die PfleBeR vom 22. September 2026 (gültig ab 6. Oktober 2026) und die Anlage Erläuterungen für die Praxis zusammen. Maßgeblich bleiben der amtliche Wortlaut auf recht.nrw.de, die BauO NRW und die Entscheidung der Bauaufsicht. Der ältere Ratgeber [Pflegeeinrichtungen NRW](/ratgeber/pflegeeinrichtung-sonderbau-nrw) beschreibt die Systematik der Vorgängerfassung und wird durch diese Serie ergänzt. Für Ihr Vorhaben helfen [Brandschutzberatung](/brandschutzberatung-koeln) und bei Bedarf ein [Brandschutzkonzept](/brandschutzkonzept-koeln).",
        ],
      },
    ],
    relatedLinks: [
      { href: "/ratgeber/pflegeeinrichtung-sonderbau-nrw", label: "Pflegeeinrichtung (Grundlagen)" },
      { href: "/ratgeber/brandschutzkonzept-wann-noetig", label: "Brandschutzkonzept: wann Pflicht?" },
      { href: "/ratgeber/brandmeldeanlage-wann-pflicht-sbauvo-nrw", label: "Brandmeldeanlage" },
      { href: "/ratgeber/sonderbauten-brandschutz", label: "Sonderbauten § 50" },
      { href: "/brandschutzkonzept-koeln", label: "Brandschutzkonzept Köln" },
      { href: "/brandschutzberatung-koeln", label: "Brandschutzberatung Köln" },
    ],
    faq: [
      {
        question: "Seit wann gilt die PfleBeR 2026?",
        answer:
          "Gültig ab bzw. in Kraft seit 6. Oktober 2026 (Runderlass vom 22. September 2026, MB.NRW 2026 Nr. 280). Gleichzeitig trat die Richtlinie vom 17. März 2011 außer Kraft.",
      },
      {
        question: "Was ist der Unterschied zwischen NRF und BGF?",
        answer:
          "Die PfleBeR 2026 misst in Netto-Raumfläche nach DIN 277:2021-08. Die alte Richtlinie maß in Brutto-Grundfläche. Die PrüfVO-Schwelle von 500 m² in den Erläuterungen bleibt als Brutto-Grundfläche formuliert – nicht vermischen.",
      },
      {
        question: "Muss ich bestehende Pflegeheime auf den Stand 2026 nachrüsten?",
        answer:
          "Nicht pauschal. Bestandsschutz gilt; Anpassung über § 59 Abs. 1 BauO NRW nur bei Gefahr für Leben und Gesundheit. Bei wesentlichen Änderungen und Nutzungsänderungen gelten andere Regeln.",
      },
      {
        question: "Reicht eine normale Brandmeldeanlage mit Sirene?",
        answer:
          "Im Regelfall nein als alleiniges Alarmierungskonzept. Nr. 7.5 verlangt stille Alarmierung des Personals mit Ort und Geschoss, plus Aufschaltung zur Leitstelle – wegen der besonderen Personenstruktur.",
      },
      {
        question: "Ist jede WTG-Einrichtung automatisch PfleBeR?",
        answer:
          "Nein. Das Wohn- und Teilhabegesetz knüpft nicht an dieselben baulichen Kriterien. Zuerst Wohnen versus Einrichtung, dann Sonderbau, dann 200 m² NRF und Ausnahmen prüfen.",
      },
      {
        question: "Was muss im Brandschutzkonzept zur Personenrettung stehen?",
        answer:
          "Nach Nr. 9: Nachweis sicherer Verbleib, Beschreibung der Maßnahmen, Rettung aus dem Brandraum, Rettungsmittel sowie Anzahl des Pflege- und Betreuungspersonals und Hilfsmaßnahmen bis zur Feuerwehr.",
      },
    ],
  },

  {
    slug: "sicherheitskategorien-indbaurl-nrw-k1-k4",
    title: "Sicherheitskategorien IndBauRL NRW: K1 bis K4 richtig wählen",
    excerpt:
      "Die Sicherheitskategorie steuert in der Industriebaurichtlinie zulässige Abschnittsflächen und Rettungswege. Was K1 bis K4 bedeuten, wann Werkfeuerwehr zählt und warum die Kategorie keine Gebäudeklasse ist.",
    metaTitle: "Sicherheitskategorien IndBauRL NRW K1–K4 | H&S+",
    metaDescription:
      "IndBauRL NRW: Sicherheitskategorien K1–K4. Brandmeldung, Werkfeuerwehr, Löschanlage. Wann welche Kategorie und was sie für Flächen und Konzept bedeutet.",
    keywords: [
      "Sicherheitskategorien IndBauRL NRW",
      "IndBauR Sicherheitskategorie K1 K4",
      "Brandbekämpfungsabschnitt IndBauRL",
      "Werkfeuerwehr Industriebau NRW",
      "Industriehalle Brandschutz NRW",
      "IndBauR Tabelle Brandabschnittsfläche",
    ],
    publishedAt: "2026-11-04",
    sections: [
      {
        id: "was-ist",
        title: "Was die Sicherheitskategorie wirklich ist",
        paragraphs: [
          "In der Richtlinie über den baulichen Brandschutz im Industriebau (Industriebaurichtlinie, IndBauR NRW) ist die Sicherheitskategorie eine Legaldefinition (Ziffer 3.12): eine Klassierungsstufe für die brandschutztechnische Infrastruktur eines Brandabschnitts oder Brandbekämpfungsabschnitts. Sie ergibt sich aus Brandmeldung, Art der Feuerwehr und Art einer Feuerlöschanlage.",
          "Sie ist keine Gebäudeklasse nach § 2 BauO NRW und keine Brandsicherheitsklasse (SKb) aus dem Rechenverfahren. Gebäudeklasse und Sonderbau-Prüfung nach § 50 laufen parallel. Die Kategorie wird je Abschnitt festgelegt – ein Gebäude kann mehrere Abschnitte mit unterschiedlichen Kategorien haben.",
          "Im vereinfachten Verfahren ohne Brandlastermittlung steuert die Kategorie mit Feuerwiderstand und Geschossigkeit die zulässige Brandabschnittsfläche (Tabelle 2). Im Rechenverfahren nach DIN 18230 hängt die Größe von Brandbekämpfungsabschnitten von Kategorie und äquivalenter Branddauer ab.",
        ],
      },
      {
        id: "kategorien",
        title: "K1 bis K4 – Infrastruktur in Klartext",
        paragraphs: [
          "K1: keine besonderen Maßnahmen für Brandmeldung und Brandbekämpfung im Sinne der höheren Stufen. K2: automatische Brandmeldeanlage, die nach den Anrechnungsregeln der Richtlinie zählt. K3.1 bis K3.4: Brandmeldeanlage plus anerkannte Werkfeuerwehr in steigender Stärke (Staffel hauptamtlich, Gruppe, zwei Staffeln, drei Staffeln). K4: selbsttätige Feuerlöschanlage.",
          "Staffel und Gruppe definiert Ziffer 3.12 nicht zahlenmäßig. Maßgeblich sind Landesrecht und die behördliche Anerkennung der Werkfeuerwehr. Ohne anerkannte Werkfeuerwehr mit Nachweis der Erreichbarkeit (Ziffer 3.13: typisch spätestens fünf Minuten nach Alarmierung an der Einsatzstelle) sind K3.1 bis K3.4 nicht ansetzbar.",
        ],
        table: {
          caption: "Sicherheitskategorien nach IndBauR NRW Ziffer 3.12 (Kurz)",
          headers: ["Kategorie", "Mindest-Infrastruktur", "Praxisnotiz"],
          rows: [
            ["K1", "keine besonderen Maßnahmen Brandmeldung/Brandbekämpfung", "Basis; öffentliche Feuerwehr"],
            ["K2", "automatische Brandmeldeanlage (anrechenbar)", "Früherkennung ohne Werkfeuerwehr-Stufe"],
            ["K3.1", "Brandmeldeanlage + Werkfeuerwehr Staffel (hauptamtlich)", "erste Werkfeuerwehr-Stufe"],
            ["K3.2", "Brandmeldeanlage + Werkfeuerwehr Gruppe", "höhere Stärke"],
            ["K3.3", "Brandmeldeanlage + mindestens 2 Staffeln", ""],
            ["K3.4", "Brandmeldeanlage + mindestens 3 Staffeln", "höchste K3-Unterstufe"],
            ["K4", "selbsttätige Feuerlöschanlage (anrechenbar)", "höchste Stufe"],
          ],
        },
      },
      {
        id: "ermittlung",
        title: "Wie Sie die Kategorie ermitteln – von oben nach unten",
        paragraphs: [
          "Prüfen Sie die höchste anrechenbare Kategorie: Zuerst K4 (selbsttätige Löschanlage nach den Regeln der Richtlinie). Dann K3.4 bis K3.1 mit Brandmeldeanlage und Werkfeuerwehr-Stärke. Dann K2 mit anrechenbarer Brandmeldeanlage. Sonst K1.",
          "Eine höhere Kategorie darf nicht nur auf dem Papier stehen. Fehlen Anlagen oder Werkfeuerwehr-Nachweise, führt das zu niedrigerer Kategorie und oft zu kleineren zulässigen Flächen oder schärferen Bauteilanforderungen. Halbstationäre Löschanlagen können unter Voraussetzungen in K3.1 bis K3.3 eine Stufe aufwerten – nicht auf K4 und nur mit Zustimmung der Werkfeuerwehr.",
        ],
        list: [
          "IndBauR überhaupt einschlägig? (Industriebau, Anwendungsbereich Abschnitt 2)",
          "Abschnitte festlegen (Brandabschnitt / Brandbekämpfungsabschnitt)",
          "Infrastruktur je Abschnitt nachweisen (Brandmeldeanlage, Löschung, Werkfeuerwehr)",
          "Kategorie dokumentieren und Tabellenwerte ableiten",
          "Gebäudeklasse und Sonderbau parallel nicht vergessen",
        ],
      },
      {
        id: "folgen",
        title: "Was die Kategorie rechtlich auslöst",
        paragraphs: [
          "Die Kategorie steuert unter anderem zulässige Brandabschnittsflächen, Einbauten und – im Rechenverfahren – Brandbekämpfungsabschnitte. Höhere Infrastruktur erlaubt oft größere Abschnitte; niedrigere Infrastruktur verlangt engere Grenzen oder mehr baulichen Widerstand.",
          "Grenzfall ja: Halle mit anrechenbarer Brandmeldeanlage, Kategorie K2 sauber im Konzept, Flächen nach Tabelle 2. Grenzfall nein: „Wir rechnen K4“, obwohl nur Handfeuerlöscher und keine selbsttätige Anlage vorhanden sind.",
          "Absenkung der Kategorie im Betrieb kann eine Nutzungsänderung auslösen, weil sich die genehmigte Infrastruktur ändert. Das gehört in Betrieb und Fortschreibung – nicht nur in die Erstgenehmigung.",
        ],
      },
      {
        id: "abgrenzung",
        title: "Abgrenzung zu Gebäudeklasse, SKb und Sonderbau",
        paragraphs: [
          "Gebäudeklasse 1 bis 5 gilt für jedes Gebäude nach Höhe und Nutzungseinheiten und wirkt kumulativ mit der IndBauR. Brandsicherheitsklassen SKb1 bis SKb3 bewerten einzelne Bauteile im Rechenverfahren – nicht die Betriebsinfrastruktur. Sonderbau nach § 50 stuft die Anlage ein, ersetzt aber weder IndBauR noch Sicherheitskategorie.",
          "Vertiefung Hallen und Lager: [Industriebau / IndBauR NRW](/ratgeber/industriebau-lagerhalle-indbaur-nrw). Brandabschnitte allgemein: [Brandabschnitte](/ratgeber/brandabschnitte-bauo-sbauvo-nrw).",
        ],
      },
      {
        id: "nachweis",
        title: "Was in Konzept und Bauvorlagen stehen muss",
        paragraphs: [
          "Je Abschnitt: gewählte Kategorie, Begründung über Anlagen und Werkfeuerwehr, Verweis auf Tabelle und Verfahren (vereinfacht oder DIN 18230). Bei Werkfeuerwehr: Anerkennung und Erreichbarkeitsnachweis. Bei Brandmeldeanlage und Löschanlage: Anrechenbarkeit nach den einschlägigen Ziffern der Richtlinie.",
          "Für die Abgrenzung Konzept versus Stellungnahme gilt dasselbe wie bei anderen Sonderbauten: Die Stellungnahme ordnet oft ein; das Konzept führt den vollständigen Nachweis. Orientierung: [Brandschutzkonzept wann nötig](/ratgeber/brandschutzkonzept-wann-noetig).",
        ],
      },
      {
        id: "hinweis",
        title: "Grenzen dieses Ratgebers",
        paragraphs: [
          "Dieser Text stützt sich auf die IndBauR NRW (Sicherheitskategorien Ziffer 3.12 und Folge) als Technische Baubestimmung. Er ersetzt keine Tabellenauswertung im Einzelfall, keine DIN-18230-Berechnung und keine Abstimmung mit Bauaufsicht und Brandschutzdienststelle. Für Industriebauvorhaben in NRW helfen [Brandschutzberatung](/brandschutzberatung-koeln) und [Brandschutzkonzept](/brandschutzkonzept-koeln).",
        ],
      },
    ],
    relatedLinks: [
      { href: "/ratgeber/industriebau-lagerhalle-indbaur-nrw", label: "IndBauR Hallen & Lager" },
      { href: "/ratgeber/brandabschnitte-bauo-sbauvo-nrw", label: "Brandabschnitte" },
      { href: "/ratgeber/brandmeldeanlage-wann-pflicht-sbauvo-nrw", label: "Brandmeldeanlage" },
      { href: "/ratgeber/sonderbauten-brandschutz", label: "Sonderbauten" },
      { href: "/brandschutzkonzept-koeln", label: "Brandschutzkonzept Köln" },
      { href: "/brandschutzberatung-koeln", label: "Brandschutzberatung Köln" },
    ],
    faq: [
      {
        question: "Ist die Sicherheitskategorie dasselbe wie die Gebäudeklasse?",
        answer:
          "Nein. Die Gebäudeklasse folgt § 2 BauO NRW. Die Sicherheitskategorie beschreibt die brandschutztechnische Infrastruktur eines Abschnitts nach IndBauR und steuert dort Flächen und weitere Regeln.",
      },
      {
        question: "Kann ich K4 ansetzen, wenn ich eine gute Betriebsfeuerwehr habe?",
        answer:
          "K4 knüpft an die selbsttätige Feuerlöschanlage. Werkfeuerwehr führt in die K3-Stufen (mit Brandmeldeanlage). Ohne anerkannte Werkfeuerwehr und Erreichbarkeitsnachweis sind K3.1–K3.4 nicht haltbar.",
      },
      {
        question: "Muss das ganze Gebäude dieselbe Kategorie haben?",
        answer:
          "Nein. Die Kategorie wird je Brandabschnitt bzw. Brandbekämpfungsabschnitt festgelegt. Unterschiedliche Abschnitte können unterschiedliche Kategorien haben.",
      },
      {
        question: "Was passiert, wenn die Kategorie im Betrieb sinkt?",
        answer:
          "Dann stimmt die genehmigte Infrastruktur oft nicht mehr. Das kann eine Nutzungsänderung und angepasste Nachweise auslösen – früh mit Planung und Behörde klären.",
      },
      {
        question: "Wo finde ich die zulässigen Flächen?",
        answer:
          "Im vereinfachten Verfahren vor allem in Tabelle 2 der IndBauR in Abhängigkeit von Kategorie, Feuerwiderstand und Geschossen. Im Rechenverfahren über Brandbekämpfungsabschnitte und äquivalente Branddauer.",
      },
      {
        question: "Gilt die IndBauR für jedes Lager?",
        answer:
          "Nur im Anwendungsbereich der Richtlinie (Industriebauten nach deren Definition und Grenzen). Zuerst Einschlägigkeit prüfen, dann Kategorie und Tabellen.",
      },
    ],
  },

  {
    slug: "schiebleiter-zweiter-rettungsweg-bestand-nrw",
    title: "Zweiter Rettungsweg über Schiebleitern im Bestand NRW: wann noch zulässig?",
    excerpt:
      "Alte Mehrfamilienhäuser wurden oft mit Schiebleiter-Rettung genehmigt. Was die BauO NRW heute verlangt, wann Runderlasse Bestand schützen und warum die Feuerwehr im Einzelfall zustimmen muss.",
    metaTitle: "Schiebleiter 2. Rettungsweg Bestand NRW | H&S+",
    metaDescription:
      "Schiebleiter als zweiter Rettungsweg im Bestand NRW: vor 1985, bis 5 Geschosse, Feuerwehrbestätigung, Brüstung 8 m. Praxis für Sanierung und Genehmigung.",
    keywords: [
      "Schiebleiter zweiter Rettungsweg Bestand NRW",
      "Anleiterbarkeit Schiebleiter Feuerwehr NRW",
      "zweiter Rettungsweg Altbau NRW",
      "Rettungsweg tragbare Leitern BauO",
      "Hubrettungsfahrzeug Brüstung 8 m",
      "Bestandsschutz Rettungsweg NRW",
    ],
    publishedAt: "2026-11-11",
    sections: [
      {
        id: "problem",
        title: "Warum Schiebleitern im Altbau immer wieder streitig werden",
        paragraphs: [
          "Viele Bestandsgebäude vor der Bauordnung Nordrhein-Westfalen 1984 (BauO NW 1984, ab 1. Januar 1985) wurden mit dem zweiten Rettungsweg über tragbare Leitern der Feuerwehr geplant – Steckleitern und dreiteilige Schiebleitern. Heute fragt die Sanierung: Darf das so bleiben, wenn Dach, Fassade oder Nutzung geändert werden?",
          "Für Neubauten gilt: Liegt die Brüstung zum Anleitern mehr als 8 Meter über Gelände, setzt der Rettungsweg über die Feuerwehr Hubrettungsfahrzeuge und Aufstellflächen voraus (§ 33 Abs. 5, § 5 BauO NRW). Die reine Schiebleiter-Logik reicht dann nicht mehr. Für alten Bestand greifen Runderlasse und Einzelfallbestätigungen der Feuerwehr – nicht das Wunschdenken „früher war es so genehmigt, also immer“.",
          "Dieser Ratgeber ordnet Bestand vor 1985, heutiges Recht und typische Sanierungsfälle. Ergänzend: [zweiter Rettungsweg Wohnungsbestand](/ratgeber/zweiter-rettungsweg-wohnungsbestand-bauo-nrw) und [§ 33 ab 2026](/ratgeber/zweiter-rettungsweg-paragraph-33-bauo-nrw-2026).",
        ],
      },
      {
        id: "rechtslage",
        title: "Was § 33 BauO NRW heute sagt",
        paragraphs: [
          "Der zweite Rettungsweg kann über Rettungsgeräte der Feuerwehr führen, wenn die Personenrettung damit gewährleistet ist. „Rettungsgeräte“ sind nicht nur Hubrettungsfahrzeuge, sondern auch tragbare Leitern – sofern die Rettung damit tatsächlich möglich ist.",
          "Ab einer Brüstungshöhe von mehr als 8 Metern über Gelände dürfen Gebäude, deren zweiter Rettungsweg über die Feuerwehr führt, nur errichtet werden, wenn die Feuerwehr über Hubrettungsfahrzeuge verfügt und die erforderlichen Flächen nach § 5 vorhanden sind. Das ist die Neubau- und Änderungsschwelle, an der viele Altbau-Hoffnungen scheitern.",
        ],
      },
      {
        id: "erlasse",
        title: "Was die Runderlasse für den Bestand regeln",
        paragraphs: [
          "Der Runderlass vom 29. August 2000 sichert für Bestandsbauten vor der BauO NW 1984 mit bis zu fünf Vollgeschossen ab: Der zweite Rettungsweg gilt als gesichert, wenn die Feuerwehr mit tragbaren Leitern (Steck- und Schiebleitern) retten kann. Die dreiteilige Schiebleiter gilt dabei typischerweise bis etwa 12,5 Meter Rettungshöhe als ausreichendes Gerät – im Rahmen dieses Bestandsschutzes.",
          "Spätere Erlasse verschärfen die Verfahrensseite: Bei Bestandsbauten ist der zweite Rettungsweg über Schiebleitern nur zulässig, wenn die Feuerwehr im Genehmigungsverfahren ausdrücklich bestätigt, dass sie im konkreten Fall mit diesen Geräten retten wird. Fehlen die erforderlichen Aufstellflächen für Feuerwehrfahrzeuge, gibt es keine Zustimmung mehr zur dreiteiligen Schiebleiter bei Rettungshöhen über 8 Meter.",
        ],
        table: {
          caption: "Orientierung Bestand Schiebleiter vs. heutige Regel",
          headers: ["Konstellation", "Typische Anforderung", "Worauf achten"],
          rows: [
            ["Bestand vor 1.1.1985, ≤ 5 Vollgeschosse", "Steck-/Schiebleiter möglich (Rd.Erl. 2000)", "Feuerwehr bestätigt den konkreten Fall"],
            ["Neubau / wesentliche Änderung, Brüstung > 8 m", "Hubrettung + Aufstellflächen", "§ 33 Abs. 5, § 5"],
            ["Bestand, Feuerwehr lehnt Schiebleiter ab", "bauliche Alternative nötig", "Stellungnahme / Konzept"],
            ["Aufstellflächen fehlen, Höhe > 8 m", "keine Schiebleiter-Zustimmung", "Flächen oder anderer Rettungsweg"],
          ],
        },
      },
      {
        id: "feuerwehr",
        title: "Feuerwehrbestätigung und Vertrauensschutz",
        paragraphs: [
          "Die Feuerwehr kann eine historische Zusage im konkreten Bestandsfall verweigern, wenn sie die Rettung technisch nicht mehr durchführen kann – etwa wegen Bebauung, Fahrzeugen, Bäumen oder geänderter Aufstellsituation. Umgekehrt genießt eine rechtmäßig genehmigte Schiebleiter-Lösung Vertrauensschutz; pauschales „alles Hubrettung“ ohne Einzelfallprüfung ist nicht die Lesart der Erlasse.",
          "Grenzfall ja: Altbau vor 1985, fünf Geschosse, Anleiterstelle frei, Feuerwehr bestätigt Schiebleiter schriftlich vor dem Bauamt. Grenzfall nein: Dachgeschossausbau mit Brüstung weit über 8 Meter, Hoffläche zugeparkt, keine Bestätigung – und trotzdem „Bestandsschutz Schiebleiter“ behaupten.",
          "Ablauf der Abstimmung: [Feuerwehr-Abstimmung vor dem Bauamt](/ratgeber/feuerwehr-abstimmung-vor-bauamt-bauo-nrw). Flächen: [Feuerwehrzufahrt NRW](/ratgeber/feuerwehrzufahrten-bewegungsflaechen-bauo-sbauvo-nrw).",
        ],
      },
      {
        id: "sanierung",
        title: "Was bei Sanierung und Nutzungsänderung zu tun ist",
        paragraphs: [
          "Prüfen Sie Genehmigungsstand: Wurde der zweite Rettungsweg ausdrücklich über tragbare Leitern genehmigt? Messen Sie Brüstungshöhe und dokumentieren Sie Anleiterstelle und Aufstellflächen. Holen Sie bei Änderungen früh die Feuerwehrstellungnahme ein – bevor die Bauaufsicht entscheidet.",
          "In der brandschutztechnischen Stellungnahme trennen Sie: Bestandsschutz der genehmigten Lösung, heutige Anforderungen bei wesentlicher Änderung, und ob Hubrettung, baulicher zweiter Weg oder Innenhof-Lösung realistisch ist. [Bestandsschutz](/ratgeber/bestandsschutz-technische-sanierung-bauo-nrw) und [Abweichungen § 69](/ratgeber/abweichungen-paragraph-69-erlass-bauo-nrw) nur, wenn die Systematik passt – nicht als Ersatz für fehlende Anleiterbarkeit.",
        ],
        list: [
          "Genehmigung und Bestandspläne: Rettungsweg über Leitern?",
          "Brüstungshöhe und freie Anleiterstelle",
          "Aufstell- und Bewegungsflächen nach § 5",
          "Schriftliche Feuerwehrstellungnahme zum konkreten Objekt",
          "Bei Ablehnung: bauliche Alternative oder Hubrettungskonzept",
        ],
      },
      {
        id: "hinweis",
        title: "Grenzen dieses Ratgebers",
        paragraphs: [
          "Dieser Text fasst BauO NRW und die einschlägigen Runderlasse zur Schiebleiter-Rettung im Bestand für die Praxis zusammen. Maßgeblich bleiben Genehmigung, Feuerwehr und Bauaufsicht im Einzelfall. Er ersetzt keine Ortsbegehung und kein Gutachten. Unterstützung: [Brandschutzberatung](/brandschutzberatung-koeln).",
        ],
      },
    ],
    relatedLinks: [
      { href: "/ratgeber/zweiter-rettungsweg-wohnungsbestand-bauo-nrw", label: "2. Rettungsweg Wohnungsbestand" },
      { href: "/ratgeber/zweiter-rettungsweg-paragraph-33-bauo-nrw-2026", label: "§ 33 BauO 2026" },
      { href: "/ratgeber/feuerwehr-abstimmung-vor-bauamt-bauo-nrw", label: "Feuerwehr-Abstimmung" },
      { href: "/ratgeber/feuerwehrzufahrten-bewegungsflaechen-bauo-sbauvo-nrw", label: "Feuerwehrzufahrt § 5" },
      { href: "/ratgeber/bestandsschutz-technische-sanierung-bauo-nrw", label: "Bestandsschutz" },
      { href: "/brandschutzberatung-koeln", label: "Brandschutzberatung Köln" },
    ],
    faq: [
      {
        question: "Darf ich bei einem Neubau den zweiten Rettungsweg über Schiebleitern planen?",
        answer:
          "Bei Brüstung über 8 m über Gelände praktisch nein: Dann sind Hubrettungsfahrzeuge und Aufstellflächen erforderlich. Tragbare Leitern sind gesetzlich nicht ausgeschlossen, aber die 8-m-Schwelle steuert den Regelfall.",
      },
      {
        question: "Gilt der Runderlass 2000 automatisch für jedes Altbau-Mehrfamilienhaus?",
        answer:
          "Er betrifft Bestandsbauten vor der BauO NW 1984 mit bis zu fünf Vollgeschossen und setzt voraus, dass die Feuerwehr mit tragbaren Leitern retten kann. Spätere Erlasse verlangen eine ausdrückliche Bestätigung im Verfahren.",
      },
      {
        question: "Kann die Feuerwehr eine alte Zusage widerrufen?",
        answer:
          "Im konkreten Bestandsfall kann sie die Rettung mit Schiebleitern ablehnen, wenn sie technisch nicht mehr möglich ist. Genehmigter Bestandsschutz und heutige Durchführbarkeit müssen getrennt geprüft werden.",
      },
      {
        question: "Reicht ein Foto der alten Leiter im Keller?",
        answer:
          "Nein. Es kommt auf Genehmigungslage, heutige Anleiterstelle, Aufstellflächen und die schriftliche Feuerwehrstellungnahme an – nicht auf historische Ausrüstung im Gebäude.",
      },
      {
        question: "Was ist die Alternative, wenn Schiebleiter ausscheidet?",
        answer:
          "Baulicher zweiter Rettungsweg, Lösung über Hubrettung mit Flächen nach § 5, Innenhof/ Freifläche oder – im Rahmen der Gesetze – Sicherheitstreppenraum als Ersatz des vertikalen zweiten Weges. Immer objektbezogen.",
      },
      {
        question: "Brauche ich ein Brandschutzkonzept oder eine Stellungnahme?",
        answer:
          "Bei Wohnungsbestand und klarer Einzelfrage oft eine Stellungnahme mit Feuerwehrbezug. Bei Sonderbau, komplexer Änderung oder Abweichungen eher Konzept. Die Bauaufsicht entscheidet über die Form im Verfahren.",
      },
    ],
  },

  {
    slug: "raumgruppe-wohn-pflege-bereich-pfleber-nrw",
    title: "Raumgruppe oder Wohn-Pflege-Bereich? Entscheidung nach PfleBeR NRW",
    excerpt:
      "Zwei Modelle, zwei Risikoprofile: Mit Flur oder um die Gemeinschaftszone. Was die PfleBeR unterscheidet, welche Tür- und Größenregeln greifen und wie Sie die Wahl im Brandschutzkonzept begründen.",
    metaTitle: "Raumgruppe vs Wohn-Pflege-Bereich PfleBeR | H&S+",
    metaDescription:
      "Raumgruppe oder Wohn-Pflege-Bereich nach PfleBeR NRW: Flure, Türen Nr. 5.4.4, 500 m² oder 10 Personen. Entscheidungshilfe für Planung und Konzept.",
    keywords: [
      "Raumgruppe Pflege Brandschutz NRW",
      "Wohn-Pflege-Bereich PfleBeR",
      "Raumgruppe vs Wohn-Pflege",
      "PfleBeR Raumgruppe Größe",
      "Privaträume Feststellanlage Pflege",
      "Brandschutzkonzept Pflegeeinrichtung",
    ],
    publishedAt: "2026-11-18",
    sections: [
      {
        id: "zwei-modelle",
        title: "Zwei Modelle – und warum die Wahl teuer werden kann",
        paragraphs: [
          "Die Pflege- und Betreuungsbaurichtlinie (PfleBeR) kennt zwei bauliche Grundformen: den Wohn-Pflege-Bereich und die Raumgruppe. Der Unterschied klingt nach Grundrissästhetik – steuert aber Türen, Trennwände, Brandabschnitte und Technik.",
          "Wohn-Pflege-Bereiche sind baulich abgeschlossen und führen Rettungswege grundsätzlich über notwendige Flure zu Treppenräumen oder Ausgängen. Raumgruppen sind baulich abgeschlossen, müssen aber keine notwendigen Flure haben: Privaträume liegen um gemeinschaftliche Zonen für Kochen, Essen und Aufenthalt. Innerhalb der Raumgruppe dürfen Teilbereiche mit notwendigem Flur liegen.",
          "Weil in Raumgruppen Flure fehlen oder nur teilweise vorhanden sind, ist das Risikopotenzial höher. Deshalb stellt die Richtlinie an Türen innerhalb von Raumgruppen besondere Anforderungen (Nr. 5.4.4). Wer „wohnlich ohne Flur“ plant, muss diese Tür- und Feststellanlagenlogik mitdenken – oder die Löschanlagen- bzw. Kleingruppen-Variante nutzen.",
        ],
      },
      {
        id: "vergleich",
        title: "Vergleich auf einen Blick",
        paragraphs: [
          "Die Tabelle hilft in der Vorplanung. Details zur Technik und zur Löschanlagen-Variante stehen in den Geschwisterartikeln dieser Serie.",
        ],
        table: {
          caption: "Wohn-Pflege-Bereich vs. Raumgruppe (PfleBeR)",
          headers: ["Merkmal", "Wohn-Pflege-Bereich", "Raumgruppe"],
          rows: [
            ["Rettungswege", "über notwendige Flure", "keine oder nur teilweise notwendige Flure"],
            ["Gemeinschaft", "klassische Flurstruktur", "Privaträume um Gemeinschaftszone"],
            ["Größe", "Brandabschnitte ab > 500 m² NRF relevant", "≤ 500 m² NRF oder ≤ 10 Bewohner; eine Geschossebene"],
            ["Türen Privat", "Flurregeln Nr. 5.4.1", "Nr. 5.4.4: dichtschließend + selbstschließend mit Feststellanlage"],
            ["Wände innen", "nach BauO/Flurlogik", "mind. feuerhemmend (Nr. 4.4), außer Sanitärzellen Privaträume"],
          ],
        },
      },
      {
        id: "groesse",
        title: "Wie groß darf eine Raumgruppe sein?",
        paragraphs: [
          "Nr. 6.1: Entweder höchstens 500 Quadratmeter Netto-Raumfläche oder höchstens zehn Bewohnerinnen und Bewohner – und nur eine Geschossebene. Die 500-Quadratmeter-Variante ermöglicht Regelgrundrisse für etwa elf Personen bei mindestens 45 Quadratmetern je Person (Orientierung Wohn- und Teilhabe-Durchführungsverordnung). Die Zehn-Personen-Variante erlaubt mehr Fläche je Person – typisch Hospiz oder Demenz-Wohngruppen mit höherer Flächenförderung.",
          "Kleine Raumgruppen bis 250 Quadratmeter NRF können unter Voraussetzungen Erleichterungen nutzen (Nr. 6.2): Höhe im Mittel höchstens 7 Meter, höchstens acht Raumgruppen mit gemeinsamen Rettungswegen, Brandfrüherkennung mit Personalalarm. Nr. 5.4.4 entfällt zusätzlich bei höchstens sechs Personen ohne Intensivpflege.",
        ],
      },
      {
        id: "tueren",
        title: "Das Türkonzept in der Raumgruppe",
        paragraphs: [
          "Türen innerhalb der Raumgruppe müssen dichtschließend sein (außer Sanitärzellen). Türen zu Privaträumen müssen selbstschließend sein und Feststellanlagen mit elektrisch betriebenen Freilauftürschließern haben. Alternative im Einzelfall: Freilauftürschließer, die die Brandmeldeanlage selektiv ansteuert – Grundzüge im Brandschutzkonzept, Handauslöser in der Nähe, keine flächige Zwangsschließung aller Zimmer ohne Fremdrettungskonzept.",
          "Ausnahme: Liegen Privaträume an einem notwendigen Flur und ist dieser Flur mit rauchdichter, selbstschließender Tür und Feststellanlage von der Gemeinschaftszone getrennt, entfallen die besonderen Anforderungen an die Privattüren nach Satz 3.",
          "Grenzfall ja: Raumgruppe mit Feststellanlagen, Konzept beschreibt Verbleib und Personal. Grenzfall nein: offene Zimmertüren „für Wohnlichkeit“, ohne Feststellanlage, ohne Nr. 6.2 und ohne Löschanlage nach Nr. 7.8.",
        ],
      },
      {
        id: "entscheidung",
        title: "Entscheidungshilfe für Planung und Angebot",
        paragraphs: [
          "Wählen Sie Wohn-Pflege, wenn Flure ohnehin nötig sind, Bettenrettung geplant ist oder große Geschosse mit Brandabschnitten über 500 Quadratmetern entstehen. Wählen Sie Raumgruppe, wenn das Betriebskonzept auf Gemeinschaftszone und häuslichen Alltag setzt – und Budget für Türen, Feststellanlagen oder eine Kompensationsvariante vorhanden ist.",
          "Im Konzept begründen Sie die Wahl mit Nutzungskonzept, Personalschlüssel und Rettungslogik (sicherer Verbleib). Verlinken Sie die Gesamtlogik der Richtlinie: [PfleBeR 2026 Änderungen](/ratgeber/pfleber-nrw-2026-aenderungen-pflege-betreuungsrichtlinie). Grundlagen Sonderbau: [Pflegeeinrichtung Sonderbau](/ratgeber/pflegeeinrichtung-sonderbau-nrw).",
        ],
        list: [
          "Betriebskonzept: Flurstation oder Wohngruppe mit Mitte?",
          "Personenzahl und NRF je Gruppe",
          "Bettenrettung ja/nein → Flurbreiten 1,50 / 2,25 m",
          "Türtechnik Nr. 5.4.4 oder Ausnahme/Variante",
          "Nr. 9: Verbleib und Personalzahlen",
        ],
      },
      {
        id: "hinweis",
        title: "Grenzen dieses Ratgebers",
        paragraphs: [
          "Dieser Text erläutert die Abgrenzung nach PfleBeR 2026. Maßgeblich bleiben Richtlinie, Erläuterungen und Bauaufsicht. Er ersetzt kein Brandschutzkonzept. Hilfe: [Brandschutzkonzept Köln](/brandschutzkonzept-koeln), [Brandschutzberatung](/brandschutzberatung-koeln).",
        ],
      },
    ],
    relatedLinks: [
      { href: "/ratgeber/pfleber-nrw-2026-aenderungen-pflege-betreuungsrichtlinie", label: "PfleBeR 2026 Delta" },
      { href: "/ratgeber/pflegeeinrichtung-sonderbau-nrw", label: "Pflegeeinrichtung Grundlagen" },
      { href: "/ratgeber/feststellanlagen-offenhalten-brandschutz-nrw", label: "Feststellanlagen" },
      { href: "/ratgeber/brandschutzkonzept-wann-noetig", label: "Brandschutzkonzept" },
      { href: "/brandschutzkonzept-koeln", label: "Brandschutzkonzept Köln" },
      { href: "/brandschutzberatung-koeln", label: "Brandschutzberatung Köln" },
    ],
    faq: [
      {
        question: "Was ist der zentrale Unterschied zwischen Raumgruppe und Wohn-Pflege-Bereich?",
        answer:
          "Wohn-Pflege führt Rettungswege über notwendige Flure. Raumgruppen müssen keine notwendigen Flure haben; Privaträume liegen um eine Gemeinschaftszone – deshalb schärfere Türregeln.",
      },
      {
        question: "Darf eine Raumgruppe zwei Geschosse umfassen?",
        answer:
          "Nein. Nach Nr. 6.1 darf sich jede Raumgruppe nur über eine Geschossebene erstrecken.",
      },
      {
        question: "Reicht Freilauftürschließer ohne Feststellanlage?",
        answer:
          "Nein als Regellösung. Die Erläuterungen stellen klar: Ohne Brandmelder und Auslösung der Feststellanlage fehlen sicheres und unverzügliches Schließen.",
      },
      {
        question: "Wann entfällt Nr. 5.4.4?",
        answer:
          "Unter anderem bei kleiner Raumgruppe ≤ 250 m² mit höchstens sechs Personen ohne Intensivpflege (Nr. 6.2), bei der Flur-Ausnahme innerhalb der Raumgruppe, oder im geschützten Bereich mit selbsttätiger Feuerlöschanlage (Nr. 7.8.1 e).",
      },
      {
        question: "Zählt die Umwandlung Wohn-Pflege → Raumgruppe als Nutzungsänderung?",
        answer:
          "Ja, nach den Erläuterungen typischerweise genehmigungspflichtig, weil andere und ggf. weitergehende Anforderungen gelten (OVG NRW 11 A 850/92).",
      },
      {
        question: "Was ist ein Privatraum?",
        answer:
          "Wohn- und Schlafräume der Bewohnerinnen und Bewohner in Raumgruppen und in Wohn-Pflege-Bereichen (Nr. 3.4).",
      },
    ],
  },

  {
    slug: "feuerloeschanlage-pflegeeinrichtung-pfleber-7-8-nrw",
    title: "Selbsttätige Feuerlöschanlage in Pflegeeinrichtungen: Erleichterungen nach PfleBeR Nr. 7.8",
    excerpt:
      "Löschanlage statt mancher baulicher Schärfen: Welche Erleichterungen Nr. 7.8 erlaubt, warum Brandfrüherkennung trotzdem bleibt und wie Sie die Variante gegenüber Voll-Brandmeldeanlage abwägen.",
    metaTitle: "Feuerlöschanlage Pflegeeinrichtung PfleBeR 7.8 | H&S+",
    metaDescription:
      "PfleBeR Nr. 7.8: selbsttätige Feuerlöschanlage in Pflegeeinrichtungen. Erleichterungen, Früherkennung, Leitstelle. Abwägung gegen Voll-BMA in NRW.",
    keywords: [
      "Feuerlöschanlage Pflegeeinrichtung NRW",
      "PfleBeR 7.8",
      "selbsttätige Löschanlage Pflegeheim",
      "Feinsprühlöschanlage Pflege Brandschutz",
      "Brandfrüherkennung statt BMA Pflege",
      "Erleichterungen Feuerlöschanlage PfleBeR",
    ],
    publishedAt: "2026-11-25",
    sections: [
      {
        id: "idee",
        title: "Warum die Richtlinie eine Löschanlagen-Variante anbietet",
        paragraphs: [
          "Die Pflege- und Betreuungsbaurichtlinie (PfleBeR) schlägt ausdrücklich Varianten vor. Eine davon: Einrichtungen mit selbsttätigen Feuerlöschanlagen – zum Beispiel selbsttätige Löschhilfeanlagen oder Feinsprühlöschanlagen (Nr. 7.8.1). Frühzeitige Brandbekämpfung soll größere Ausbreitung verzögern; dafür entfallen im geschützten Bereich mehrere über die Bauordnung hinausgehende Sonderanforderungen.",
          "Das ist keine Freikarte. Planung nach allgemein anerkannten Regeln der Technik oder Wirksamkeitsnachweis bzw. Anerkennung einer Prüf- oder Zertifizierungsstelle ist Pflicht. Und: Brandfrüherkennung und Personalalarm bleiben – weil der Auslösezeitpunkt der Löschung allein keine rechtzeitige Alarmierung des Aufsichtspersonals sichert (Erläuterungen zu Nr. 7.8.2).",
        ],
      },
      {
        id: "erleichterungen",
        title: "Welche Anforderungen entfallen dürfen",
        paragraphs: [
          "Im mit der Anlage geschützten Bereich kann auf folgende Anforderungen der Richtlinie verzichtet werden:",
        ],
        table: {
          caption: "Erleichterungen nach PfleBeR Nr. 7.8.1",
          headers: ["Entfällt / erleichtert", "Bezug"],
          rows: [
            ["feuerhemmende Wände innerhalb von Raumgruppen", "Nr. 4.4 → 7.8.1 a"],
            ["über die BauO hinausgehende Anforderungen an tragende/raumabschließende Bauteile", "7.8.1 b"],
            ["feuerwiderstandsfähige Verglasungen in Flurwänden nach Nr. 5.3.2", "7.8.1 c"],
            ["bauliche Trennung nicht geringer Brandlasten nach Nr. 5.3.4", "7.8.1 d"],
            ["selbstschließende Privattüren nach Nr. 5.4.4 in Raumgruppen", "7.8.1 e"],
          ],
        },
      },
      {
        id: "frueherkennung",
        title: "Früherkennung statt Voll-Brandmeldeanlage – aber nicht ohne Alarm",
        paragraphs: [
          "Anstelle der flächendeckenden Brandmeldeanlage nach Nr. 7.5 genügt Brandfrüherkennung durch Rauch in Gemeinschaftszonen und Privaträumen von Raumgruppen sowie in Privaträumen von Wohn-Pflege-Bereichen – mit Alarmierung des Personals (Nr. 7.8.2). Die Auslösung der Löschanlage muss selbsttätig zur einheitlichen Leitstelle übertragen werden (Nr. 7.8.4).",
          "Optionen laut Erläuterungen: Rauchwarnmelder nach DIN EN 14604 mit Netzversorgung (lokaler Alarm; Personal über Rufanlage/Brandschutzordnung erreichen) oder eine Brandmeldeanlage nach den einschlägigen Normen, wenn lauter Alarm unerwünscht ist. Rauchwarnmelder nach DIN EN 14604 sind keine Brandmeldeanlage im Sinne der PrüfVO.",
          "Grenzfall ja: Feinsprüh- oder Löschhilfeanlage flächendeckend im Schutzbereich, Rauchfrüherkennung in Gemeinschaft und Privat, Leitstellenaufschaltung der Löschung, Brandschutzordnung regelt Personalalarm. Grenzfall nein: Sprinkler skizziert, aber weder Früherkennung noch Leitstellenübertragung der Auslösung.",
        ],
      },
      {
        id: "flaechen",
        title: "Größere Brandabschnitte und kleine Raumgruppen",
        paragraphs: [
          "Nr. 7.8.3 erlaubt größere Brandabschnitte als nach Nr. 4.5. Die Erläuterungen nennen als Orientierung etwa das Zwei- bis Dreifache von 2.000 Quadratmetern – Entscheidung mit der Brandschutzdienststelle. Die Begrenzung der Raumgruppen auf 500 Quadratmeter bzw. zehn Personen und die Trennwände zwischen Raumgruppen nach Nr. 4.3 bleiben unberührt.",
          "Für Raumgruppen mit höchstens 250 Quadratmetern NRF entfallen mit selbsttätiger Feuerlöschanlage die Einschränkungen von Nr. 6.2 Satz 1 Buchstaben a und b (Höhe und Anzahl gemeinsamer Rettungswege).",
        ],
      },
      {
        id: "abwaegung",
        title: "Abwägung: Voll-Brandmeldeanlage vs. Löschvariante",
        paragraphs: [
          "Voll-Brandmeldeanlage mit stillem Alarm ist der Regelfall der Richtlinie und oft betriebssicher planbar. Die Löschvariante kann Investition in Bauteile und Türen sparen, verlangt aber belastbare Löschtechnik, Wartung, Prüfungen und ein klares Früherkennungskonzept.",
          "Im Angebot und im Konzept sollten Sie Kosten, Erleichterungen, Prüfpflichten und das Betriebskonzept (Personal, stiller Alarm bzw. Rufanlage) gegenüberstellen. Früh mit Bauherrschaft und Brandschutzdienststelle sprechen – bevor der Rohbau die Variante verbaut.",
          "Gesamtdelta der Richtlinie: [PfleBeR 2026](/ratgeber/pfleber-nrw-2026-aenderungen-pflege-betreuungsrichtlinie). Raumgruppenwahl: [Raumgruppe vs. Wohn-Pflege](/ratgeber/raumgruppe-wohn-pflege-bereich-pfleber-nrw).",
        ],
        list: [
          "Schutzbereich der Löschanlage deckungsgleich mit den beanspruchten Erleichterungen?",
          "Früherkennung Rauch + Personalalarm geregelt?",
          "Auslösung → Leitstelle nachgewiesen?",
          "Raumgruppengrößen und Trennwände Nr. 4.3 weiter beachtet?",
          "Nr. 9 Verbleib/Personal unabhängig von der Variante geführt?",
        ],
      },
      {
        id: "hinweis",
        title: "Grenzen dieses Ratgebers",
        paragraphs: [
          "Dieser Text erläutert Nr. 7.8 der PfleBeR 2026. Er ist keine Dimensionierung einer Löschanlage und kein Ersatz für Hersteller- und Prüfnachweise. Maßgeblich bleiben Richtlinie, Erläuterungen, allgemein anerkannte Regeln der Technik und die Bauaufsicht. Beratung: [Brandschutzkonzept](/brandschutzkonzept-koeln), [Brandschutzberatung](/brandschutzberatung-koeln).",
        ],
      },
    ],
    relatedLinks: [
      { href: "/ratgeber/pfleber-nrw-2026-aenderungen-pflege-betreuungsrichtlinie", label: "PfleBeR 2026 Delta" },
      { href: "/ratgeber/raumgruppe-wohn-pflege-bereich-pfleber-nrw", label: "Raumgruppe vs. Wohn-Pflege" },
      { href: "/ratgeber/brandmeldeanlage-wann-pflicht-sbauvo-nrw", label: "Brandmeldeanlage" },
      { href: "/ratgeber/pruefvo-nrw-wiederkehrende-pruefung-sonderbau", label: "PrüfVO Fristen" },
      { href: "/brandschutzkonzept-koeln", label: "Brandschutzkonzept Köln" },
      { href: "/brandschutzberatung-koeln", label: "Brandschutzberatung Köln" },
    ],
    faq: [
      {
        question: "Welche Löschanlagen meint Nr. 7.8?",
        answer:
          "Beispielhaft selbsttätige Löschhilfeanlagen und Feinsprühlöschanlagen. Entscheidend sind Selbsttätigkeit, Eignung für den Anwendungsfall und Planung nach anerkannten Regeln oder anerkanntem Wirksamkeitsnachweis.",
      },
      {
        question: "Entfällt die Brandmeldeanlage vollständig?",
        answer:
          "Die flächendeckende BMA nach Nr. 7.5 kann durch Brandfrüherkennung (Rauch) in den genannten Bereichen ersetzt werden. Personalalarm und Leitstellenmeldung der Löschauslösung bleiben erforderlich.",
      },
      {
        question: "Entfallen auch die Trennwände zwischen Raumgruppen?",
        answer:
          "Nein. Nr. 4.3 und die Größengrenze nach Nr. 6.1 bleiben auch bei größeren Brandabschnitten nach 7.8.3 unberührt.",
      },
      {
        question: "Sind Wandhydranten Typ F trotzdem nötig?",
        answer:
          "Nr. 7.7 regelt Feuerlöscheinrichtungen getrennt (Typ F, trockene Leitungen oder keine – mit Brandschutzdienststelle). Das ist nicht identisch mit der selbsttätigen Anlage nach 7.8. Im Regelfall reichen laut Erläuterungen trockene Leitungen.",
      },
      {
        question: "Lohnt sich die Variante wirtschaftlich?",
        answer:
          "Oft, wenn viele feuerhemmende Innenwände und Privattür-Feststellanlagen entfallen sollen. Gegenrechnen müssen Sie Löschtechnik, Wasser, Wartung und Prüfungen. Objektbezogen mit Bauherrschaft entscheiden.",
      },
      {
        question: "Brauche ich trotzdem Nr. 9 zum sicheren Verbleib?",
        answer:
          "Ja. Der Verbleibsnachweis und die Personalangaben sind unabhängig von der Löschvariante Teil des Brandschutzkonzepts.",
      },
    ],
  },
];

/**
 * Zum Einbinden nach Freigabe – in ratgeber-published-dates.ts z. B.:
 *
 * const OKT_NOV_2026_WOCHENPLAN: Record<string, string> = {
 *   "pfleber-nrw-2026-aenderungen-pflege-betreuungsrichtlinie": "2026-10-28",
 *   "sicherheitskategorien-indbaurl-nrw-k1-k4": "2026-11-04",
 *   "schiebleiter-zweiter-rettungsweg-bestand-nrw": "2026-11-11",
 *   "raumgruppe-wohn-pflege-bereich-pfleber-nrw": "2026-11-18",
 *   "feuerloeschanlage-pflegeeinrichtung-pfleber-7-8-nrw": "2026-11-25",
 * };
 */
