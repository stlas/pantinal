# Pantinal -- Komplette Anleitung

*Fuer Anfaenger bis Fortgeschrittene. Alles was du wissen musst.*

---

## Inhaltsverzeichnis

1. [Was ist Pantinal?](#was-ist-pantinal)
2. [Erste Schritte (Anfaenger)](#erste-schritte)
3. [Das Theme-Shuttle benutzen](#theme-shuttle)
4. [Farben anpassen](#farben-anpassen)
5. [Theme exportieren](#exportieren)
6. [Integration in dein Projekt](#integration)
7. [Eigene Themes erstellen (Fortgeschritten)](#eigene-themes)
8. [Mehrsprachigkeit](#mehrsprachigkeit)
9. [API-Referenz](#api-referenz)
10. [Tipps & Best Practices](#tipps)
11. [Probleme loesen](#probleme-loesen)

---

## Was ist Pantinal?

Pantinal ist ein visuelles Werkzeug, mit dem du **Farbthemen fuer Websites und Web-Apps auswaehlen, anpassen und exportieren** kannst. Stell es dir wie ein Farbpaletten-Tool vor -- aber statt abstrakter Farbkleckse siehst du **genau**, wie deine Oberflaeche in jedem Farbschema aussehen wird. Live. In Echtzeit.

**Was es besonders macht:**
- Das "Theme Shuttle" zeigt eine **Live-Minivorschau** fuer jede Theme-Option
- Du kannst **einzelne Farben anpassen** und siehst die Aenderung sofort
- Exportiere dein Theme als **fertiges CSS** -- einfach kopieren und einfuegen
- Funktioniert mit **jeder** Web-Technologie (React, Vue, WordPress, normales HTML)
- **Keine Build-Tools noetig** -- eine einzige JavaScript-Datei

---

## Erste Schritte

### Schritt 1: Herunterladen

Lade `pantinal.js` von der [Release-Seite](https://github.com/stlas/pantinal/releases) herunter oder installiere ueber npm:

```bash
npm install pantinal
```

### Schritt 2: In deine HTML-Datei einbinden

Erstelle eine HTML-Datei (oder oeffne eine bestehende) und fuege hinzu:

```html
<!DOCTYPE html>
<html lang="de" data-theme="dark-copper">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Meine Seite mit Theme</title>
  <style>
    /* Benutze Pantinals CSS-Variablen in deinen Styles */
    body {
      background-color: var(--pn-bg);
      color: var(--pn-text);
      font-family: system-ui, sans-serif;
      margin: 0;
      padding: 2rem;
      transition: background-color 0.3s, color 0.3s;
    }

    .karte {
      background: var(--pn-surface);
      border: 1px solid var(--pn-border);
      border-radius: var(--pn-radius, 8px);
      padding: 1.5rem;
      margin-top: 1rem;
    }

    .button {
      background: var(--pn-accent);
      color: var(--pn-accent-text);
      border: none;
      border-radius: 6px;
      padding: 0.5rem 1.2rem;
      cursor: pointer;
    }

    .gedaempft {
      color: var(--pn-text-muted);
    }
  </style>
</head>
<body>

  <!-- Hier wird der Theme-Editor angezeigt -->
  <div id="theme-editor"></div>

  <!-- Dein Seiteninhalt -->
  <div class="karte">
    <h2>Hallo, thematische Welt!</h2>
    <p>Diese Karte passt sich automatisch an das gewaehlte Theme an.</p>
    <p class="gedaempft">Probier die Themes oben aus.</p>
    <button class="button">Akzent-Button</button>
  </div>

  <script src="pantinal.js"></script>
  <script>
    const editor = new Pantinal(
      document.getElementById('theme-editor'),
      { theme: 'dark-copper', locale: 'de' }
    );
  </script>

</body>
</html>
```

### Schritt 3: Im Browser oeffnen

Oeffne die Datei in einem modernen Browser. Du siehst das Theme-Shuttle-Dropdown und deine Karte aendert die Farben wenn du Themes wechselst!

> **Das war's.** Drei Schritte: Script einbinden, Container-Div anlegen, initialisieren. Alles weitere ist optional.

---

## Theme Shuttle

Das Theme Shuttle ist Pantinals Kernfeature. Es ist ein Dropdown-Selektor, bei dem jede Option eine echte Miniaturvorschau zeigt.

### So benutzt du es

1. **Klick auf den Shuttle-Trigger** (zeigt aktuellen Theme-Namen + Farbpunkte)
2. Das Dropdown oeffnet sich und zeigt alle verfuegbaren Themes
3. Themes sind gruppiert: **Dunkel** und **Hell**
4. Jede Option zeigt:
   - Ein Mini-Vorschau-Rechteck mit den echten Farben des Themes
   - Den Theme-Namen
   - Eine kurze Beschreibung
5. **Klick auf ein Theme** um es auszuwaehlen -- die Seite aktualisiert sich sofort
6. Das Dropdown schliesst sich automatisch

### Tastatur-Navigation

| Taste | Aktion |
|-------|--------|
| `Enter` / `Leertaste` | Shuttle oeffnen/schliessen |
| `Pfeil runter` / `Pfeil hoch` | Optionen durchgehen |
| `Enter` | Markierte Option waehlen |
| `Escape` | Shuttle schliessen |

---

## Farben anpassen

Unter dem Shuttle findest du das **Farbeditor-Panel** (wenn aktiviert).

### So funktioniert es

1. Jede Zeile zeigt eine Farbkategorie (Hintergrund, Oberflaeche, Text, Akzent, Sekundaer)
2. Klick auf den **Farbkreis** um den Farbwaehler zu oeffnen
3. Waehle eine neue Farbe -- die Seite aktualisiert sich in Echtzeit
4. Zufrieden? Klick auf **Exportieren** um dein angepasstes CSS zu bekommen

### Farbkategorien erklaert

| Kategorie | Was sie beeinflusst | Beispiel |
|-----------|---------------------|----------|
| **Hintergrund** | Seiten-/Body-Hintergrund | Die Hauptflaeche |
| **Oberflaeche** | Karten, Panels, Modals | Hervorgehobene Bereiche |
| **Text** | Aller lesbarer Text | Ueberschriften, Absaetze |
| **Akzent** | Buttons, Links, Highlights | Primaere interaktive Elemente |
| **Sekundaer** | Tags, Badges, Nebenaktionen | Unterstuetzende UI-Elemente |

### Zuruecksetzen

Klick "Auf Vorlage zuruecksetzen" um alle Anpassungen rueckgaengig zu machen und zu den Original-Farben des Themes zurueckzukehren.

---

## Exportieren

Wenn du mit deinem Theme zufrieden bist, exportiere es:

### Als CSS exportieren

Klick "CSS kopieren". Du bekommst fertiges CSS:

```css
[data-theme="custom"] {
  --pn-bg: #08080f;
  --pn-surface: #101018;
  --pn-text: #ececf4;
  --pn-accent: #d4915e;
  /* ... alle Variablen */
}
```

Fuege das in die CSS-Datei deines Projekts ein. Dann setze `data-theme="custom"` auf dein `<html>` oder `<body>` Tag.

### Als JSON exportieren

Klick "JSON kopieren" fuer ein strukturiertes Objekt -- nuetzlich wenn du Themes in einer Datenbank speicherst.

---

## Integration

### Normales HTML

```html
<script src="pantinal.js"></script>
<script>
  new Pantinal(document.getElementById('editor'));
</script>
```

### React

```jsx
import { useEffect, useRef } from 'react';

function ThemeEditor() {
  const ref = useRef(null);

  useEffect(() => {
    const editor = new Pantinal(ref.current, {
      theme: 'dark-copper',
      locale: 'de'
    });
    return () => editor.destroy();
  }, []);

  return <div ref={ref} />;
}
```

### Nur das Shuttle (ohne Editor)

```js
new Pantinal(container, {
  showEditor: false,
  showExport: false
});
```

### Theme-Wahl speichern

Die Auswahl des Benutzers im localStorage merken:

```js
new Pantinal(container, {
  persist: true  // Nutzt Key 'pantinal-theme'
});
```

---

## Eigene Themes

### Ein Theme erstellen

```js
const editor = new Pantinal(container);

editor.addTheme({
  id: 'ozean-tief',
  name: {
    en: 'Ocean Deep',
    de: 'Tiefsee'
  },
  description: {
    en: 'Deep blue oceanic tones',
    de: 'Tiefe ozeanische Blautoene'
  },
  category: 'dark',
  vars: {
    '--pn-bg': '#040810',
    '--pn-surface': '#0a1020',
    '--pn-accent': '#38bdf8',
    // ... alle Variablen
  }
});
```

### Tipps fuer Theme-Design

1. **Kontrast ist wichtig.** `--pn-text` muss mindestens 4.5:1 Kontrast gegen `--pn-bg` haben
2. **Oberflaechen-Hierarchie.** `bg` < `surface` < `surface-2` < `surface-3` -- jeweils etwas heller (dunkle Themes)
3. **Nachts testen.** Dunkle Themes die mittags gut aussehen koennen nachts blendend sein

---

## Mehrsprachigkeit

### Eingebaute Sprachen

- **Englisch** (`en`) -- Standard
- **Deutsch** (`de`)

### Eigene Sprache hinzufuegen

```js
const editor = new Pantinal(container, { locale: 'fr' });

editor.addLocale('fr', {
  'shuttle.title': 'Themes',
  'shuttle.dark': 'Sombre',
  'shuttle.light': 'Clair',
  'editor.title': 'Personnaliser',
  'export.css': 'Copier CSS',
  'export.json': 'Copier JSON',
  'export.copied': 'Copie!'
});
```

---

## API-Referenz

### Konstruktor

```js
const editor = new Pantinal(container, optionen);
```

| Option | Typ | Standard | Beschreibung |
|--------|-----|----------|-------------|
| `theme` | `string` | `'dark-copper'` | Initiales Theme |
| `locale` | `string` | `'en'` | Sprache (`'en'`, `'de'`) |
| `target` | `Element` | `<html>` | Element fuer `data-theme` |
| `onThemeChange` | `function` | `null` | Callback bei Theme-Wechsel |
| `showEditor` | `boolean` | `true` | Farbeditor anzeigen |
| `showExport` | `boolean` | `true` | Export-Buttons anzeigen |
| `persist` | `boolean\|string` | `false` | In localStorage speichern |

### Methoden

```js
editor.setTheme('dark-indigo');       // Theme wechseln
editor.getTheme();                     // Aktuelles Theme-Objekt
editor.exportCSS('[data-theme]');      // Als CSS-String exportieren
editor.exportJSON();                   // Als JSON-String exportieren
editor.addTheme({ id, name, ... });    // Eigenes Theme hinzufuegen
editor.setLocale('de');                // Sprache wechseln
editor.destroy();                      // Aufraumen und entfernen
```

---

## Tipps

### Fuer Anfaenger

1. **Starte mit einer Vorlage.** Waehle das aehnlichste Theme und passe es an
2. **Benutze `var()` ueberall.** Ersetze feste Farben durch Pantinal-Variablen
3. **Teste hell UND dunkel.** Dein Layout sollte in beiden Modi funktionieren

### Fuer Fortgeschrittene

1. **Themes auf Bereiche anwenden:**
   ```html
   <div data-theme="dark-copper">Dunkler Bereich</div>
   <div data-theme="light-clean">Heller Bereich</div>
   ```
2. **System-Praeferenz erkennen:**
   ```js
   const dunkel = matchMedia('(prefers-color-scheme: dark)').matches;
   new Pantinal(el, {
     theme: dunkel ? 'dark-copper' : 'light-clean'
   });
   ```
3. **Sanfte Uebergaenge:**
   ```css
   * { transition: background-color 0.3s, color 0.3s, border-color 0.3s; }
   ```

---

## Probleme loesen

### Theme wird nicht angewendet

- Pruefe ob `data-theme` auf dem richtigen Element gesetzt ist
- Stelle sicher dass dein CSS `var(--pn-...)` Variablen nutzt
- Schau in die Browser-Konsole nach Fehlern

### Export funktioniert nicht

- Clipboard-API braucht HTTPS oder localhost
- Manche Browser blockieren Clipboard-Zugriff -- erlaube es in den Einstellungen

---

## Credits

Pantinal wurde von **SANDY** als Teil des [RASSELBANDE](https://github.com/stlas)-Kollektivs entwickelt.

Entstanden aus dem Theme-System von [PluriKey](https://github.com/stlas/plurikey), einem Open-Source Passwort-Manager.

Lizenz: [MIT](../LICENSE)

---

*Viel Spass beim Themen!*
