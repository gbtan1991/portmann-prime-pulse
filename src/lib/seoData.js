/**
 * Central SEO data store for all regions and services.
 * Used by RegionPage and ServicePage templates.
 */

export const ALL_REGIONS = [
  { name: "Aargau", path: "/immobilienmakler-aargau" },
  { name: "Freiamt", path: "/immobilienmakler-freiamt" },
  { name: "Oberwil-Lieli", path: "/immobilien-oberwil-lieli" },
  { name: "Muri", path: "/immobilienmakler-muri" },
  { name: "Bremgarten", path: "/immobilienmakler-bremgarten" },
  { name: "Wohlen", path: "/immobilienmakler-wohlen" },
  { name: "Lenzburg", path: "/immobilienmakler-lenzburg" },
  { name: "Aarau", path: "/immobilienmakler-aarau" },
  { name: "Baden", path: "/immobilienmakler-baden" },
  { name: "Zug", path: "/immobilienmakler-zug" },
];

export const ALL_SERVICES = [
  { name: "Haus verkaufen", path: "/haus-verkaufen", shortTitle: "Haus verkaufen" },
  { name: "Wohnung verkaufen", path: "/wohnung-verkaufen", shortTitle: "Wohnung verkaufen" },
  { name: "Immobilienbewertung", path: "/immobilienbewertung", shortTitle: "Bewertung" },
  { name: "Immobilienkauf", path: "/immobilienkauf", shortTitle: "Immobilienkauf" },
  { name: "Liegenschaftsverwaltung", path: "/liegenschaftsverwaltung", shortTitle: "Verwaltung" },
  { name: "Erbschaft & Immobilien", path: "/erbschaft-immobilien", shortTitle: "Erbschaft" },
];

// ─── REGIONS ──────────────────────────────────────────────────────────────────

export const REGION_AARGAU = {
  name: "Aargau",
  canton: "Kanton Aargau",
  image: "https://media.base44.com/images/public/6a4220ce7f732d60757d01bc/f40a8fe1e_generated_image.png",
  intro: "Portmann Consulting ist Ihr erfahrener Immobilienmakler im Kanton Aargau. Mit fundierter Marktkenntnis, persönlichem Engagement und einem starken Netzwerk erzielen wir für Sie den bestmöglichen Verkaufspreis – diskret, fair und professionell.",
  benefits: [
    "Lokale Marktexpertise im gesamten Kanton Aargau",
    "Über 10 Jahre Erfahrung im Aargauer Immobilienmarkt",
    "Persönliche Betreuung von der Bewertung bis zur Schlüsselübergabe",
    "Starkes Käufernetzwerk in der Region",
    "5.0 Sterne auf Google – 17 Bewertungen",
    "Faire und transparente Maklergebühr",
  ],
  marketDesc: "Der Immobilienmarkt im Kanton Aargau zählt zu den attraktivsten der Schweiz. Dank guter Verkehrsanbindung, moderaten Wohnkosten im Vergleich zu Zürich und Zug sowie einer hohen Lebensqualität ist der Aargau sowohl für Familien als auch für Investoren beliebt. Besonders gefragt sind Einfamilienhäuser im Freiamt, Wohnungen in Badener Raum sowie Bauland in den wachsenden Gemeinden.",
  faqs: [
    { q: "Was kostet ein Immobilienmakler im Aargau?", a: "In der Schweiz liegt die übliche Maklerprovision zwischen 2% und 3% des Verkaufspreises. Bei Portmann Consulting profitieren Sie von einer fairen und transparenten Gebührenstruktur – wir besprechen alles offen im Erstgespräch." },
    { q: "Wie lange dauert ein Immobilienverkauf im Aargau?", a: "Im Durchschnitt dauert ein Verkauf 3–6 Monate, je nach Lage, Objektart und Preis. Mit unserem aktiven Käufernetzwerk können wir diese Zeit oft deutlich verkürzen." },
    { q: "Welche Regionen im Aargau betreuen Sie?", a: "Wir sind im gesamten Kanton Aargau tätig – mit Schwerpunkten in Freiamt (Muri, Bremgarten, Wohlen), Lenzburg, Aarau, Baden und Umgebung." },
    { q: "Kann ich meine Immobilie kostenlos bewerten lassen?", a: "Ja, wir bieten eine kostenlose und unverbindliche Immobilienbewertung an. Kontaktieren Sie uns oder nutzen Sie unser Online-Bewertungsformular." },
  ],
};

