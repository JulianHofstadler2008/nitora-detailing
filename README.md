# NITORA Detailing Studio — Astro

Eigenständiger, mobile-first Onepager für NITORA. Ein echtes Astro-Projekt mit einer bewusst editorialen Automotive-Ästhetik statt der üblichen 2-Spalten-Landingpage.

## Lokal starten

**Voraussetzung:** Node.js 20.3+ (empfohlen Node.js 22) und npm.

```bash
npm install
npm run dev
```

Danach `http://localhost:4321` öffnen. Für den fertigen statischen Export:

```bash
npm run build
npm run preview
```

Der erzeugte Ordner `dist/` kann auf einem Static-Hosting-Dienst bereitgestellt werden.

## Was eingebaut ist

- Vollflächige Automotive-Landingpage, animierter Licht-Sweep und interaktives Lack-Highlight, kein Links-Text/Rechts-Bild-Standard.
- Upload-Logo mit transparentem Hintergrund und passende NITORA-Farbpalette.
- Vier großflächige, anklickbare Leistungsflächen mit Dialogen.
- Beweglicher Vorher/Nachher-Regler (ein und dasselbe Bild, **nur eine visuelle Simulation**, keine behaupteten Kundenresultate).
- Eigene mobile Menü-Ansicht, zugängliche native Modals und anklickbare Galerie.
- Formulardesign, Netlify-Forms-Integration und Kopierfunktion zum lokalen Testen.
- Scroll-Fortschritt, dezente Reveal-Animationen, `prefers-reduced-motion` und responsive Breakpoints.
- Dankeseite, Impressum und Datenschutz als **unvollständige Vorlagen** (nicht ohne Bearbeitung veröffentlichen).
- Ohne React, ohne Animation-Libraries und ohne Tracking-Skripte.

## VOR DEM LIVEGANG – wichtig

1. **Geschäftsdaten:** In `src/data/site.ts` stehen noch keine echten Kontakt-/Standortdaten, weil diese nicht angegeben wurden. E-Mail, Telefon, Standort und optional Instagram ergänzen. Kontaktinformationen anschließend auch sichtbar in die Kontaktsektion einbauen.
2. **Formular:** Es ist auf **Netlify Forms** (`data-netlify="true"`) eingerichtet. Das HTML wird dort beim Deployment erkannt. Auf Vercel, eigenem Webspace oder anderen Hostern braucht das Formular einen anderen Dienst/Backend. Lokal funktioniert nur **„ODER TEXT KOPIEREN“** (der Formular-POST funktioniert lokal nicht).
3. **Rechtliches:** `src/pages/impressum.astro` und `src/pages/datenschutz.astro` sind **ausdrücklich keine fertigen Rechtstexte**. Betreiber-/Gewerbedaten, Hosting, Auftragsverarbeitung und Kontaktformular anhand des tatsächlichen Setups rechtlich prüfen und ergänzen. Der Formulardienst verarbeitet personenbezogene Informationen.
4. **Beispielbilder:** Bilder werden von Unsplash extern geladen. Die Motive zeigen **keine Kundenarbeiten**. Am besten durch eigene Bilder ersetzen und diese lokal unter `public/assets/` speichern. Das verbessert auch Datenschutz und Verfügbarkeit. Die Quellen stehen in `PHOTO-CREDITS.md`. Auf Markennamen und Logos in Fotos achten.
5. **Sichtbare Inhalte:** Leistungsangebote und Beschreibungen sind Designvorschläge; nur anbieten, was NITORA tatsächlich durchführt. Bei Bedarf Öffnungszeiten, Preise, eine echte Galerie oder Buchungsprozess ergänzen.
6. **Web-Vorschau:** Für die Bilddateien wird eine Internetverbindung benötigt, solange du sie nicht lokal ersetzt hast.

## Wichtige Dateien

| Datei | Zweck |
|---|---|
| `src/pages/index.astro` | Seitenstruktur und Inhalte |
| `src/data/site.ts` | Stammdaten, Bilder, Leistungen |
| `src/styles/global.css` | Gesamte Optik inkl. Responsive |
| `src/scripts/site.js` | Interaktionen und Animationen |
| `src/pages/impressum.astro` | Pflichtangaben **noch zu ergänzen** |
| `src/pages/datenschutz.astro` | Datenschutz **noch zu ergänzen** |
| `public/assets/nitora-logo.png` | Transparent freigestelltes Original-Logo |
| `public/assets/nitora-mark.png` | Freigestelltes N-Signet |

## Fotowechsel

In `src/data/site.ts` z. B. `hero: '/assets/mein-auto.webp'` eintragen. Für gute Performance am besten optimierte `.webp`/`.avif`-Dateien nutzen (Hero ca. 1600–2200 px Breite, bei Galerien ca. 800–1200 px).

## Deployment auf Netlify

Repository / Projekt hochladen und die Werte setzen:

- Build command: `npm run build`
- Publish directory: `dist`

Bei einer statischen Astro-Seite erkennt Netlify normalerweise das enthaltene Formular. Nach dem ersten Deployment im Netlify-Dashboard unter **Forms** überprüfen, ob `nitora-anfrage` erkannt wurde, und Benachrichtigungen für neue Formulareingänge einrichten. Unbedingt echten Test durchführen, bevor Kunden auf die Seite kommen.

---
Erstellt als **Design- und Entwicklungsprototyp**, nicht als fertige Veröffentlichung ohne Stammdaten und Rechtsprüfung.
