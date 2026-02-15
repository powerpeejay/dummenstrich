# Dummer Strich - Webapp

## Projektübersicht
Eine digitale Version des Hunsrück-Trinkspiel-Rituals "Dummer Strich" als Progressive Web App (PWA) für unterwegs mit den Jungs.

## Kernfunktionalität

### Must-Have Features
- **Spieler-Verwaltung**: Namen eingeben, hinzufügen/entfernen
- **Strich-Verteilung**: Zufällige oder regelbasierte Auswahl des "Dummen"
- **Strich-Counter**: Wer hat wie viele Striche kassiert?
- **Sound-Effekte**: Akustisches Feedback beim Strich-Verteilen
- **Mobile-First**: Optimiert für Smartphone-Nutzung (auch offline)

### Nice-to-Have Features
- **Timer/Runden-System**: Zeitbasierte Spielrunden
- **Aufgaben/Challenges**: Optionale Mutproben für den "Dummen"
- **Animationen**: Visuelles Feedback (z.B. Strich-Animation)
- **Statistiken**: Wer war am häufigsten der "Dumme"?
- **Themes**: Hell/Dunkel-Modus, regionale Designs
- **Teilen**: Screenshot oder Ergebnis teilen

## Tech Stack

### Frontend
- **Framework**: React oder Vanilla JS (leichtgewichtig)
- **Styling**: Tailwind CSS oder CSS Modules
- **Icons**: Lucide React oder SVG
- **PWA**: Service Worker für Offline-Funktionalität

### Deployment
- **Hosting**: GitHub Pages (wie deine anderen Projekte)
- **Domain**: `dummer-strich.github.io` oder Custom Domain

### Tools
- **Build**: Vite (schnell, modern)
- **Version Control**: Git/GitHub
- **Testing**: Optional - Browser-Testing reicht initial

## Projektstruktur
```
dummer-strich/
├── public/
│   ├── sounds/          # Sound-Effekte
│   ├── icons/           # PWA Icons
│   └── manifest.json    # PWA Manifest
├── src/
│   ├── components/
│   │   ├── PlayerList.jsx
│   │   ├── StrichButton.jsx
│   │   ├── Statistics.jsx
│   │   └── Settings.jsx
│   ├── hooks/
│   │   └── useGameState.js
│   ├── utils/
│   │   ├── randomSelection.js
│   │   └── soundPlayer.js
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## User Flow

1. **Setup**: Spieler-Namen eingeben
2. **Spielstart**: "Strich verteilen" Button
3. **Auswahl**: Animation + Sound → "Der Dumme" wird angezeigt
4. **Counter**: Strich wird zum Spieler hinzugefügt
5. **Weiter**: Nächste Runde oder Statistik anzeigen

## Design-Überlegungen

### UI/UX
- **Groß & Deutlich**: Buttons müssen auch angetrunken bedienbar sein
- **Kontrastreich**: Gute Lesbarkeit auch bei Sonnenlicht
- **One-Handed**: Bedienung mit einer Hand möglich
- **Schnell**: Keine langen Ladezeiten oder komplizierte Flows

### Branding
- **Hunsrück-Style**: Rustikale, bodenständige Optik
- **Humor**: Lockere Sprache, Sprüche beim Strich-Verteilen
- **Regional**: Optionale Dialekt-Einstellungen

## Mögliche Spielmodi

### Klassisch
- Zufällige Auswahl des "Dummen"
- Einfacher Counter

### Mutprobe
- Der "Dumme" bekommt eine Challenge
- Challenge-Pool mit regionalen Aufgaben

### Turnier
- Best-of-X Runden
- Verlierer bekommt Gesamtstrafe

### Roulette
- Mehrere können gleichzeitig Striche bekommen
- Erhöhtes Risiko, erhöhter Spaß

## Nächste Schritte

### Phase 1: MVP
1. Projekt-Setup mit Vite + React
2. Basis-UI: Spieler hinzufügen/entfernen
3. Strich-Verteilen mit Zufallsauswahl
4. Einfacher Counter
5. Deployment auf GitHub Pages

### Phase 2: Polish
1. PWA-Funktionalität (Offline, Add to Homescreen)
2. Sound-Effekte
3. Animationen
4. Responsive Design optimieren

### Phase 3: Features
1. Statistiken und Historie
2. Verschiedene Spielmodi
3. Challenges/Aufgaben-Pool
4. Teilen-Funktion

## Offene Fragen

- Welche Sound-Effekte? (Trommelwirbel, Buzzer, regionaler Dialekt-Spruch?)
- Feste Regeln oder komplett Zufall?
- Sollen alte Spielstände gespeichert werden (LocalStorage)?
- Integration mit n8n für automatische Kiez-Benachrichtigungen? 😄

## Notizen

- **Zielgruppe**: Jungs unterwegs, Kirmes, Stammtisch, Wanderungen
- **Use Case**: Smartphone rausnehmen, schnell Runde spielen
- **Vibe**: Spaß, Humor, regionale Identität
- **Wichtig**: Einfach halten – kein Feature-Bloat!

---

**Let's build this! 🍺**