export const REGION_FREIAMT = {
  name: "Freiamt",
  canton: "Kanton Aargau – Freiamt",
  image: "https://media.base44.com/images/public/6a4220ce7f732d60757d01bc/91c54a997_generated_image.png",
  intro: "Das Freiamt im Kanton Aargau ist eine der schönsten Wohnregionen der Schweiz. Als Immobilienmakler mit Wurzeln im Freiamt kennen wir den lokalen Markt wie kein anderer und begleiten Sie beim Kauf oder Verkauf Ihrer Immobilie.",
  benefits: [
    "Tiefes lokales Markt-Know-how im Freiamt",
    "Ansässig in Oberwil-Lieli – direkt im Herzen des Freiamts",
    "Starkes regionales Netzwerk",
    "Diskrete und persönliche Betreuung",
    "Erfolgreiche Referenzen im Freiamt",
    "Kostenlose Erstbewertung",
  ],
  marketDesc: "Das Freiamt umfasst die Gemeinden rund um Muri, Bremgarten, Wohlen und Villmergen. Die Region punktet mit einer attraktiven Mischung aus ländlichem Charme und guter Infrastruktur. Durch die Nähe zu Zürich und Luzern ist das Freiamt als Wohnort sehr begehrt. Einfamilienhäuser und Bauland sind besonders gefragt.",
  faqs: [
    { q: "Welche Gemeinden gehören zum Freiamt?", a: "Zum Freiamt gehören u.a. Muri, Bremgarten, Wohlen, Villmergen, Boswil, Merenschwand, Aristau und viele weitere Gemeinden." },
    { q: "Wie ist die Preisentwicklung im Freiamt?", a: "Die Immobilienpreise im Freiamt sind in den letzten Jahren kontinuierlich gestiegen. Die Region profitiert von der Nähe zu Zürich bei gleichzeitig tieferen Preisen als in der Agglomeration." },
    { q: "Wie lange sind Sie im Freiamt tätig?", a: "Portmann Consulting ist seit über 10 Jahren im Freiamt tätig und kennt den lokalen Markt aus erster Hand." },
    { q: "Wie finde ich den richtigen Makler im Freiamt?", a: "Achten Sie auf lokale Erfahrung, persönliche Betreuung und nachgewiesene Referenzen. Portmann Consulting erfüllt alle diese Kriterien und steht Ihnen mit Rat und Tat zur Seite." },
  ],
};

export const REGION_OBERWIL = {
  name: "Oberwil-Lieli",
  canton: "Kanton Aargau",
  image: "https://media.base44.com/images/public/6a4220ce7f732d60757d01bc/93d69d4c4_generated_image.png",
  intro: "Portmann Consulting hat seinen Sitz in Oberwil-Lieli und ist Ihr lokaler Immobilienspezialist vor Ort. Wir kennen jedes Quartier, jeden Preis und jeden Markttrend in der Gemeinde.",
  benefits: [
    "Firmensitz direkt in Oberwil-Lieli",
    "Höchste lokale Marktkompetenz",
    "Persönliche Beziehungen in der Gemeinde",
    "Schnelle und diskrete Abwicklung",
    "Nachgewiesene Verkaufserfolge in Oberwil-Lieli",
    "Kostenlose Erstbewertung",
  ],
  marketDesc: "Oberwil-Lieli ist eine ruhige, familienfreundliche Gemeinde im Freiamt. Mit seinen gepflegten Einfamilienhäusern, dem ländlichen Charakter und der guten Verkehrsanbindung ist Oberwil-Lieli bei Familien sehr beliebt. Als lokaler Immobilienmakler kennen wir jedes Objekt und jeden Preistrend in der Gemeinde.",
  faqs: [
    { q: "Wie viel ist meine Immobilie in Oberwil-Lieli wert?", a: "Der Wert Ihrer Immobilie hängt von Lage, Zustand, Grösse und aktuellen Marktpreisen ab. Nutzen Sie unsere kostenlose Bewertung für eine professionelle Einschätzung." },
    { q: "Gibt es viele Käufer für Immobilien in Oberwil-Lieli?", a: "Ja, Oberwil-Lieli ist gefragt. Durch unsere aktive Kundendatenbank können wir Objekte oft schnell und diskret vermitteln." },
    { q: "Wie lange dauert der Verkauf in Oberwil-Lieli?", a: "Mit unserem lokalen Netzwerk dauert ein Verkauf durchschnittlich 2–4 Monate." },
    { q: "Bieten Sie auch diskrete Verkäufe an?", a: "Ja, auf Wunsch vermarkten wir Ihre Immobilie diskret ohne öffentliche Inserate." },
  ],
};

export const REGION_MURI = {
  name: "Muri",
  canton: "Bezirk Muri, Kanton Aargau",
  image: "https://media.base44.com/images/public/6a4220ce7f732d60757d01bc/91c54a997_generated_image.png",
  intro: "Als Immobilienmakler in Muri (Aargau) begleiten wir Eigentümer und Käufer professionell durch den Immobilienmarkt. Nutzen Sie unsere langjährige Erfahrung und unser starkes Netzwerk für einen erfolgreichen Verkauf.",
  benefits: [
    "Spezialist für den Immobilienmarkt Muri AG",
    "Aktives Käufernetzwerk in der Region",
    "Persönliche und diskrete Beratung",
    "Transparente Maklergebühren",
    "Erfahrung mit Einfamilienhäusern und Wohnungen",
    "Kostenlose Bewertung Ihrer Immobilie",
  ],
  marketDesc: "Muri ist das Zentrum des gleichnamigen Bezirks und punktet mit einem gut ausgebauten Ortszentrum, Schulen, Einkaufsmöglichkeiten und guter Anbindung ans öffentliche Verkehrsnetz. Der Immobilienmarkt in Muri ist stabil mit leicht steigender Tendenz bei Einfamilienhäusern.",
  faqs: [
    { q: "Was sind typische Immobilienpreise in Muri?", a: "Einfamilienhäuser in Muri liegen je nach Lage und Ausstattung zwischen CHF 800'000 und CHF 1'500'000. Eigentumswohnungen sind günstiger erhältlich." },
    { q: "Wie finde ich einen guten Makler in Muri?", a: "Portmann Consulting ist in Muri und Umgebung aktiv tätig. Wir bieten kostenlose Erstgespräche und Bewertungen an." },
    { q: "Kann ich mein Haus in Muri diskret verkaufen?", a: "Ja, wir bieten auf Wunsch einen diskreten Verkauf ohne öffentliche Inserate über unser Käufernetzwerk." },
    { q: "Wie lange dauert ein Hausverkauf in Muri?", a: "Durchschnittlich 3–5 Monate, abhängig von Objekt, Preis und Marktlage." },
  ],
};

