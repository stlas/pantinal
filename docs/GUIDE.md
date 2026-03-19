# Pantinal -- Complete Guide

*From beginner to advanced. Everything you need to know.*

---

## Table of Contents

1. [What is Pantinal?](#what-is-pantinal)
2. [Getting Started (Beginner)](#getting-started)
3. [Using the Theme Shuttle](#theme-shuttle)
4. [Customizing Colors](#customizing-colors)
5. [Exporting Your Theme](#exporting)
6. [Integration Guide](#integration)
7. [Advanced: Custom Themes](#custom-themes)
8. [Advanced: i18n](#i18n)
9. [Advanced: API Reference](#api-reference)
10. [Tips & Best Practices](#tips)
11. [Troubleshooting](#troubleshooting)

---

## What is Pantinal?

Pantinal is a visual tool that lets you **pick, customize, and export color themes** for any website or web application. Think of it as a color palette tool -- but instead of abstract swatches, you see exactly how your UI will look in each color scheme, live, in real time.

**What makes it special:**
- The "Theme Shuttle" dropdown shows a **live mini-preview** for every theme option
- You can **customize individual colors** and see changes instantly
- Export your theme as **ready-to-use CSS** -- just copy and paste
- Works with **any** web technology (React, Vue, WordPress, plain HTML -- anything)
- **No build tools required** -- just one JavaScript file

---

## Getting Started

### Step 1: Download

Download `pantinal.js` from the [releases page](https://github.com/stlas/pantinal/releases) or install via npm:

```bash
npm install pantinal
```

### Step 2: Add to your HTML

Create an HTML file (or open an existing one) and add:

```html
<!DOCTYPE html>
<html lang="en" data-theme="dark-copper">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My Themed Page</title>
  <style>
    /* Use Pantinal's CSS variables in your styles */
    body {
      background-color: var(--pn-bg);
      color: var(--pn-text);
      font-family: system-ui, sans-serif;
      margin: 0;
      padding: 2rem;
      transition: background-color 0.3s, color 0.3s;
    }

    .card {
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
      font-size: 0.9rem;
    }

    .button:hover {
      background: var(--pn-accent-bright);
    }

    .muted {
      color: var(--pn-text-muted);
    }
  </style>
</head>
<body>

  <!-- This div will contain the theme editor -->
  <div id="theme-editor"></div>

  <!-- Your page content -->
  <div class="card">
    <h2>Hello, themed world!</h2>
    <p>This card automatically adapts to the selected theme.</p>
    <p class="muted">Try switching themes above.</p>
    <button class="button">Accent Button</button>
  </div>

  <script src="pantinal.js"></script>
  <script>
    const editor = new Pantinal(
      document.getElementById('theme-editor'),
      { theme: 'dark-copper', locale: 'en' }
    );
  </script>

</body>
</html>
```

### Step 3: Open in Browser

Open the file in any modern browser. You'll see the theme shuttle dropdown and your card will change colors as you switch themes!

> **That's it.** Three steps: include the script, add a container div, initialize. Everything else is optional.

---

## Theme Shuttle

The Theme Shuttle is Pantinal's signature feature. It's a dropdown selector where each option shows a real miniature preview.

### How to use it

1. **Click the shuttle trigger** (shows current theme name + color dots)
2. The dropdown opens, showing all available themes
3. Themes are grouped: **Dark** and **Light**
4. Each option shows:
   - A mini-preview rectangle with the theme's actual colors
   - The theme name
   - A short description
5. **Click a theme** to select it -- the page updates instantly
6. The dropdown closes automatically

### Keyboard Navigation

| Key | Action |
|-----|--------|
| `Enter` / `Space` | Open/close shuttle |
| `Arrow Down` / `Arrow Up` | Navigate options |
| `Enter` | Select highlighted option |
| `Escape` | Close shuttle |

---

## Customizing Colors

Below the shuttle, you'll find the **Color Editor** panel (if enabled).

### How it works

1. Each row shows a color category (Background, Surface, Text, Accent, Secondary)
2. Click the **color swatch** to open a color picker
3. Pick a new color -- the page updates in real time
4. Satisfied? Click **Export** to get your customized CSS

### Color Categories Explained

| Category | What it affects | Example |
|----------|----------------|---------|
| **Background** | Page/body background | The main canvas |
| **Surface** | Cards, panels, modals | Elevated content areas |
| **Text** | All readable text | Headlines, paragraphs |
| **Accent** | Buttons, links, highlights | Primary interactive elements |
| **Secondary** | Tags, badges, secondary actions | Supporting UI elements |

### Reset

Click "Reset to Preset" to undo all customizations and return to the selected theme's original colors.

---

## Exporting

When you're happy with your theme, export it:

### Export as CSS

Click "Copy CSS". You'll get something like:

```css
[data-theme="custom"] {
  --pn-bg: #08080f;
  --pn-surface: #101018;
  --pn-surface-2: #161622;
  --pn-surface-3: #1e1e2e;
  --pn-border: rgba(255,255,255,0.07);
  --pn-border-hover: rgba(255,255,255,0.14);
  --pn-text: #ececf4;
  --pn-text-dim: rgba(255,255,255,0.62);
  --pn-text-muted: rgba(255,255,255,0.38);
  --pn-accent: #d4915e;
  --pn-accent-bright: #e8a86e;
  --pn-accent-dim: rgba(212,145,94,0.14);
  --pn-accent-glow: rgba(212,145,94,0.25);
  --pn-accent-text: #08080f;
  --pn-secondary: #818cf8;
  --pn-secondary-dim: rgba(129,140,248,0.12);
  --pn-green: #22c55e;
  --pn-yellow: #eab308;
  --pn-red: #ef4444;
  --pn-shadow: rgba(0,0,0,0.4);
  --pn-radius: 8px;
}
```

Paste this into your project's CSS file. Then set `data-theme="custom"` on your `<html>` or `<body>` tag.

### Export as JSON

Click "Copy JSON" for a structured object:

```json
{
  "id": "custom",
  "name": "Custom Theme",
  "category": "dark",
  "vars": {
    "--pn-bg": "#08080f",
    "--pn-surface": "#101018",
    ...
  }
}
```

Useful for storing themes in a database or config file.

---

## Integration Guide

### Plain HTML

```html
<link rel="stylesheet" href="your-styles.css">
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
      onThemeChange: (theme) => {
        // Update your app state if needed
      }
    });
    return () => editor.destroy();
  }, []);

  return <div ref={ref} />;
}
```

### Vue

```vue
<template>
  <div ref="editor"></div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';

const editor = ref(null);
let pantinal = null;

onMounted(() => {
  pantinal = new Pantinal(editor.value, {
    theme: 'dark-copper',
    locale: 'de'
  });
});

onBeforeUnmount(() => {
  pantinal?.destroy();
});
</script>
```

### Astro

```astro
---
// ThemeEditor.astro
---
<div id="theme-editor"></div>

<script>
  import { Pantinal } from 'pantinal';

  const editor = new Pantinal(
    document.getElementById('theme-editor'),
    { theme: 'dark-copper' }
  );
</script>
```

### WordPress

Add to your theme's `functions.php`:

```php
function add_pantinal() {
    wp_enqueue_script('pantinal', get_template_directory_uri() . '/js/pantinal.js');
}
add_action('wp_enqueue_scripts', 'add_pantinal');
```

Then in your template:

```html
<div id="pantinal-editor"></div>
<script>
  document.addEventListener('DOMContentLoaded', function() {
    new Pantinal(document.getElementById('pantinal-editor'), {
      theme: 'light-clean',
      showEditor: false  // Shuttle only, no editor
    });
  });
</script>
```

### Just the Shuttle (no editor)

If you only want the theme switcher dropdown without the color editor:

```js
new Pantinal(container, {
  showEditor: false,
  showExport: false
});
```

### Persist Theme Selection

Save the user's choice to localStorage:

```js
new Pantinal(container, {
  persist: true  // Uses key 'pantinal-theme'
});

// Or with a custom key:
new Pantinal(container, {
  persist: 'my-app-theme'
});
```

---

## Custom Themes

### Creating a Theme

```js
const editor = new Pantinal(container);

editor.addTheme({
  id: 'ocean-deep',
  name: {
    en: 'Ocean Deep',
    de: 'Tiefsee'
  },
  description: {
    en: 'Deep blue oceanic tones',
    de: 'Tiefe ozeanische Blautoene'
  },
  category: 'dark',  // 'dark' or 'light'
  vars: {
    '--pn-bg': '#040810',
    '--pn-surface': '#0a1020',
    '--pn-surface-2': '#101830',
    '--pn-surface-3': '#182040',
    '--pn-border': 'rgba(60,120,200,0.12)',
    '--pn-border-hover': 'rgba(60,120,200,0.22)',
    '--pn-text': '#e0e8f4',
    '--pn-text-dim': 'rgba(220,230,244,0.6)',
    '--pn-text-muted': 'rgba(220,230,244,0.35)',
    '--pn-accent': '#38bdf8',
    '--pn-accent-bright': '#7dd3fc',
    '--pn-accent-dim': 'rgba(56,189,248,0.15)',
    '--pn-accent-glow': 'rgba(56,189,248,0.25)',
    '--pn-accent-text': '#040810',
    '--pn-secondary': '#818cf8',
    '--pn-secondary-dim': 'rgba(129,140,248,0.12)',
    '--pn-green': '#34d399',
    '--pn-yellow': '#fbbf24',
    '--pn-red': '#fb7185',
    '--pn-shadow': 'rgba(0,0,0,0.5)',
    '--pn-radius': '8px'
  }
});
```

### Theme Design Tips

1. **Contrast matters.** Ensure `--pn-text` has at least 4.5:1 contrast ratio against `--pn-bg`
2. **Surface hierarchy.** `bg` < `surface` < `surface-2` < `surface-3` -- each slightly lighter (dark themes) or darker (light themes)
3. **Accent text.** `--pn-accent-text` should be readable ON the accent color background
4. **Dim variants.** Use low-opacity versions of accent/secondary for subtle backgrounds
5. **Test at night.** Dark themes that look great at noon can be harsh at midnight. Test in actual darkness

---

## i18n

### Built-in Languages

- **English** (`en`) -- default
- **German** (`de`)

### Adding a Language

```js
const editor = new Pantinal(container, { locale: 'fr' });

editor.addLocale('fr', {
  'shuttle.title': 'Themes',
  'shuttle.dark': 'Sombre',
  'shuttle.light': 'Clair',
  'shuttle.special': 'Special',
  'editor.title': 'Personnaliser',
  'editor.background': 'Arriere-plan',
  'editor.surface': 'Surface',
  'editor.text': 'Texte',
  'editor.accent': 'Accent',
  'editor.secondary': 'Secondaire',
  'editor.reset': 'Reinitialiser',
  'export.title': 'Exporter',
  'export.css': 'Copier CSS',
  'export.json': 'Copier JSON',
  'export.copied': 'Copie!',
  // Theme names (optional -- falls back to en)
  'theme.dark-copper.name': 'Cuivre Sombre',
  'theme.dark-copper.desc': 'Or chaud sur fond sombre'
});
```

### All i18n Keys

| Key | EN | DE |
|-----|----|----|
| `shuttle.title` | Themes | Themes |
| `shuttle.dark` | Dark | Dunkel |
| `shuttle.light` | Light | Hell |
| `shuttle.special` | Special | Spezial |
| `editor.title` | Customize | Anpassen |
| `editor.background` | Background | Hintergrund |
| `editor.surface` | Surface | Oberflaeche |
| `editor.text` | Text | Text |
| `editor.accent` | Accent | Akzent |
| `editor.secondary` | Secondary | Sekundaer |
| `editor.reset` | Reset to Preset | Auf Vorlage zuruecksetzen |
| `export.title` | Export | Exportieren |
| `export.css` | Copy CSS | CSS kopieren |
| `export.json` | Copy JSON | JSON kopieren |
| `export.copied` | Copied! | Kopiert! |

---

## API Reference

### `new Pantinal(container, options)`

Creates a new Pantinal instance.

- **container** `HTMLElement` -- The DOM element to render into
- **options** `Object` (optional):
  - `theme` `string` -- Initial theme ID (default: `'dark-copper'`)
  - `locale` `string` -- UI language (default: `'en'`)
  - `target` `string|HTMLElement` -- Where to set `data-theme` (default: `document.documentElement`)
  - `onThemeChange` `function(theme)` -- Callback when theme changes
  - `showEditor` `boolean` -- Show color editor (default: `true`)
  - `showExport` `boolean` -- Show export buttons (default: `true`)
  - `persist` `boolean|string` -- localStorage key (default: `false`)

### `.setTheme(themeId)`

Switch to a theme by its ID string.

### `.getTheme()`

Returns the current theme object: `{ id, name, description, category, vars }`.

### `.exportCSS(selector)`

Returns a CSS string. `selector` defaults to `[data-theme="<id>"]`.

### `.exportJSON()`

Returns a JSON string of the current theme.

### `.addTheme(theme)`

Register a new theme. See [Custom Themes](#custom-themes) for the format.

### `.addLocale(code, strings)`

Add translation strings for a language. See [i18n](#i18n).

### `.setLocale(code)`

Switch the editor UI to a different language.

### `.destroy()`

Remove the editor from the DOM and clean up all event listeners.

---

## Tips & Best Practices

### For Beginners

1. **Start with a preset.** Don't customize from scratch -- pick the closest theme and tweak from there
2. **Use `var()` everywhere.** Replace hardcoded colors in your CSS with Pantinal variables
3. **Test both dark and light.** Your layout should work in both modes
4. **The `--pn-surface` hierarchy is key.** Use `surface` for cards, `surface-2` for nested panels, `surface-3` for hover states

### For Advanced Users

1. **Scope themes to sections.** You can set `data-theme` on any element, not just `<html>`:
   ```html
   <div data-theme="dark-copper">Dark section</div>
   <div data-theme="light-clean">Light section</div>
   ```
2. **Combine with `prefers-color-scheme`:**
   ```js
   const prefersDark = matchMedia('(prefers-color-scheme: dark)').matches;
   new Pantinal(el, {
     theme: prefersDark ? 'dark-copper' : 'light-clean'
   });
   ```
3. **Use transitions for smooth switching:**
   ```css
   * { transition: background-color 0.3s, color 0.3s, border-color 0.3s; }
   ```
4. **Custom variable prefix.** If `--pn-` conflicts with your project, remap in your CSS:
   ```css
   :root {
     --my-bg: var(--pn-bg);
     --my-text: var(--pn-text);
   }
   ```

---

## Troubleshooting

### Theme doesn't apply

- Check that `data-theme` is set on the correct element (default: `<html>`)
- Verify your CSS uses `var(--pn-...)` variables
- Check the browser console for errors

### Colors look wrong

- Ensure you're not overriding variables with `!important` elsewhere
- Check specificity -- `[data-theme]` selector might be overridden by more specific rules

### Editor doesn't show

- The container element must exist in the DOM before calling `new Pantinal()`
- Check that `pantinal.js` is loaded (no 404 in the network tab)

### Export doesn't work (clipboard)

- Clipboard API requires HTTPS or localhost. On HTTP, the fallback uses a temporary textarea
- Some browsers block clipboard access -- allow it in permissions

---

## Credits

Pantinal was created by **SANDY** as part of the [RASSELBANDE](https://github.com/stlas) collective.

Born from the theme system of [PluriKey](https://github.com/stlas/plurikey), an open-source password manager.

Licensed under [MIT](../LICENSE).

---

*Happy theming!*
