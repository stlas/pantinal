/**
 * Pantinal - Universal CSS Theme Editor
 *
 * A zero-dependency, self-contained theme editor with live mini-previews,
 * visual color customization, and export functionality.
 *
 * Features:
 * - "Theme Shuttle" dropdown with miniature previews of each theme
 * - Visual color editor with live preview
 * - Export as CSS custom properties or JSON
 * - Built-in i18n support (en, de)
 * - 8 built-in themes derived from PluriKey work
 * - Pure vanilla JS, no build step needed
 * - Works via CSS Custom Properties with --pn- prefix
 *
 * @version 1.0.0
 * @license MIT
 */
(function (root, factory) {
  // Universal module definition: supports ES modules, CommonJS, and globals
  if (typeof define === 'function' && define.amd) {
    define([], factory);
  } else if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.Pantinal = factory();
  }
}(typeof globalThis !== 'undefined' ? globalThis : typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // ---------------------------------------------------------------------------
  // Constants
  // ---------------------------------------------------------------------------

  const VERSION = '1.0.0';
  const PREFIX = '--pn-';
  const ANIM_DURATION = 180;
  const ANIM_EASING = 'cubic-bezier(0.4, 0, 0.2, 1)';

  // CSS variable names (without prefix) in the order they appear in themes
  const CSS_VARS = [
    'bg', 'surface', 'surface-2', 'surface-3',
    'border', 'border-hover',
    'text', 'text-dim', 'text-muted',
    'accent', 'accent-bright', 'accent-dim', 'accent-glow', 'accent-text',
    'secondary', 'secondary-dim',
    'green', 'yellow', 'red',
    'shadow', 'radius'
  ];

  // Editable color groups shown in the color editor
  const EDITABLE_GROUPS = [
    { key: 'bg',        vars: ['bg'] },
    { key: 'surface',   vars: ['surface', 'surface-2', 'surface-3'] },
    { key: 'text',      vars: ['text', 'text-dim', 'text-muted'] },
    { key: 'accent',    vars: ['accent', 'accent-bright', 'accent-dim', 'accent-glow', 'accent-text'] },
    { key: 'secondary', vars: ['secondary', 'secondary-dim'] },
  ];


  // ---------------------------------------------------------------------------
  // i18n Strings
  // ---------------------------------------------------------------------------

  const I18N = {
    en: {
      'shuttle.title':       'Theme',
      'shuttle.dark':        'Dark Themes',
      'shuttle.light':       'Light Themes',
      'shuttle.special':     'Special',
      'editor.customize':    'Customize',
      'editor.export':       'Export',
      'editor.reset':        'Reset to Preset',
      'editor.colors':       'Colors',
      'editor.bg':           'Background',
      'editor.surface':      'Surface',
      'editor.text':         'Text',
      'editor.accent':       'Accent',
      'editor.secondary':    'Secondary',
      'export.css':          'Copy CSS',
      'export.json':         'Copy JSON',
      'export.copied':       'Copied!',
      'export.title':        'Export Theme',
    },
    de: {
      'shuttle.title':       'Theme',
      'shuttle.dark':        'Dunkle Themes',
      'shuttle.light':       'Helle Themes',
      'shuttle.special':     'Spezial',
      'editor.customize':    'Anpassen',
      'editor.export':       'Exportieren',
      'editor.reset':        'Auf Vorlage zurücksetzen',
      'editor.colors':       'Farben',
      'editor.bg':           'Hintergrund',
      'editor.surface':      'Oberfläche',
      'editor.text':         'Text',
      'editor.accent':       'Akzent',
      'editor.secondary':    'Sekundär',
      'export.css':          'CSS kopieren',
      'export.json':         'JSON kopieren',
      'export.copied':       'Kopiert!',
      'export.title':        'Theme exportieren',
    },
  };


  // ---------------------------------------------------------------------------
  // Built-in Theme Definitions
  // ---------------------------------------------------------------------------

  const BUILTIN_THEMES = [
    {
      id: 'dark-copper',
      name: 'Dark Copper',
      description: { en: 'Warm copper & gold accent', de: 'Warmer Kupfer- & Gold-Akzent' },
      category: 'dark',
      vars: {
        'bg':            '#08080f',
        'surface':       '#101018',
        'surface-2':     '#161622',
        'surface-3':     '#1e1e2e',
        'border':        'rgba(255,255,255,0.07)',
        'border-hover':  'rgba(255,255,255,0.14)',
        'text':          '#ececf4',
        'text-dim':      'rgba(255,255,255,0.62)',
        'text-muted':    'rgba(255,255,255,0.38)',
        'accent':        '#d4915e',
        'accent-bright': '#e8a86e',
        'accent-dim':    'rgba(212,145,94,0.14)',
        'accent-glow':   'rgba(212,145,94,0.25)',
        'accent-text':   '#08080f',
        'secondary':     '#818cf8',
        'secondary-dim': 'rgba(129,140,248,0.12)',
        'green':         '#22c55e',
        'yellow':        '#eab308',
        'red':           '#ef4444',
        'shadow':        'rgba(0,0,0,0.4)',
        'radius':        '8px',
      },
    },
    {
      id: 'dark-indigo',
      name: 'Dark Indigo',
      description: { en: 'Cool indigo & purple', de: 'Kühles Indigo & Violett' },
      category: 'dark',
      vars: {
        'bg':            '#07070e',
        'surface':       '#0e0e1a',
        'surface-2':     '#151525',
        'surface-3':     '#1b1b30',
        'border':        'rgba(130,140,255,0.09)',
        'border-hover':  'rgba(130,140,255,0.18)',
        'text':          '#e8e8f8',
        'text-dim':      'rgba(228,228,244,0.65)',
        'text-muted':    'rgba(228,228,244,0.4)',
        'accent':        '#818cf8',
        'accent-bright': '#a5b4fc',
        'accent-dim':    'rgba(129,140,248,0.14)',
        'accent-glow':   'rgba(129,140,248,0.2)',
        'accent-text':   '#07070e',
        'secondary':     '#c084fc',
        'secondary-dim': 'rgba(192,132,252,0.12)',
        'green':         '#34d399',
        'yellow':        '#fbbf24',
        'red':           '#f87171',
        'shadow':        'rgba(0,0,0,0.5)',
        'radius':        '8px',
      },
    },
    {
      id: 'dark-emerald',
      name: 'Dark Emerald',
      description: { en: 'Nature green tones', de: 'Natürliche Grüntöne' },
      category: 'dark',
      vars: {
        'bg':            '#060e0a',
        'surface':       '#0c1610',
        'surface-2':     '#121e17',
        'surface-3':     '#19271e',
        'border':        'rgba(100,220,160,0.09)',
        'border-hover':  'rgba(100,220,160,0.18)',
        'text':          '#e6f4ec',
        'text-dim':      'rgba(226,240,232,0.65)',
        'text-muted':    'rgba(226,240,232,0.4)',
        'accent':        '#34d399',
        'accent-bright': '#6ee7b7',
        'accent-dim':    'rgba(52,211,153,0.14)',
        'accent-glow':   'rgba(52,211,153,0.2)',
        'accent-text':   '#060e0a',
        'secondary':     '#2dd4bf',
        'secondary-dim': 'rgba(45,212,191,0.12)',
        'green':         '#4ade80',
        'yellow':        '#fbbf24',
        'red':           '#fb7185',
        'shadow':        'rgba(0,0,0,0.5)',
        'radius':        '8px',
      },
    },
    {
      id: 'dark-rose',
      name: 'Dark Rose',
      description: { en: 'Midnight pink & rose', de: 'Mitternachts-Rosa' },
      category: 'dark',
      vars: {
        'bg':            '#0c0810',
        'surface':       '#140e1a',
        'surface-2':     '#1c1424',
        'surface-3':     '#241c2e',
        'border':        'rgba(220,140,180,0.09)',
        'border-hover':  'rgba(220,140,180,0.18)',
        'text':          '#f4ecf2',
        'text-dim':      'rgba(240,232,238,0.65)',
        'text-muted':    'rgba(240,232,238,0.4)',
        'accent':        '#f472b6',
        'accent-bright': '#f9a8d4',
        'accent-dim':    'rgba(244,114,182,0.14)',
        'accent-glow':   'rgba(244,114,182,0.2)',
        'accent-text':   '#0c0810',
        'secondary':     '#c084fc',
        'secondary-dim': 'rgba(192,132,252,0.12)',
        'green':         '#4ade80',
        'yellow':        '#fbbf24',
        'red':           '#fb7185',
        'shadow':        'rgba(0,0,0,0.5)',
        'radius':        '8px',
      },
    },
    {
      id: 'glass',
      name: 'Glass',
      description: { en: 'Glassmorphism - translucent', de: 'Glasmorphismus - durchscheinend' },
      category: 'dark',
      vars: {
        'bg':            'rgba(12,12,20,0.85)',
        'surface':       'rgba(255,255,255,0.04)',
        'surface-2':     'rgba(255,255,255,0.07)',
        'surface-3':     'rgba(255,255,255,0.1)',
        'border':        'rgba(255,255,255,0.1)',
        'border-hover':  'rgba(255,255,255,0.2)',
        'text':          '#f0f0f8',
        'text-dim':      'rgba(255,255,255,0.68)',
        'text-muted':    'rgba(255,255,255,0.42)',
        'accent':        '#d4915e',
        'accent-bright': '#e8a86e',
        'accent-dim':    'rgba(212,145,94,0.18)',
        'accent-glow':   'rgba(212,145,94,0.3)',
        'accent-text':   '#08080f',
        'secondary':     '#a78bfa',
        'secondary-dim': 'rgba(167,139,250,0.15)',
        'green':         '#34d399',
        'yellow':        '#fbbf24',
        'red':           '#fb7185',
        'shadow':        'rgba(0,0,0,0.3)',
        'radius':        '8px',
      },
    },
    {
      id: 'light-clean',
      name: 'Light Clean',
      description: { en: 'White with copper accent', de: 'Weiß mit Kupfer-Akzent' },
      category: 'light',
      vars: {
        'bg':            '#f4f4f8',
        'surface':       '#ffffff',
        'surface-2':     '#ededf3',
        'surface-3':     '#e2e2ec',
        'border':        'rgba(0,0,0,0.07)',
        'border-hover':  'rgba(0,0,0,0.14)',
        'text':          '#1c1c2e',
        'text-dim':      'rgba(28,28,46,0.58)',
        'text-muted':    'rgba(28,28,46,0.32)',
        'accent':        '#b87333',
        'accent-bright': '#d4915e',
        'accent-dim':    'rgba(184,115,51,0.1)',
        'accent-glow':   'rgba(184,115,51,0.15)',
        'accent-text':   '#ffffff',
        'secondary':     '#4f46e5',
        'secondary-dim': 'rgba(79,70,229,0.08)',
        'green':         '#16a34a',
        'yellow':        '#ca8a04',
        'red':           '#dc2626',
        'shadow':        'rgba(0,0,0,0.06)',
        'radius':        '8px',
      },
    },
    {
      id: 'light-arctic',
      name: 'Light Arctic',
      description: { en: 'Cool blue tones', de: 'Kühle Blautöne' },
      category: 'light',
      vars: {
        'bg':            '#f0f4f8',
        'surface':       '#f8fafc',
        'surface-2':     '#e8eef4',
        'surface-3':     '#dce4ee',
        'border':        'rgba(30,60,110,0.08)',
        'border-hover':  'rgba(30,60,110,0.16)',
        'text':          '#0f172a',
        'text-dim':      'rgba(15,23,42,0.55)',
        'text-muted':    'rgba(15,23,42,0.32)',
        'accent':        '#3b82f6',
        'accent-bright': '#60a5fa',
        'accent-dim':    'rgba(59,130,246,0.1)',
        'accent-glow':   'rgba(59,130,246,0.15)',
        'accent-text':   '#ffffff',
        'secondary':     '#6366f1',
        'secondary-dim': 'rgba(99,102,241,0.08)',
        'green':         '#059669',
        'yellow':        '#d97706',
        'red':           '#dc2626',
        'shadow':        'rgba(0,0,0,0.06)',
        'radius':        '8px',
      },
    },
    {
      id: 'light-sand',
      name: 'Light Sand',
      description: { en: 'Warm beige tones', de: 'Warme Beigetöne' },
      category: 'light',
      vars: {
        'bg':            '#f8f4ef',
        'surface':       '#faf8f5',
        'surface-2':     '#f0ebe3',
        'surface-3':     '#e6ddd2',
        'border':        'rgba(120,80,30,0.08)',
        'border-hover':  'rgba(120,80,30,0.16)',
        'text':          '#2c2416',
        'text-dim':      'rgba(44,36,22,0.58)',
        'text-muted':    'rgba(44,36,22,0.32)',
        'accent':        '#b87333',
        'accent-bright': '#d4915e',
        'accent-dim':    'rgba(184,115,51,0.1)',
        'accent-glow':   'rgba(184,115,51,0.15)',
        'accent-text':   '#ffffff',
        'secondary':     '#92400e',
        'secondary-dim': 'rgba(146,64,14,0.08)',
        'green':         '#16a34a',
        'yellow':        '#ca8a04',
        'red':           '#dc2626',
        'shadow':        'rgba(0,0,0,0.06)',
        'radius':        '8px',
      },
    },
  ];


  // ---------------------------------------------------------------------------
  // Utility helpers
  // ---------------------------------------------------------------------------

  /**
   * Generate a unique ID for DOM elements scoped to an instance.
   * @param {string} base - Base name
   * @returns {string}
   */
  let _uid = 0;
  function uid(base) {
    return `pn-${base}-${++_uid}`;
  }

  /**
   * Create a DOM element with attributes and children.
   * @param {string} tag
   * @param {Object} attrs - Attribute key/value pairs. 'class' is applied via className.
   * @param {...(string|Node)} children
   * @returns {HTMLElement}
   */
  function el(tag, attrs, ...children) {
    const node = document.createElement(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (k === 'class') node.className = v;
        else if (k === 'style' && typeof v === 'object') Object.assign(node.style, v);
        else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2).toLowerCase(), v);
        else if (k === 'dataset' && typeof v === 'object') Object.assign(node.dataset, v);
        else node.setAttribute(k, v);
      }
    }
    for (const child of children) {
      if (child == null) continue;
      node.append(typeof child === 'string' ? document.createTextNode(child) : child);
    }
    return node;
  }

  /**
   * Attempt to parse a CSS color string into a hex value suitable for <input type="color">.
   * Falls back to #000000 if parsing fails.
   * @param {string} color
   * @returns {string} Hex color string (#rrggbb)
   */
  function toHex(color) {
    if (!color) return '#000000';

    // Already hex
    if (/^#[0-9a-fA-F]{6}$/.test(color)) return color.toLowerCase();
    if (/^#[0-9a-fA-F]{3}$/.test(color)) {
      const [, r, g, b] = color.match(/^#(.)(.)(.)$/);
      return `#${r}${r}${g}${g}${b}${b}`.toLowerCase();
    }

    // Use a temporary canvas to resolve any CSS color
    try {
      const ctx = document.createElement('canvas').getContext('2d');
      ctx.fillStyle = color;
      const resolved = ctx.fillStyle; // browser normalizes to #rrggbb or rgba()
      if (/^#[0-9a-fA-F]{6}$/.test(resolved)) return resolved.toLowerCase();

      // Parse rgb/rgba
      const m = resolved.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
      if (m) {
        const hex = (n) => parseInt(n, 10).toString(16).padStart(2, '0');
        return `#${hex(m[1])}${hex(m[2])}${hex(m[3])}`;
      }
    } catch (_) { /* ignore */ }

    return '#000000';
  }

  /**
   * Deep clone a plain object (JSON-safe).
   * @param {Object} obj
   * @returns {Object}
   */
  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  /**
   * Copy text to clipboard with fallback for older browsers.
   * @param {string} text
   * @returns {Promise<void>}
   */
  async function copyToClipboard(text) {
    if (navigator.clipboard?.writeText) {
      return navigator.clipboard.writeText(text);
    }
    // Fallback
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;opacity:0;left:-9999px';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  }


  // ---------------------------------------------------------------------------
  // Injected Styles (self-contained, scoped via .pn-root)
  // ---------------------------------------------------------------------------

  const STYLES = `
/* ===== Pantinal Theme Editor - Self-contained Styles ===== */

.pn-root {
  --pn-ui-font: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  --pn-ui-radius: 8px;
  --pn-ui-anim: ${ANIM_DURATION}ms ${ANIM_EASING};
  font-family: var(--pn-ui-font);
  font-size: 13px;
  line-height: 1.5;
  color: var(${PREFIX}text);
  position: relative;
  width: 100%;
  box-sizing: border-box;
}

.pn-root *, .pn-root *::before, .pn-root *::after {
  box-sizing: border-box;
}

/* --- Shuttle Trigger Button --- */
.pn-shuttle-trigger {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 10px 14px;
  background: var(${PREFIX}surface);
  border: 1px solid var(${PREFIX}border);
  border-radius: var(--pn-ui-radius);
  cursor: pointer;
  transition: border-color var(--pn-ui-anim), box-shadow var(--pn-ui-anim);
  color: var(${PREFIX}text);
  font-family: inherit;
  font-size: 13px;
  text-align: left;
  outline: none;
}

.pn-shuttle-trigger:hover,
.pn-shuttle-trigger:focus-visible {
  border-color: var(${PREFIX}border-hover);
  box-shadow: 0 0 0 2px var(${PREFIX}accent-dim);
}

.pn-shuttle-trigger[aria-expanded="true"] {
  border-color: var(${PREFIX}accent);
  box-shadow: 0 0 0 2px var(${PREFIX}accent-dim);
}

.pn-shuttle-swatches {
  display: flex;
  gap: 3px;
  flex-shrink: 0;
}

.pn-shuttle-swatch {
  width: 16px;
  height: 16px;
  border-radius: 3px;
  border: 1px solid var(${PREFIX}border);
}

.pn-shuttle-label {
  flex: 1;
  font-weight: 500;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.pn-shuttle-chevron {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  transition: transform var(--pn-ui-anim);
  opacity: 0.5;
}

.pn-shuttle-trigger[aria-expanded="true"] .pn-shuttle-chevron {
  transform: rotate(180deg);
}

/* --- Shuttle Dropdown Panel --- */
.pn-shuttle-panel {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  z-index: 100;
  margin-top: 4px;
  background: var(${PREFIX}surface);
  border: 1px solid var(${PREFIX}border);
  border-radius: var(--pn-ui-radius);
  box-shadow: 0 8px 32px var(${PREFIX}shadow);
  overflow: hidden;
  opacity: 0;
  transform: translateY(-8px) scaleY(0.96);
  transform-origin: top center;
  pointer-events: none;
  transition: opacity var(--pn-ui-anim), transform var(--pn-ui-anim);
  max-height: 380px;
  overflow-y: auto;
}

.pn-shuttle-panel.pn-open {
  opacity: 1;
  transform: translateY(0) scaleY(1);
  pointer-events: auto;
}

.pn-shuttle-group-label {
  display: block;
  padding: 8px 14px 4px;
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(${PREFIX}text-muted);
  user-select: none;
}

.pn-shuttle-option {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 14px;
  cursor: pointer;
  transition: background var(--pn-ui-anim);
  border: none;
  background: none;
  width: 100%;
  text-align: left;
  color: var(${PREFIX}text);
  font-family: inherit;
  font-size: 13px;
  outline: none;
}

.pn-shuttle-option:hover,
.pn-shuttle-option:focus-visible {
  background: var(${PREFIX}surface-2);
}

.pn-shuttle-option.pn-active {
  background: var(${PREFIX}accent-dim);
}

/* Mini preview rectangle */
.pn-mini-preview {
  width: 48px;
  height: 30px;
  border-radius: 4px;
  flex-shrink: 0;
  overflow: hidden;
  position: relative;
  border: 1px solid var(${PREFIX}border);
}

.pn-mini-preview-bg {
  position: absolute;
  inset: 0;
}

.pn-mini-preview-surface {
  position: absolute;
  top: 4px;
  left: 4px;
  right: 4px;
  bottom: 4px;
  border-radius: 2px;
}

.pn-mini-preview-accent {
  position: absolute;
  bottom: 6px;
  left: 6px;
  width: 14px;
  height: 4px;
  border-radius: 2px;
}

.pn-mini-preview-text {
  position: absolute;
  top: 7px;
  left: 6px;
  width: 20px;
  height: 2px;
  border-radius: 1px;
  opacity: 0.6;
}

.pn-shuttle-option-info {
  flex: 1;
  min-width: 0;
}

.pn-shuttle-option-name {
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.pn-shuttle-option-desc {
  font-size: 11px;
  color: var(${PREFIX}text-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.pn-shuttle-check {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  color: var(${PREFIX}accent);
  opacity: 0;
  transition: opacity var(--pn-ui-anim);
}

.pn-shuttle-option.pn-active .pn-shuttle-check {
  opacity: 1;
}

/* --- Tabs (Customize / Export) --- */
.pn-tabs {
  display: flex;
  gap: 2px;
  margin-top: 12px;
  padding: 3px;
  background: var(${PREFIX}surface);
  border-radius: var(--pn-ui-radius);
  border: 1px solid var(${PREFIX}border);
}

.pn-tab {
  flex: 1;
  padding: 7px 12px;
  border: none;
  border-radius: calc(var(--pn-ui-radius) - 2px);
  background: transparent;
  color: var(${PREFIX}text-dim);
  font-family: inherit;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: all var(--pn-ui-anim);
  outline: none;
}

.pn-tab:hover {
  color: var(${PREFIX}text);
  background: var(${PREFIX}surface-2);
}

.pn-tab.pn-active {
  background: var(${PREFIX}accent-dim);
  color: var(${PREFIX}accent);
}

/* --- Tab Panels --- */
.pn-tab-panel {
  display: none;
  margin-top: 8px;
}

.pn-tab-panel.pn-visible {
  display: block;
}

/* --- Color Editor --- */
.pn-color-group {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 0;
  border-bottom: 1px solid var(${PREFIX}border);
}

.pn-color-group:last-child {
  border-bottom: none;
}

.pn-color-label {
  width: 90px;
  flex-shrink: 0;
  font-size: 12px;
  font-weight: 500;
  color: var(${PREFIX}text-dim);
}

.pn-color-input-wrap {
  position: relative;
  width: 32px;
  height: 32px;
  flex-shrink: 0;
}

.pn-color-input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 2px solid var(${PREFIX}border);
  border-radius: 6px;
  cursor: pointer;
  padding: 0;
  background: none;
  -webkit-appearance: none;
  appearance: none;
}

.pn-color-input::-webkit-color-swatch-wrapper {
  padding: 0;
}

.pn-color-input::-webkit-color-swatch {
  border: none;
  border-radius: 4px;
}

.pn-color-input::-moz-color-swatch {
  border: none;
  border-radius: 4px;
}

.pn-color-input:hover,
.pn-color-input:focus-visible {
  border-color: var(${PREFIX}accent);
}

.pn-color-hex {
  flex: 1;
  min-width: 0;
  padding: 5px 8px;
  border: 1px solid var(${PREFIX}border);
  border-radius: 5px;
  background: var(${PREFIX}surface-2);
  color: var(${PREFIX}text);
  font-family: 'SF Mono', 'Fira Code', 'Consolas', monospace;
  font-size: 11px;
  outline: none;
  transition: border-color var(--pn-ui-anim);
}

.pn-color-hex:focus {
  border-color: var(${PREFIX}accent);
}

.pn-reset-btn {
  display: block;
  width: 100%;
  margin-top: 10px;
  padding: 8px 14px;
  background: var(${PREFIX}surface-2);
  border: 1px solid var(${PREFIX}border);
  border-radius: var(--pn-ui-radius);
  color: var(${PREFIX}text-dim);
  font-family: inherit;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: all var(--pn-ui-anim);
  outline: none;
}

.pn-reset-btn:hover {
  background: var(${PREFIX}surface-3);
  color: var(${PREFIX}text);
  border-color: var(${PREFIX}border-hover);
}

/* --- Export Panel --- */
.pn-export-area {
  width: 100%;
  min-height: 120px;
  max-height: 200px;
  padding: 10px;
  background: var(${PREFIX}surface-2);
  border: 1px solid var(${PREFIX}border);
  border-radius: var(--pn-ui-radius);
  color: var(${PREFIX}text);
  font-family: 'SF Mono', 'Fira Code', 'Consolas', monospace;
  font-size: 11px;
  line-height: 1.6;
  resize: vertical;
  outline: none;
  transition: border-color var(--pn-ui-anim);
}

.pn-export-area:focus {
  border-color: var(${PREFIX}accent);
}

.pn-export-btns {
  display: flex;
  gap: 6px;
  margin-top: 8px;
}

.pn-export-btn {
  flex: 1;
  padding: 8px 14px;
  border: 1px solid var(${PREFIX}border);
  border-radius: var(--pn-ui-radius);
  background: var(${PREFIX}surface);
  color: var(${PREFIX}text);
  font-family: inherit;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: all var(--pn-ui-anim);
  outline: none;
}

.pn-export-btn:hover {
  border-color: var(${PREFIX}accent);
  background: var(${PREFIX}accent-dim);
  color: var(${PREFIX}accent);
}

.pn-export-btn.pn-primary {
  background: var(${PREFIX}accent);
  color: var(${PREFIX}accent-text);
  border-color: var(${PREFIX}accent);
}

.pn-export-btn.pn-primary:hover {
  background: var(${PREFIX}accent-bright);
}

.pn-copied-flash {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  padding: 6px 16px;
  background: var(${PREFIX}accent);
  color: var(${PREFIX}accent-text);
  border-radius: var(--pn-ui-radius);
  font-size: 12px;
  font-weight: 600;
  pointer-events: none;
  opacity: 0;
  transition: opacity 200ms ease;
  z-index: 200;
}

.pn-copied-flash.pn-show {
  opacity: 1;
}

/* --- Scrollbar Styling --- */
.pn-shuttle-panel::-webkit-scrollbar {
  width: 6px;
}
.pn-shuttle-panel::-webkit-scrollbar-track {
  background: transparent;
}
.pn-shuttle-panel::-webkit-scrollbar-thumb {
  background: var(${PREFIX}border);
  border-radius: 3px;
}
.pn-shuttle-panel::-webkit-scrollbar-thumb:hover {
  background: var(${PREFIX}border-hover);
}

/* --- Section Header --- */
.pn-section-header {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 4px;
  padding-bottom: 4px;
}

.pn-section-title {
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(${PREFIX}text-muted);
}
`;


  // ---------------------------------------------------------------------------
  // SVG Icons (inline, no external files)
  // ---------------------------------------------------------------------------

  const ICONS = {
    chevron: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6l4 4 4-4"/></svg>`,
    check: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8.5l3.5 3.5 6.5-7"/></svg>`,
  };


  // ---------------------------------------------------------------------------
  // Pantinal Class
  // ---------------------------------------------------------------------------

  class Pantinal {
    /**
     * Create a new Pantinal instance.
     *
     * @param {HTMLElement} container - DOM element to render into
     * @param {Object} [options={}] - Configuration options
     * @param {string} [options.locale='en'] - Language code ('en' or 'de')
     * @param {string} [options.theme='dark-copper'] - Initial theme ID
     * @param {Function} [options.onThemeChange] - Callback(themeObject) when theme changes
     * @param {HTMLElement} [options.previewComponent] - External element to apply theme vars to
     */
    constructor(container, options = {}) {
      if (!container || !(container instanceof HTMLElement)) {
        throw new Error('Pantinal: container must be a valid DOM element');
      }

      this._container = container;
      this._options = {
        locale: options.locale || 'en',
        theme: options.theme || 'dark-copper',
        onThemeChange: typeof options.onThemeChange === 'function' ? options.onThemeChange : null,
        previewComponent: options.previewComponent || null,
      };

      // Theme registry: built-in + user-added
      this._themes = new Map();
      for (const t of BUILTIN_THEMES) {
        this._themes.set(t.id, deepClone(t));
      }

      // Current state
      this._currentThemeId = null;
      this._currentVars = {};       // Active CSS variable values (may be customized)
      this._isCustomized = false;   // True if user modified colors from preset
      this._locale = this._options.locale;
      this._shuttleOpen = false;
      this._activeTab = 'customize'; // 'customize' | 'export'
      this._exportFormat = 'css';    // 'css' | 'json'

      // DOM references
      this._root = null;
      this._styleEl = null;
      this._triggerEl = null;
      this._panelEl = null;
      this._tabPanels = {};
      this._colorInputs = {};
      this._exportArea = null;
      this._copiedFlash = null;

      // Bound handlers for cleanup
      this._onDocClick = this._handleDocumentClick.bind(this);
      this._onKeydown = this._handleKeydown.bind(this);

      // Initialize
      this._injectStyles();
      this._render();
      this.setTheme(this._options.theme);

      // Global listeners
      document.addEventListener('click', this._onDocClick, true);
      document.addEventListener('keydown', this._onKeydown, true);
    }

    // -----------------------------------------------------------------------
    // Public API
    // -----------------------------------------------------------------------

    /**
     * Apply a theme by ID.
     * @param {string} themeId
     */
    setTheme(themeId) {
      const theme = this._themes.get(themeId);
      if (!theme) {
        console.warn(`Pantinal: unknown theme "${themeId}"`);
        return;
      }

      this._currentThemeId = themeId;
      this._currentVars = deepClone(theme.vars);
      this._isCustomized = false;

      this._applyVars();
      this._updateUI();
      this._notifyChange();
    }

    /**
     * Get the current theme object including any customizations.
     * @returns {Object} Theme object with id, name, vars, customized flag
     */
    getTheme() {
      const base = this._themes.get(this._currentThemeId);
      return {
        id: this._currentThemeId,
        name: base ? base.name : 'Unknown',
        description: base ? base.description : {},
        category: base ? base.category : 'dark',
        vars: deepClone(this._currentVars),
        customized: this._isCustomized,
      };
    }

    /**
     * Export the current theme as a CSS custom properties block.
     * @param {string} [selector='[data-theme="<id>"]'] - CSS selector
     * @returns {string} CSS string
     */
    exportCSS(selector) {
      const theme = this.getTheme();
      const sel = selector || `[data-theme="${theme.id}${theme.customized ? '-custom' : ''}"]`;
      const lines = [`${sel} {`];
      for (const v of CSS_VARS) {
        if (theme.vars[v] !== undefined) {
          lines.push(`  ${PREFIX}${v}: ${theme.vars[v]};`);
        }
      }
      lines.push('}');
      return lines.join('\n');
    }

    /**
     * Export the current theme as a JSON string.
     * @returns {string} Pretty-printed JSON
     */
    exportJSON() {
      const theme = this.getTheme();
      return JSON.stringify({
        id: theme.id + (theme.customized ? '-custom' : ''),
        name: theme.name + (theme.customized ? ' (Custom)' : ''),
        category: theme.category,
        customized: theme.customized,
        vars: theme.vars,
      }, null, 2);
    }

    /**
     * Register a custom theme.
     * @param {Object} theme - Theme object { id, name, description, category, vars }
     */
    addTheme(theme) {
      if (!theme?.id || !theme?.vars) {
        console.warn('Pantinal: addTheme requires { id, name, vars }');
        return;
      }
      // Ensure all vars have defaults
      const base = BUILTIN_THEMES[0].vars;
      const merged = { ...deepClone(base), ...theme.vars };
      const full = {
        id: theme.id,
        name: theme.name || theme.id,
        description: theme.description || { en: '', de: '' },
        category: theme.category || 'dark',
        vars: merged,
      };
      this._themes.set(theme.id, full);
      this._rebuildShuttleOptions();
    }

    /**
     * Add or extend translation strings for a locale.
     * @param {string} code - Language code (e.g. 'fr', 'es', 'ja')
     * @param {Object} strings - Key-value pairs of translated strings
     */
    addLocale(code, strings) {
      if (!code || typeof strings !== 'object') {
        console.warn('Pantinal: addLocale requires (code, { key: value, ... })');
        return;
      }
      if (!I18N[code]) {
        I18N[code] = {};
      }
      Object.assign(I18N[code], strings);
    }

    /**
     * Set the UI locale.
     * @param {string} locale - Language code ('en', 'de', or custom via addLocale)
     */
    setLocale(locale) {
      if (!I18N[locale]) {
        console.warn(`Pantinal: unknown locale "${locale}", falling back to "en"`);
        locale = 'en';
      }
      this._locale = locale;
      this._updateLocaleStrings();
    }

    /**
     * Clean up DOM, styles, and event listeners.
     */
    destroy() {
      document.removeEventListener('click', this._onDocClick, true);
      document.removeEventListener('keydown', this._onKeydown, true);
      if (this._styleEl?.parentNode) this._styleEl.parentNode.removeChild(this._styleEl);
      if (this._root?.parentNode) this._root.parentNode.removeChild(this._root);
      this._root = null;
      this._container = null;
    }

    // -----------------------------------------------------------------------
    // i18n helper
    // -----------------------------------------------------------------------

    /**
     * Get a translated string by key.
     * @param {string} key
     * @returns {string}
     */
    _t(key) {
      return I18N[this._locale]?.[key] ?? I18N.en?.[key] ?? key;
    }

    /**
     * Get a localized theme description.
     * @param {Object} desc - { en: '...', de: '...' }
     * @returns {string}
     */
    _desc(desc) {
      if (!desc) return '';
      if (typeof desc === 'string') return desc;
      return desc[this._locale] ?? desc.en ?? '';
    }

    // -----------------------------------------------------------------------
    // Style injection
    // -----------------------------------------------------------------------

    /**
     * Inject the scoped stylesheet into <head> (once per instance).
     */
    _injectStyles() {
      this._styleEl = document.createElement('style');
      this._styleEl.setAttribute('data-pantinal', VERSION);
      this._styleEl.textContent = STYLES;
      document.head.appendChild(this._styleEl);
    }

    // -----------------------------------------------------------------------
    // Rendering
    // -----------------------------------------------------------------------

    /**
     * Build the complete UI and insert into the container.
     */
    _render() {
      this._root = el('div', { class: 'pn-root' });

      // -- Shuttle section --
      const shuttleWrap = el('div', { style: { position: 'relative' } });

      // Trigger button
      this._triggerEl = el('button', {
        class: 'pn-shuttle-trigger',
        'aria-expanded': 'false',
        'aria-haspopup': 'listbox',
        onClick: () => this._toggleShuttle(),
      });
      this._renderTriggerContent();
      shuttleWrap.appendChild(this._triggerEl);

      // Dropdown panel
      this._panelEl = el('div', {
        class: 'pn-shuttle-panel',
        role: 'listbox',
      });
      this._buildShuttleOptions();
      shuttleWrap.appendChild(this._panelEl);

      this._root.appendChild(shuttleWrap);

      // -- Tabs --
      const tabBar = el('div', { class: 'pn-tabs' });

      this._tabCustomize = el('button', {
        class: 'pn-tab pn-active',
        dataset: { tab: 'customize' },
        onClick: () => this._switchTab('customize'),
      }, this._t('editor.customize'));
      tabBar.appendChild(this._tabCustomize);

      this._tabExport = el('button', {
        class: 'pn-tab',
        dataset: { tab: 'export' },
        onClick: () => this._switchTab('export'),
      }, this._t('editor.export'));
      tabBar.appendChild(this._tabExport);

      this._root.appendChild(tabBar);

      // -- Customize Panel --
      this._tabPanels.customize = el('div', { class: 'pn-tab-panel pn-visible' });
      this._buildColorEditor();
      this._root.appendChild(this._tabPanels.customize);

      // -- Export Panel --
      this._tabPanels.export = el('div', { class: 'pn-tab-panel' });
      this._buildExportPanel();
      this._root.appendChild(this._tabPanels.export);

      // -- Copied flash --
      this._copiedFlash = el('div', { class: 'pn-copied-flash' }, this._t('export.copied'));
      this._root.appendChild(this._copiedFlash);

      // Insert into container
      this._container.appendChild(this._root);
    }

    /**
     * Render the trigger button content (swatches + label + chevron).
     */
    _renderTriggerContent() {
      const trigger = this._triggerEl;
      trigger.innerHTML = '';

      const theme = this._themes.get(this._currentThemeId);
      const vars = this._currentVars;

      // Swatches
      const swatches = el('span', { class: 'pn-shuttle-swatches' });
      for (const key of ['bg', 'surface', 'accent']) {
        const s = el('span', { class: 'pn-shuttle-swatch' });
        s.style.background = vars[key] || '#000';
        swatches.appendChild(s);
      }
      trigger.appendChild(swatches);

      // Label
      const label = el('span', { class: 'pn-shuttle-label' },
        (theme?.name || 'Unknown') + (this._isCustomized ? ' *' : ''));
      trigger.appendChild(label);

      // Chevron
      const chevron = el('span', { class: 'pn-shuttle-chevron' });
      chevron.innerHTML = ICONS.chevron;
      trigger.appendChild(chevron);
    }

    /**
     * Build the theme options grouped by category.
     */
    _buildShuttleOptions() {
      this._panelEl.innerHTML = '';

      const groups = { dark: [], light: [] };
      for (const [, theme] of this._themes) {
        const cat = theme.category === 'light' ? 'light' : 'dark';
        groups[cat].push(theme);
      }

      for (const [cat, themes] of Object.entries(groups)) {
        if (themes.length === 0) continue;

        const groupKey = cat === 'dark' ? 'shuttle.dark' : 'shuttle.light';
        this._panelEl.appendChild(
          el('span', { class: 'pn-shuttle-group-label' }, this._t(groupKey))
        );

        for (const theme of themes) {
          const option = this._createShuttleOption(theme);
          this._panelEl.appendChild(option);
        }
      }
    }

    /**
     * Create a single shuttle option element.
     * @param {Object} theme
     * @returns {HTMLElement}
     */
    _createShuttleOption(theme) {
      const isActive = theme.id === this._currentThemeId;

      const option = el('button', {
        class: `pn-shuttle-option${isActive ? ' pn-active' : ''}`,
        role: 'option',
        'aria-selected': isActive ? 'true' : 'false',
        dataset: { themeId: theme.id },
        onClick: () => {
          this.setTheme(theme.id);
          this._closeShuttle();
        },
      });

      // Mini preview
      const preview = el('div', { class: 'pn-mini-preview' });
      const bgLayer = el('div', { class: 'pn-mini-preview-bg' });
      bgLayer.style.background = theme.vars.bg;
      preview.appendChild(bgLayer);

      const surfaceLayer = el('div', { class: 'pn-mini-preview-surface' });
      surfaceLayer.style.background = theme.vars.surface;
      preview.appendChild(surfaceLayer);

      const textLayer = el('div', { class: 'pn-mini-preview-text' });
      textLayer.style.background = theme.vars.text;
      preview.appendChild(textLayer);

      const accentLayer = el('div', { class: 'pn-mini-preview-accent' });
      accentLayer.style.background = theme.vars.accent;
      preview.appendChild(accentLayer);

      option.appendChild(preview);

      // Info
      const info = el('div', { class: 'pn-shuttle-option-info' });
      info.appendChild(el('div', { class: 'pn-shuttle-option-name' }, theme.name));
      info.appendChild(el('div', { class: 'pn-shuttle-option-desc' }, this._desc(theme.description)));
      option.appendChild(info);

      // Checkmark
      const check = el('span', { class: 'pn-shuttle-check' });
      check.innerHTML = ICONS.check;
      option.appendChild(check);

      return option;
    }

    /**
     * Rebuild shuttle options (called after addTheme).
     */
    _rebuildShuttleOptions() {
      this._buildShuttleOptions();
    }

    /**
     * Build the color editor panel.
     */
    _buildColorEditor() {
      const panel = this._tabPanels.customize;
      panel.innerHTML = '';

      // Section header
      const header = el('div', { class: 'pn-section-header' });
      this._colorSectionTitle = el('span', { class: 'pn-section-title' }, this._t('editor.colors'));
      header.appendChild(this._colorSectionTitle);
      panel.appendChild(header);

      this._colorInputs = {};

      for (const group of EDITABLE_GROUPS) {
        const row = el('div', { class: 'pn-color-group' });

        // Label
        const labelKey = `editor.${group.key}`;
        const labelEl = el('span', { class: 'pn-color-label', dataset: { i18nKey: labelKey } },
          this._t(labelKey));
        row.appendChild(labelEl);

        // The primary variable for this group (first in the list)
        const primaryVar = group.vars[0];

        // Color picker
        const inputWrap = el('div', { class: 'pn-color-input-wrap' });
        const colorInput = el('input', {
          class: 'pn-color-input',
          type: 'color',
          value: toHex(this._currentVars[primaryVar] || '#000000'),
          dataset: { varGroup: group.key, varName: primaryVar },
        });
        colorInput.addEventListener('input', (e) => this._onColorInputChange(group, e.target.value));
        inputWrap.appendChild(colorInput);
        row.appendChild(inputWrap);

        // Hex text input
        const hexInput = el('input', {
          class: 'pn-color-hex',
          type: 'text',
          value: this._currentVars[primaryVar] || '',
          dataset: { varGroup: group.key, varName: primaryVar },
          spellcheck: 'false',
        });
        hexInput.addEventListener('change', (e) => {
          const val = e.target.value.trim();
          if (val) {
            this._onColorInputChange(group, val);
            colorInput.value = toHex(val);
          }
        });
        row.appendChild(hexInput);

        this._colorInputs[group.key] = { colorInput, hexInput, group };
        panel.appendChild(row);
      }

      // Reset button
      this._resetBtn = el('button', { class: 'pn-reset-btn' }, this._t('editor.reset'));
      this._resetBtn.addEventListener('click', () => this._resetToPreset());
      panel.appendChild(this._resetBtn);
    }

    /**
     * Build the export panel.
     */
    _buildExportPanel() {
      const panel = this._tabPanels.export;
      panel.innerHTML = '';

      // Section header
      const header = el('div', { class: 'pn-section-header' });
      this._exportSectionTitle = el('span', { class: 'pn-section-title' }, this._t('export.title'));
      header.appendChild(this._exportSectionTitle);
      panel.appendChild(header);

      // Textarea
      this._exportArea = el('textarea', {
        class: 'pn-export-area',
        readonly: 'readonly',
        spellcheck: 'false',
      });
      panel.appendChild(this._exportArea);

      // Buttons
      const btns = el('div', { class: 'pn-export-btns' });

      this._cssCopyBtn = el('button', {
        class: 'pn-export-btn pn-primary',
        onClick: () => this._doExport('css'),
      }, this._t('export.css'));
      btns.appendChild(this._cssCopyBtn);

      this._jsonCopyBtn = el('button', {
        class: 'pn-export-btn',
        onClick: () => this._doExport('json'),
      }, this._t('export.json'));
      btns.appendChild(this._jsonCopyBtn);

      panel.appendChild(btns);
    }

    // -----------------------------------------------------------------------
    // UI State Updates
    // -----------------------------------------------------------------------

    /**
     * Update all UI elements to reflect current state.
     */
    _updateUI() {
      this._renderTriggerContent();
      this._updateShuttleActive();
      this._updateColorInputs();
      this._updateExportArea();
    }

    /**
     * Mark the active theme in the shuttle dropdown.
     */
    _updateShuttleActive() {
      if (!this._panelEl) return;
      const options = this._panelEl.querySelectorAll('.pn-shuttle-option');
      for (const opt of options) {
        const isActive = opt.dataset.themeId === this._currentThemeId;
        opt.classList.toggle('pn-active', isActive);
        opt.setAttribute('aria-selected', isActive ? 'true' : 'false');
      }
    }

    /**
     * Sync color input values with current vars.
     */
    _updateColorInputs() {
      for (const [, entry] of Object.entries(this._colorInputs)) {
        const primaryVar = entry.group.vars[0];
        const val = this._currentVars[primaryVar] || '#000000';
        entry.colorInput.value = toHex(val);
        entry.hexInput.value = val;
      }
    }

    /**
     * Update the export textarea content.
     */
    _updateExportArea() {
      if (!this._exportArea) return;
      this._exportArea.value = this._exportFormat === 'json'
        ? this.exportJSON()
        : this.exportCSS();
    }

    /**
     * Update all locale-sensitive text nodes in the UI.
     */
    _updateLocaleStrings() {
      // Tab labels
      if (this._tabCustomize) this._tabCustomize.textContent = this._t('editor.customize');
      if (this._tabExport) this._tabExport.textContent = this._t('editor.export');

      // Section titles
      if (this._colorSectionTitle) this._colorSectionTitle.textContent = this._t('editor.colors');
      if (this._exportSectionTitle) this._exportSectionTitle.textContent = this._t('export.title');

      // Reset button
      if (this._resetBtn) this._resetBtn.textContent = this._t('editor.reset');

      // Export buttons
      if (this._cssCopyBtn) this._cssCopyBtn.textContent = this._t('export.css');
      if (this._jsonCopyBtn) this._jsonCopyBtn.textContent = this._t('export.json');

      // Copied flash
      if (this._copiedFlash) this._copiedFlash.textContent = this._t('export.copied');

      // Color labels
      const labels = this._tabPanels.customize?.querySelectorAll('[data-i18n-key]');
      if (labels) {
        for (const label of labels) {
          label.textContent = this._t(label.dataset.i18nKey);
        }
      }

      // Rebuild shuttle options for translated descriptions and group headers
      this._rebuildShuttleOptions();
    }

    // -----------------------------------------------------------------------
    // Theme Application
    // -----------------------------------------------------------------------

    /**
     * Apply current vars as CSS custom properties on the target elements.
     */
    _applyVars() {
      const targets = [this._root];
      if (this._options.previewComponent) targets.push(this._options.previewComponent);

      for (const target of targets) {
        if (!target) continue;
        for (const [key, val] of Object.entries(this._currentVars)) {
          target.style.setProperty(`${PREFIX}${key}`, val);
        }
      }

      // Also set data-theme attribute on targets
      for (const target of targets) {
        if (!target) continue;
        target.dataset.theme = this._currentThemeId;
      }
    }

    /**
     * Notify the onThemeChange callback.
     */
    _notifyChange() {
      if (this._options.onThemeChange) {
        this._options.onThemeChange(this.getTheme());
      }
    }

    // -----------------------------------------------------------------------
    // Shuttle Interactions
    // -----------------------------------------------------------------------

    /**
     * Toggle the shuttle dropdown open/close.
     */
    _toggleShuttle() {
      this._shuttleOpen ? this._closeShuttle() : this._openShuttle();
    }

    /**
     * Open the shuttle dropdown.
     */
    _openShuttle() {
      this._shuttleOpen = true;
      this._panelEl.classList.add('pn-open');
      this._triggerEl.setAttribute('aria-expanded', 'true');

      // Scroll active option into view
      requestAnimationFrame(() => {
        const active = this._panelEl.querySelector('.pn-active');
        if (active) active.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      });
    }

    /**
     * Close the shuttle dropdown.
     */
    _closeShuttle() {
      this._shuttleOpen = false;
      this._panelEl.classList.remove('pn-open');
      this._triggerEl.setAttribute('aria-expanded', 'false');
    }

    // -----------------------------------------------------------------------
    // Tab Interactions
    // -----------------------------------------------------------------------

    /**
     * Switch between customize and export tabs.
     * @param {string} tab - 'customize' or 'export'
     */
    _switchTab(tab) {
      this._activeTab = tab;

      // Tab button active states
      this._tabCustomize.classList.toggle('pn-active', tab === 'customize');
      this._tabExport.classList.toggle('pn-active', tab === 'export');

      // Panel visibility
      this._tabPanels.customize.classList.toggle('pn-visible', tab === 'customize');
      this._tabPanels.export.classList.toggle('pn-visible', tab === 'export');

      // Refresh export area when switching to export tab
      if (tab === 'export') {
        this._updateExportArea();
      }
    }

    // -----------------------------------------------------------------------
    // Color Editor Interactions
    // -----------------------------------------------------------------------

    /**
     * Handle a color input change event. Updates the primary variable and
     * automatically adjusts related variables in the group.
     *
     * @param {Object} group - Editable group definition
     * @param {string} newColor - New color value (hex or CSS color)
     */
    _onColorInputChange(group, newColor) {
      const primaryVar = group.vars[0];
      const baseTheme = this._themes.get(this._currentThemeId);
      if (!baseTheme) return;

      // Set the primary variable directly
      this._currentVars[primaryVar] = newColor;

      // Auto-derive related variables from the base theme ratios
      // This gives a coherent feel when the user adjusts a single color
      if (group.vars.length > 1) {
        this._deriveGroupVars(group, newColor, baseTheme);
      }

      this._isCustomized = true;
      this._applyVars();
      this._renderTriggerContent();
      this._updateExportArea();
      this._notifyChange();
    }

    /**
     * Derive secondary variables in a group based on the new primary color.
     * Uses simple brightness shifts to keep things visually coherent.
     *
     * @param {Object} group - Group definition
     * @param {string} primaryColor - New primary hex color
     * @param {Object} baseTheme - Original theme for reference
     */
    _deriveGroupVars(group, primaryColor, baseTheme) {
      const hex = toHex(primaryColor);
      const r = parseInt(hex.slice(1, 3), 16);
      const g = parseInt(hex.slice(3, 5), 16);
      const b = parseInt(hex.slice(5, 7), 16);

      // For each secondary var in the group, create a variation
      for (let i = 1; i < group.vars.length; i++) {
        const varName = group.vars[i];
        const originalVal = baseTheme.vars[varName] || '';

        // If the original value is rgba, preserve the pattern but update the color
        if (originalVal.startsWith('rgba(')) {
          const alphaMatch = originalVal.match(/[\d.]+\)$/);
          const alpha = alphaMatch ? alphaMatch[0].replace(')', '') : '0.5';
          this._currentVars[varName] = `rgba(${r},${g},${b},${alpha})`;
        } else if (varName.includes('bright')) {
          // Brighten: shift towards white
          const br = Math.min(255, r + 30);
          const bg = Math.min(255, g + 30);
          const bb = Math.min(255, b + 30);
          this._currentVars[varName] = `#${br.toString(16).padStart(2, '0')}${bg.toString(16).padStart(2, '0')}${bb.toString(16).padStart(2, '0')}`;
        } else if (varName.includes('dim') || varName.includes('muted')) {
          // Dim: reduce opacity
          const alpha = varName.includes('muted') ? 0.35 : 0.6;
          this._currentVars[varName] = `rgba(${r},${g},${b},${alpha})`;
        } else if (varName.includes('glow')) {
          this._currentVars[varName] = `rgba(${r},${g},${b},0.22)`;
        } else if (varName.includes('text') && group.key === 'accent') {
          // accent-text should contrast with accent
          const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
          this._currentVars[varName] = luminance > 0.5 ? '#08080f' : '#f0f0f8';
        } else {
          // For surface-2, surface-3: slight variations
          const factor = i * 8;
          // Determine if light or dark theme
          const isLight = this._themes.get(this._currentThemeId)?.category === 'light';
          const adj = isLight ? -factor : factor;
          const sr = Math.max(0, Math.min(255, r + adj));
          const sg = Math.max(0, Math.min(255, g + adj));
          const sb = Math.max(0, Math.min(255, b + adj));
          this._currentVars[varName] = `#${sr.toString(16).padStart(2, '0')}${sg.toString(16).padStart(2, '0')}${sb.toString(16).padStart(2, '0')}`;
        }
      }
    }

    /**
     * Reset customized colors back to the preset theme values.
     */
    _resetToPreset() {
      const theme = this._themes.get(this._currentThemeId);
      if (!theme) return;

      this._currentVars = deepClone(theme.vars);
      this._isCustomized = false;

      this._applyVars();
      this._updateUI();
      this._notifyChange();
    }

    // -----------------------------------------------------------------------
    // Export Interactions
    // -----------------------------------------------------------------------

    /**
     * Execute an export action: update the textarea and copy to clipboard.
     * @param {string} format - 'css' or 'json'
     */
    async _doExport(format) {
      this._exportFormat = format;
      this._updateExportArea();

      // Update button active state
      this._cssCopyBtn.classList.toggle('pn-primary', format === 'css');
      this._jsonCopyBtn.classList.toggle('pn-primary', format === 'json');

      // Copy to clipboard
      const text = this._exportArea.value;
      try {
        await copyToClipboard(text);
        this._showCopiedFlash();
      } catch (err) {
        console.warn('Pantinal: clipboard copy failed', err);
      }
    }

    /**
     * Show a brief "Copied!" flash notification.
     */
    _showCopiedFlash() {
      if (!this._copiedFlash) return;
      this._copiedFlash.classList.add('pn-show');
      clearTimeout(this._copiedTimeout);
      this._copiedTimeout = setTimeout(() => {
        this._copiedFlash.classList.remove('pn-show');
      }, 1200);
    }

    // -----------------------------------------------------------------------
    // Event Handlers
    // -----------------------------------------------------------------------

    /**
     * Handle clicks outside the shuttle to close it.
     * @param {Event} e
     */
    _handleDocumentClick(e) {
      if (!this._shuttleOpen) return;
      if (!this._root) return;

      // If click is outside the shuttle area, close it
      const trigger = this._triggerEl;
      const panel = this._panelEl;
      if (trigger && !trigger.contains(e.target) && panel && !panel.contains(e.target)) {
        this._closeShuttle();
      }
    }

    /**
     * Handle keyboard events for accessibility.
     * @param {KeyboardEvent} e
     */
    _handleKeydown(e) {
      if (!this._root) return;

      // Close shuttle on Escape
      if (e.key === 'Escape' && this._shuttleOpen) {
        this._closeShuttle();
        this._triggerEl?.focus();
        e.preventDefault();
      }
    }
  }

  // -----------------------------------------------------------------------
  // Static Properties
  // -----------------------------------------------------------------------

  /** Module version */
  Pantinal.VERSION = VERSION;

  /** CSS variable prefix */
  Pantinal.PREFIX = PREFIX;

  /** List of all CSS variable names (without prefix) */
  Pantinal.CSS_VARS = [...CSS_VARS];

  /** Built-in theme IDs for reference */
  Pantinal.THEME_IDS = BUILTIN_THEMES.map(t => t.id);

  /** Available locales */
  Pantinal.LOCALES = Object.keys(I18N);

  return Pantinal;

}));