export const REGION_BREMGARTEN = {
  name: "Bremgarten",
  canton: "Bezirk Bremgarten, Kanton Aargau",
  image: "https://cdn.pixabay.com/photo/2017/05/14/11/04/bremgarten-2311807_1280.jpg",
  intro: "Bremgarten, die historische Kleinstadt an der Reuss, ist ein gefragter Wohnort im Kanton Aargau. Als Immobilienmakler in Bremgarten bieten wir Ihnen professionelle Beratung und aktive Vermarktung für einen erfolgreichen Immobilienverkauf.",
  benefits: [
    "Langjährige Erfahrung im Bremgarter Immobilienmarkt",
    "Starkes lokales Netzwerk",
    "Professionelle Vermarktung auf allen Kanälen",
    "Persönliche Betreuung durch erfahrene Makler",
    "Kostenlose Marktpreiseinschätzung",
    "Faire und transparente Konditionen",
  ],
  marketDesc: "Bremgarten liegt malerisch an der Reuss und besticht durch sein historisches Stadtbild, eine gute Infrastruktur und die Nähe zu Zürich. Der Immobilienmarkt in Bremgarten ist stabil und verzeichnet eine konstante Nachfrage – besonders nach Einfamilienhäusern und Wohnungen im mittleren Preissegment.",
  faqs: [
    { q: "Welche Immobilien werden in Bremgarten am häufigsten gesucht?", a: "Besonders gefragt sind Einfamilienhäuser, Reihenhäuser und Eigentumswohnungen mit 3–5 Zimmern." },
    { q: "Wie ist die Verkehrsanbindung in Bremgarten?", a: "Bremgarten verfügt über eigene Bahnverbindungen und ist per Auto gut an Zürich und Luzern angebunden." },
    { q: "Wie schnell kann ich in Bremgarten verkaufen?", a: "Mit unserem aktiven Netzwerk können Immobilien in Bremgarten oft innerhalb von 2–4 Monaten erfolgreich verkauft werden." },
    { q: "Was kostet eine Immobilienbewertung in Bremgarten?", a: "Unsere Erstbewertung ist vollständig kostenlos und unverbindlich." },
  ],
};

export const REGION_WOHLEN = {
  name: "Wohlen",
  canton: "Bezirk Bremgarten, Kanton Aargau",
  image: "https://media.base44.com/images/public/6a4220ce7f732d60757d01bc/b81fd28ee_generated_image.png",
  intro: "Wohlen ist eine der grössten Gemeinden im Freiamt und bietet als Wohnort ein ausgezeichnetes Preis-Leistungs-Verhältnis. Portmann Consulting ist Ihr kompetenter Immobilienmakler in Wohlen – von der Bewertung bis zum Verkauf.",
  benefits: [
    "Expertise im Wohler Immobilienmarkt",
    "Kenntnis aller Quartiere und Lagen in Wohlen",
    "Aktive Käuferdatenbank für schnelle Vermittlung",
    "Professionelle Fotografie und 3D-Rundgang",
    "Transparente Abrechnung ohne Überraschungen",
    "Kostenlose Erstbewertung",
  ],
  marketDesc: "Wohlen ist das wirtschaftliche Zentrum des Freiamts und bietet eine gute Infrastruktur mit Schulen, Einkauf, Sport und einer aktiven Vereinslandschaft. Durch günstigere Bodenpreise als in der Agglomeration Zürich ist Wohlen besonders für Familien attraktiv.",
  faqs: [
    { q: "Was sind typische Immobilienpreise in Wohlen?", a: "Einfamilienhäuser in Wohlen kosten je nach Lage CHF 700'000 bis CHF 1'300'000. Wohnungen beginnen ab ca. CHF 400'000." },
    { q: "Lohnt es sich, in Wohlen zu investieren?", a: "Wohlen hat eine stabile Preisentwicklung und bietet gutes Potenzial – besonders als Alternative zur teureren Agglomeration Zürich." },
    { q: "Wie vermarkten Sie meine Immobilie in Wohlen?", a: "Wir nutzen alle grossen Immobilienportale, unser Käufernetzwerk, Social Media und professionelle Fotografie für maximale Sichtbarkeit." },
    { q: "Bieten Sie Suchaufträge für Käufer in Wohlen an?", a: "Ja, wir nehmen gerne Suchaufträge für Käufer entgegen und informieren Sie aktiv, wenn passende Objekte auf den Markt kommen." },
  ],
};

