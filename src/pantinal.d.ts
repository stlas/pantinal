/**
 * Pantinal - Universal CSS Theme Editor with Live Preview
 * TypeScript Definitions
 */

export interface PantinalThemeVars {
  '--pn-bg': string;
  '--pn-surface': string;
  '--pn-surface-2': string;
  '--pn-surface-3': string;
  '--pn-border': string;
  '--pn-border-hover': string;
  '--pn-text': string;
  '--pn-text-dim': string;
  '--pn-text-muted': string;
  '--pn-accent': string;
  '--pn-accent-bright': string;
  '--pn-accent-dim': string;
  '--pn-accent-glow': string;
  '--pn-accent-text': string;
  '--pn-secondary': string;
  '--pn-secondary-dim': string;
  '--pn-green': string;
  '--pn-yellow': string;
  '--pn-red': string;
  '--pn-shadow': string;
  '--pn-radius': string;
  [key: string]: string;
}

export interface PantinalLocalizedString {
  en: string;
  de: string;
  [locale: string]: string;
}

export interface PantinalTheme {
  id: string;
  name: PantinalLocalizedString;
  description: PantinalLocalizedString;
  category: 'dark' | 'light' | 'special';
  vars: PantinalThemeVars;
}

export interface PantinalOptions {
  /** Initial theme ID. Default: 'dark-copper' */
  theme?: string;
  /** UI language. Default: 'en' */
  locale?: string;
  /** Element to apply data-theme attribute to. Default: document.documentElement */
  target?: string | HTMLElement;
  /** Callback when theme changes */
  onThemeChange?: (theme: PantinalTheme) => void;
  /** Show color editor panel. Default: true */
  showEditor?: boolean;
  /** Show export buttons. Default: true */
  showExport?: boolean;
  /** Persist theme to localStorage. true = 'pantinal-theme', string = custom key */
  persist?: boolean | string;
}

export interface PantinalLocaleStrings {
  'shuttle.title'?: string;
  'shuttle.dark'?: string;
  'shuttle.light'?: string;
  'shuttle.special'?: string;
  'editor.title'?: string;
  'editor.background'?: string;
  'editor.surface'?: string;
  'editor.text'?: string;
  'editor.accent'?: string;
  'editor.secondary'?: string;
  'editor.reset'?: string;
  'export.title'?: string;
  'export.css'?: string;
  'export.json'?: string;
  'export.copied'?: string;
  [key: string]: string | undefined;
}

export declare class Pantinal {
  static readonly VERSION: string;
  static readonly PREFIX: string;
  static readonly CSS_VARS: readonly string[];
  static readonly THEME_IDS: readonly string[];
  static readonly LOCALES: readonly string[];

  constructor(container: HTMLElement, options?: PantinalOptions);

  /** Switch to a theme by ID */
  setTheme(themeId: string): void;

  /** Get the current theme object */
  getTheme(): PantinalTheme & { customized: boolean };

  /** Export current theme as CSS string */
  exportCSS(selector?: string): string;

  /** Export current theme as JSON string */
  exportJSON(): string;

  /** Register a custom theme */
  addTheme(theme: PantinalTheme): void;

  /** Add translation strings for a locale */
  addLocale(code: string, strings: PantinalLocaleStrings): void;

  /** Change UI language */
  setLocale(locale: string): void;

  /** Remove editor and clean up */
  destroy(): void;
}

export default Pantinal;