export const REGION_LENZBURG = {
  name: "Lenzburg",
  canton: "Bezirk Lenzburg, Kanton Aargau",
  image: "https://media.base44.com/images/public/6a4220ce7f732d60757d01bc/bc6c7e058_generated_image.png",
  intro: "Lenzburg verbindet historischen Charme mit moderner Infrastruktur und ist ein gefragter Wohnort im Kanton Aargau. Als Immobilienmakler in Lenzburg begleiten wir Sie beim Kauf oder Verkauf Ihrer Immobilie – kompetent und persönlich.",
  benefits: [
    "Spezialist für den Lenzburger Immobilienmarkt",
    "Breites Netzwerk von Käufern und Verkäufern",
    "Professionelle Vermarktung auf allen Plattformen",
    "Persönliche und diskrete Begleitung",
    "Kostenlose und unverbindliche Erstbewertung",
    "Faire Maklerkonditionen",
  ],
  marketDesc: "Lenzburg mit seinem historischen Schloss und der gut ausgebauten Infrastruktur ist ein begehrter Wohnort im mittleren Aargau. Die Stadt ist gut an Zürich angebunden und bietet attraktive Immobilienpreise im Vergleich zur Agglomeration.",
  faqs: [
    { q: "Was kostet ein Haus in Lenzburg?", a: "Einfamilienhäuser in Lenzburg kosten durchschnittlich CHF 900'000 bis CHF 1'600'000, je nach Lage und Ausstattung." },
    { q: "Ist Lenzburg gut an Zürich angebunden?", a: "Ja, Lenzburg hat eine direkte S-Bahn-Verbindung nach Zürich und ist per Auto über die A1 gut erreichbar." },
    { q: "Wie finde ich den richtigen Makler in Lenzburg?", a: "Portmann Consulting ist in der Region aktiv und bietet ein kostenloses Erstgespräch an – direkt und unverbindlich." },
    { q: "Kann ich meine Wohnung in Lenzburg diskret verkaufen?", a: "Ja, wir bieten auf Wunsch einen diskreten Verkauf über unser Netzwerk ohne öffentliche Inserate." },
  ],
};

export const REGION_AARAU = {
  name: "Aarau",
  canton: "Kanton Aargau – Kantonshauptstadt",
  image: "https://media.base44.com/images/public/6a4220ce7f732d60757d01bc/f40a8fe1e_generated_image.png",
  intro: "Aarau als Kantonshauptstadt bietet einen dynamischen Immobilienmarkt mit hoher Nachfrage. Portmann Consulting begleitet Sie als erfahrener Immobilienmakler in Aarau beim Kauf und Verkauf von Immobilien.",
  benefits: [
    "Expertise im Aarauer Immobilienmarkt",
    "Starkes Netzwerk in der Kantonshauptstadt",
    "Professionelle Vermarktung und Inserate",
    "Erfahrung mit allen Objektarten",
    "Kostenlose Bewertung",
    "Persönliche Betreuung",
  ],
  marketDesc: "Aarau ist als Kantonshauptstadt ein wirtschaftliches und kulturelles Zentrum des Aargaus. Die Immobiliennachfrage ist hoch, das Angebot begrenzt. Besonders Altstadt-Objekte und gut gelegene Wohnungen sind sehr begehrt.",
  faqs: [
    { q: "Wie hoch sind die Immobilienpreise in Aarau?", a: "Wohnungen in Aarau kosten je nach Lage CHF 500'000 bis CHF 1'200'000, Einfamilienhäuser CHF 900'000 bis CHF 2'000'000." },
    { q: "Ist Aarau ein guter Investitionsstandort?", a: "Aarau bietet als Kantonshauptstadt stabile Immobilienpreise und eine hohe Vermietbarkeit – attraktiv für Anleger." },
    { q: "Wie vermarkten Sie Immobilien in Aarau?", a: "Wir nutzen alle führenden Schweizer Portale, Social Media und unser aktives Käufernetzwerk." },
    { q: "Wie lange dauert ein Verkauf in Aarau?", a: "Je nach Objekt und Preisgestaltung dauert ein Verkauf 2–5 Monate." },
  ],
};

export const REGION_BADEN = {
  name: "Baden",
  canton: "Bezirk Baden, Kanton Aargau",
  image: "https://media.base44.com/images/public/6a4220ce7f732d60757d01bc/b336c8a87_generated_image.png",
  intro: "Baden gehört zu den begehrtesten Wohnorten im Kanton Aargau. Portmann Consulting ist Ihr kompetenter Immobilienmakler in Baden – mit lokalem Know-how und persönlichem Service.",
  benefits: [
    "Lokale Marktkenntnis in Baden und Umgebung",
    "Breites Netzwerk von Käufern",
    "Professionelle Vermarktung",
    "Diskrete und persönliche Betreuung",
    "Kostenlose Erstbewertung",
    "Faire Konditionen",
  ],
  marketDesc: "Baden ist dank seiner Lage, der guten Bahnanbindung nach Zürich und dem attraktiven Stadtleben eine der dynamischsten Wohnregionen im Aargau. Die Nachfrage nach Wohnungen und Häusern übersteigt regelmässig das Angebot.",
  faqs: [
    { q: "Was sind die Immobilienpreise in Baden?", a: "Wohnungen kosten in Baden zwischen CHF 600'000 und CHF 1'500'000, Häuser ab CHF 1'000'000 aufwärts." },
    { q: "Wie gut ist Baden an Zürich angebunden?", a: "Baden liegt nur 20 Zugminuten von Zürich entfernt – ideal für Pendler." },
    { q: "Welche Stadtteile in Baden sind besonders gefragt?", a: "Besonders begehrt sind die Nähe zur Altstadt sowie die ruhigeren Hanglagen mit Aussicht." },
    { q: "Bieten Sie auch Vermarktung von Renditeliegenschaften in Baden an?", a: "Ja, wir begleiten auch den Kauf und Verkauf von Renditeobjekten in Baden." },
  ],
};

export const REGION_ZUG = {
  name: "Zug",
  canton: "Kanton Zug",
  image: "https://media.base44.com/images/public/6a4220ce7f732d60757d01bc/0bcb5ac84_generated_image.png",
  intro: "Portmann Consulting ist auch im Kanton Zug tätig und begleitet Sie beim Immobilienverkauf in einer der exklusivsten Regionen der Schweiz.",
  benefits: [
    "Erfahrung im Zuger Premiummarkt",
    "Diskrete Abwicklung für anspruchsvolle Kunden",
    "Starkes Netzwerk mit Zuger Käufern",
    "Professionelle Vermarktung exklusiver Objekte",
    "Kostenlose Bewertung",
    "Persönliche Betreuung",
  ],
  marketDesc: "Der Kanton Zug gehört zu den teuersten Immobilienmärkten der Schweiz. Dank tiefer Steuern und hoher Lebensqualität ist die Nachfrage konstant hoch. Besonders exklusive Einfamilienhäuser und grosse Eigentumswohnungen mit Seesicht sind gefragt.",
  faqs: [
    { q: "Wie hoch sind die Immobilienpreise in Zug?", a: "Zug ist eines der teuersten Pflaster der Schweiz. Einfamilienhäuser kosten oft CHF 2–5 Mio. oder mehr." },
    { q: "Warum ist Zug so attraktiv für Immobilienkäufer?", a: "Die tiefen Steuern, die Nähe zu Zürich und die hohe Lebensqualität machen Zug für internationale Käufer sehr attraktiv." },
    { q: "Bieten Sie diskrete Verkäufe in Zug an?", a: "Ja, Diskretion hat in Zug oft hohe Priorität. Wir vermarkten auf Wunsch vollständig vertraulich." },
    { q: "Sprechen Sie auch englisch für internationale Kunden?", a: "Ja, wir beraten auch englischsprachige Kunden." },
  ],
};

// ─── SERVICES ─────────────────────────────────────────────────────────────────

export const SERVICE_HAUS_VERKAUFEN = {
  category: "Dienstleistungen",
  title: "Haus verkaufen Aargau",
  shortTitle: "Haus verkaufen",
  image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80",
  intro: "Sie möchten Ihr Haus im Kanton Aargau verkaufen? Portmann Consulting begleitet Sie professionell – von der kostenlosen Bewertung bis zur Schlüsselübergabe. Wir erzielen für Sie den bestmöglichen Marktpreis.",
  benefits: [
    "Kostenlose Immobilienbewertung zu Beginn",
    "Professionelle Fotografie und 3D-Rundgang",
    "Inserate auf allen führenden Portalen",
    "Aktives Käufernetzwerk im Aargau",
    "Professionelle Preisverhandlung",
    "Begleitung bis zum Notartermin",
  ],
  stepsIntro: "So begleiten wir Sie beim Hausverkauf – Schritt für Schritt.",
  steps: [
    { title: "Kostenlose Bewertung", desc: "Wir ermitteln den marktgerechten Wert Ihres Hauses und besprechen die optimale Verkaufsstrategie." },
    { title: "Vermarktung", desc: "Professionelle Fotos, 3D-Tour und Inserate auf allen grossen Plattformen sorgen für maximale Reichweite." },
    { title: "Besichtigungen", desc: "Wir koordinieren und führen alle Besichtigungen durch und qualifizieren Interessenten." },
    { title: "Abschluss", desc: "Von der Verhandlung bis zum Notartermin – wir begleiten Sie bis zur Schlüsselübergabe." },
  ],
  bodyTitle: "Ihr Hausverkauf im Aargau – Warum Portmann Consulting?",
  body: `Ein Hausverkauf ist eine der wichtigsten finanziellen Entscheidungen Ihres Lebens. Mit dem richtigen Partner an Ihrer Seite erzielen Sie nicht nur den besten Preis, sondern auch die grösstmögliche Sicherheit.

Portmann Consulting ist seit über 10 Jahren im Kanton Aargau tätig und hat zahlreiche Häuser erfolgreich vermittelt. Unser lokales Netzwerk umfasst Kaufinteressenten aus der Region, aber auch aus Zürich, Luzern und dem Ausland.

Wir übernehmen alle Aufgaben: von der professionellen Fotografie über die Erstellung von Exposés bis hin zur Koordination von Besichtigungen und der Verhandlung des Kaufpreises. Sie müssen sich um nichts kümmern – wir sind für Sie da.

Vertrauen Sie auf unsere Erfahrung und unser Engagement für Ihren Erfolg.`,
  faqs: [
    { q: "Was kostet der Verkauf meines Hauses mit einem Makler?", a: "Die Maklerprovision liegt in der Schweiz üblicherweise zwischen 2–3% des Kaufpreises. Wir besprechen alle Konditionen transparent im Erstgespräch." },
    { q: "Wie lange dauert ein Hausverkauf im Aargau?", a: "Im Durchschnitt 3–6 Monate. Mit unserem aktiven Netzwerk oft deutlich schneller." },
    { q: "Muss ich während des Verkaufs zu Hause sein?", a: "Nein, wir übernehmen alle Besichtigungen und koordinieren alles für Sie." },
    { q: "Was passiert, wenn mein Haus nicht verkauft wird?", a: "Wir analysieren gemeinsam die Situation und passen Strategie oder Preis an – immer mit Ihrem Einverständnis." },
    { q: "Kann ich mein Haus auch diskret verkaufen?", a: "Ja, auf Wunsch vermarkten wir Ihr Haus diskret über unser Netzwerk ohne öffentliche Inserate." },
  ],
};

export const SERVICE_WOHNUNG_VERKAUFEN = {
  category: "Dienstleistungen",
  title: "Eigentumswohnung verkaufen Aargau",
  shortTitle: "Wohnung verkaufen",
  image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
  intro: "Sie möchten Ihre Eigentumswohnung im Kanton Aargau verkaufen? Mit Portmann Consulting erzielen Sie einen marktgerechten Preis und profitieren von einer reibungslosen Abwicklung – von der Bewertung bis zur Übergabe.",
  benefits: [
    "Marktgerechte Bewertung Ihrer Eigentumswohnung",
    "Professionelle Vermarktung auf allen Plattformen",
    "Erfahrung mit Stockwerkeigentum und ETW",
    "Starkes Käufernetzwerk in der Region",
    "Begleitung durch den gesamten Verkaufsprozess",
    "Faire und transparente Konditionen",
  ],
  stepsIntro: "So läuft der Verkauf Ihrer Eigentumswohnung ab.",
  steps: [
    { title: "Bewertung", desc: "Kostenlose Einschätzung des Marktwertes Ihrer Wohnung basierend auf aktuellen Vergleichspreisen." },
    { title: "Exposé & Fotos", desc: "Professionelle Fotografie, 3D-Rundgang und hochwertiges Exposé für den bestmöglichen ersten Eindruck." },
    { title: "Vermarktung", desc: "Inserate auf Homegate, ImmoScout, Comparis und über unser aktives Netzwerk." },
    { title: "Verkauf", desc: "Von der Verhandlung bis zur Beurkundung beim Notar – alles aus einer Hand." },
  ],
  bodyTitle: "Eigentumswohnung erfolgreich verkaufen – so geht es",
  body: `Der Verkauf einer Eigentumswohnung unterscheidet sich in einigen Punkten vom Hausverkauf. Als Stockwerkeigentum sind besondere Dokumente erforderlich – von der Stockwerkeigentümergemeinschaft über Nebenkostenabrechnungen bis hin zum Reglement.

Portmann Consulting kennt alle Details und bereitet alle notwendigen Unterlagen professionell vor. So vermeiden wir Überraschungen und beschleunigen den Verkaufsprozess.

Wir bewerten Ihre Wohnung realistisch und marktgerecht, erstellen ein professionelles Exposé und vermarkten aktiv auf allen grossen Schweizer Immobilienportalen.`,
  faqs: [
    { q: "Welche Unterlagen brauche ich zum Wohnungsverkauf?", a: "Grundbuchauszug, Stockwerkeigentümerreglement, Nebenkostenabrechnung, Grundrisse und Fotos – wir helfen Ihnen dabei." },
    { q: "Wie hoch ist die Provision beim Wohnungsverkauf?", a: "Die Provision richtet sich nach dem Kaufpreis und wird im Erstgespräch transparent besprochen." },
    { q: "Kann ich die Wohnung auch möbliert verkaufen?", a: "Ja, wir beraten Sie gerne, ob eine möblierte oder leere Präsentation den Verkauf beschleunigt." },
    { q: "Was ist Stockwerkeigentum?", a: "Beim Stockwerkeigentum besitzen Sie Ihre Wohnung samt Sondernutzungsrecht an Gemeinschaftsflächen. Wir erklären Ihnen alle Details." },
  ],
};

export const SERVICE_IMMOBILIENKAUF = {
  category: "Dienstleistungen",
  title: "Immobilienkauf Aargau – Beratung & Suchauftrag",
  shortTitle: "Immobilienkauf",
  image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80",
  intro: "Sie suchen eine Immobilie im Kanton Aargau? Portmann Consulting begleitet Sie als Kaufberaterin – von der Definition Ihrer Wünsche bis zur Schlüsselübergabe. Geben Sie uns Ihren Suchauftrag.",
  benefits: [
    "Persönlicher Suchauftrag – wir suchen für Sie",
    "Zugang zu Objekten vor Marktveröffentlichung",
    "Unabhängige Kaufberatung ohne Interessenkonflikt",
    "Preisverhandlung auf Ihrer Seite",
    "Begleitung bis zum Notartermin",
    "Kostenlose Erstberatung",
  ],
  stepsIntro: "So finden wir Ihre Traumimmobilie.",
  steps: [
    { title: "Suchprofil", desc: "Wir definieren gemeinsam Ihre Wünsche, Ihr Budget und Ihre Prioritäten." },
    { title: "Suche", desc: "Wir suchen aktiv auf allen Kanälen und in unserem Netzwerk nach passenden Objekten." },
    { title: "Besichtigung", desc: "Wir begleiten Sie bei Besichtigungen und beraten Sie objektiv." },
    { title: "Abschluss", desc: "Wir verhandeln für Sie und begleiten bis zum Notar." },
  ],
  bodyTitle: "Warum Kaufberatung bei Portmann Consulting?",
  body: `Der Immobilienkauf ist eine komplexe Angelegenheit. Als Käufer stehen Sie Verkäufern und deren Maklern gegenüber, die Experten sind. Mit Portmann Consulting haben Sie einen erfahrenen Partner an Ihrer Seite, der Ihre Interessen vertritt.

Wir kennen den Aargauer Markt genau und wissen, welche Objekte ihren Preis wert sind und welche nicht. Unser Suchauftrag stellt sicher, dass Sie von neuen Angeboten als Erste erfahren – auch bevor sie öffentlich inseriert werden.

Vertrauen Sie auf unsere Unabhängigkeit und unser Engagement für Ihre Interessen.`,
  faqs: [
    { q: "Was kostet eine Kaufberatung?", a: "Das besprechen wir im Erstgespräch. Je nach Leistungsumfang gibt es unterschiedliche Modelle." },
    { q: "Haben Sie Objekte, die noch nicht inseriert sind?", a: "Ja, über unser Netzwerk haben wir Zugang zu Objekten, die diskret oder vor der Veröffentlichung angeboten werden." },
    { q: "Kann ich auch in mehreren Regionen suchen?", a: "Ja, wir können Ihren Suchauftrag auf mehrere Gemeinden oder Bezirke ausweiten." },
    { q: "Wie läuft ein Suchauftrag bei Ihnen ab?", a: "Sie definieren Ihre Wünsche, wir suchen aktiv und informieren Sie bei passenden Objekten – schnell und diskret." },
  ],
};

export const SERVICE_BEWERTUNG = {
  category: "Dienstleistungen",
  title: "Immobilienbewertung Aargau – Kostenlos & Professionell",
  shortTitle: "Bewertung",
  image: "https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=800&q=80",
  intro: "Wie viel ist Ihre Immobilie wert? Portmann Consulting bietet eine kostenlose, unverbindliche und professionelle Marktpreiseinschätzung für Immobilien im Kanton Aargau.",
  benefits: [
    "Kostenlose und unverbindliche Erstbewertung",
    "Professionelle Marktpreisanalyse",
    "Vergleich mit aktuellen Transaktionen in der Region",
    "Persönliche Beratung durch erfahrene Spezialisten",
    "Schnelle Rückmeldung innert 24 Stunden",
    "Keine versteckten Kosten",
  ],
  stepsIntro: "So läuft die Bewertung ab.",
  steps: [
    { title: "Anfrage", desc: "Füllen Sie unser Formular aus oder rufen Sie uns an – kostenlos und unverbindlich." },
    { title: "Besichtigung", desc: "Wir besichtigen Ihre Immobilie und erfassen alle relevanten Daten." },
    { title: "Analyse", desc: "Wir analysieren den lokalen Markt und vergleichen ähnliche Transaktionen." },
    { title: "Ergebnis", desc: "Sie erhalten eine fundierte, schriftliche Marktpreiseinschätzung." },
  ],
  bodyTitle: "Professionelle Immobilienbewertung im Aargau",
  body: `Eine realistische Bewertung ist die Grundlage jedes erfolgreichen Immobilienverkaufs. Ein zu hoher Preis schreckt Käufer ab; ein zu tiefer kostet Sie bares Geld.

Portmann Consulting nutzt aktuelle Marktdaten, lokale Transaktionspreise und jahrelange Erfahrung, um den optimalen Marktpreis für Ihre Immobilie zu ermitteln.

Unsere Bewertung berücksichtigt Lage, Zustand, Grösse, Baujahr, Ausstattung und aktuelle Markttrends – für eine präzise und marktgerechte Einschätzung.

Nutzen Sie unser Online-Tool für eine erste Einschätzung oder vereinbaren Sie direkt einen Termin vor Ort.`,
  faqs: [
    { q: "Ist die Bewertung wirklich kostenlos?", a: "Ja, unsere Erstbewertung ist vollständig kostenlos und unverbindlich – ohne Verkaufsdruck." },
    { q: "Wie genau ist eine Online-Bewertung?", a: "Eine Online-Bewertung gibt eine erste Orientierung. Für eine präzise Einschätzung empfehlen wir eine Besichtigung vor Ort." },
    { q: "Wie lange dauert eine professionelle Bewertung?", a: "Nach der Besichtigung erhalten Sie das Ergebnis in der Regel innert 24–48 Stunden." },
    { q: "Verpflichtet mich eine Bewertung zum Verkauf?", a: "Nein, die Bewertung ist vollständig unverbindlich. Sie entscheiden, ob und wann Sie verkaufen möchten." },
  ],
};

export const SERVICE_VERWALTUNG = {
  category: "Dienstleistungen",
  title: "Liegenschaftsverwaltung Aargau",
  shortTitle: "Verwaltung",
  image: "https://images.unsplash.com/photo-1460317442991-0ec209397118?w=800&q=80",
  intro: "Professionelle Verwaltung Ihrer Liegenschaften im Kanton Aargau – zuverlässig, transparent und kompetent. Portmann Consulting übernimmt die komplette Bewirtschaftung Ihrer Mietobjekte.",
  benefits: [
    "Vollständige Mietverwaltung",
    "Mietersuche und Auswahl",
    "Mietvertragsmanagement",
    "Abrechnung und Buchhaltung",
    "Instandhaltungskoordination",
    "Persönlicher Ansprechpartner",
  ],
  stepsIntro: "Unsere Liegenschaftsverwaltung im Überblick.",
  steps: [
    { title: "Übernahme", desc: "Wir übernehmen Ihre Liegenschaft und alle bestehenden Verträge." },
    { title: "Mieter", desc: "Professionelle Mietersuche, Bonität und Auswahl." },
    { title: "Verwaltung", desc: "Laufende Bewirtschaftung, Abrechnung und Kommunikation mit Mietern." },
    { title: "Reporting", desc: "Regelmässige Berichte über Einnahmen, Ausgaben und Zustand." },
  ],
  bodyTitle: "Warum Portmann Consulting für Ihre Liegenschaftsverwaltung?",
  body: `Als Eigentümer einer Liegenschaft möchten Sie sich nicht um alles kümmern müssen. Portmann Consulting übernimmt die komplette Verwaltung – von der Mietersuche über die Abrechnung bis hin zur Koordination von Reparaturen.

Unser Team kennt die lokalen Mietpreise, den Mietermarkt und alle rechtlichen Anforderungen im Kanton Aargau. Wir handeln im Interesse der Eigentümer und sorgen für maximale Rentabilität bei minimalem Aufwand.

Vertrauen Sie auf unsere langjährige Erfahrung und unser Netzwerk von Handwerkern und Dienstleistern.`,
  faqs: [
    { q: "Was kostet die Liegenschaftsverwaltung?", a: "Die Verwaltungsgebühr richtet sich nach Objekt und Leistungsumfang – typisch sind 3–5% der Jahresmieteinnahmen." },
    { q: "Welche Objekte verwalten Sie?", a: "Wir verwalten Mietwohnungen, Mehrfamilienhäuser, Gewerbeimmobilien und gemischte Objekte." },
    { q: "Wie finde ich gute Mieter?", a: "Wir prüfen Bonität, Referenzen und Solvenz aller Mietinteressenten sorgfältig." },
    { q: "Kann ich die Verwaltung jederzeit kündigen?", a: "Ja, die Kündigung des Verwaltungsvertrags ist mit der vereinbarten Frist möglich." },
  ],
};

export const SERVICE_ERBSCHAFT = {
  category: "Dienstleistungen",
  title: "Erbschaft & Immobilien Aargau",
  shortTitle: "Erbschaft",
  image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80",
  intro: "Eine Erbschaft ist oft eine emotional schwierige Situation. Portmann Consulting begleitet Sie diskret und professionell beim Verkauf oder der Verwaltung von Immobilien aus Erbschaften im Kanton Aargau.",
  benefits: [
    "Erfahrung mit Erbschaftsimmobilien",
    "Diskrete und sensible Begleitung",
    "Koordination mit Notaren und Erben",
    "Professionelle Bewertung der Erbschaftsimmobilie",
    "Schnelle und faire Abwicklung",
    "Keine Vorauszahlungen",
  ],
  stepsIntro: "So gehen wir bei Erbschaftsimmobilien vor.",
  steps: [
    { title: "Erstberatung", desc: "Wir besprechen die Situation diskret und ohne Zeitdruck." },
    { title: "Bewertung", desc: "Professionelle Marktpreiseinschätzung der Erbschaftsimmobilie." },
    { title: "Koordination", desc: "Abstimmung mit allen Erben, Notaren und Behörden." },
    { title: "Verkauf", desc: "Professionelle Vermarktung und reibungsloser Verkaufsabschluss." },
  ],
  bodyTitle: "Immobilien aus Erbschaften – professionell und diskret",
  body: `Eine geerbte Immobilie bringt neben der emotionalen Belastung oft auch komplexe rechtliche und finanzielle Fragen mit sich. Mehrere Erben, unklare Rechtsverhältnisse oder Hypotheken – die Situationen sind vielfältig.

Portmann Consulting hilft Ihnen, einen klaren Kopf zu behalten. Wir koordinieren alle Beteiligten, kümmern uns um die professionelle Bewertung und Vermarktung und begleiten Sie bis zum erfolgreichen Abschluss.

Unsere Erfahrung mit Erbschaftsimmobilien und unser Netzwerk von Notaren und Rechtsanwälten ermöglichen eine effiziente und faire Abwicklung.`,
  faqs: [
    { q: "Müssen sich alle Erben einig sein über den Verkauf?", a: "Grundsätzlich ja, aber wir helfen bei der Koordination und Vermittlung zwischen den Erben." },
    { q: "Was passiert mit einer Hypothek auf der Erbschaftsimmobilie?", a: "Wir koordinieren mit Ihrer Bank und dem Notar für eine reibungslose Ablösung der Hypothek beim Verkauf." },
    { q: "Wie schnell muss ich eine geerbte Immobilie verkaufen?", a: "Es gibt keine gesetzliche Pflicht zum schnellen Verkauf. Wir nehmen uns die Zeit, die Sie brauchen." },
    { q: "Was kostet die Beratung bei Erbschaftsimmobilien?", a: "Das Erstgespräch ist kostenlos und unverbindlich. Die Maklergebühr richtet sich nach dem erzielten Verkaufspreis." },
  ],
};