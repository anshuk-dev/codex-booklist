import {
  getMoodMeta,
  isThemeId,
  isUxId,
  normalizeThemeId,
  type ThemeId,
  type UxArchitectureId,
} from '../data/designMoods';

export type { ThemeId, UxArchitectureId };

export type ReadingFontId =
  | 'newsreader'
  | 'garamond'
  | 'spectral'
  | 'lora'
  | 'baskerville'
  | 'cormorant'
  | 'merriweather'
  | 'source'
  | 'sans'
  | 'inter'
  | 'atkinson'
  | 'mono';

export type HeadingFontId =
  | 'match'
  | 'newsreader'
  | 'playfair'
  | 'cormorant'
  | 'baskerville'
  | 'garamond'
  | 'merriweather'
  | 'bricolage'
  | 'fraunces'
  | 'instrument'
  | 'sans';

export type ReadingSizeId =
  | 'compact'
  | 'standard'
  | 'comfortable'
  | 'large'
  | 'xlarge';

export type ReadingLeadingId = 'snug' | 'balanced' | 'airy';
export type ReadingMeasureId = 'focused' | 'standard' | 'wide' | 'full';
export type DesktopWidthId = 'focused' | 'wide' | 'full';
export type ReadingWeightId = 'regular' | 'medium' | 'semibold';
export type ReadingTrackingId = 'tight' | 'normal' | 'open' | 'wide';
export type ReadingAlignId = 'left' | 'justify';
export type TypographyScopeId = 'prose' | 'global';

export interface TypographySettings {
  font: ReadingFontId;
  headingFont: HeadingFontId;
  scope: TypographyScopeId;
  size: ReadingSizeId;
  weight: ReadingWeightId;
  tracking: ReadingTrackingId;
  leading: ReadingLeadingId;
  measure: ReadingMeasureId;
  layoutWidth: DesktopWidthId;
  align: ReadingAlignId;
}

export const THEME_KEY = 'codex-booklist-theme';
export const UX_KEY = 'codex-booklist-ux';
export const TYPOGRAPHY_KEY = 'codex-booklist-typography';
export const BOOKMARK_KEY = 'codex-booklist-reading-list';

export const DEFAULT_TYPOGRAPHY: TypographySettings = {
  font: 'newsreader',
  headingFont: 'sans',
  scope: 'prose',
  size: 'standard',
  weight: 'regular',
  tracking: 'normal',
  leading: 'balanced',
  measure: 'full',
  layoutWidth: 'full',
  align: 'left',
};

export const READING_FONT_VALUES: Record<ReadingFontId, string> = {
  newsreader: "'Newsreader', 'EB Garamond', Georgia, serif",
  garamond: "'EB Garamond', 'Newsreader', Georgia, serif",
  spectral: "'Spectral', 'Newsreader', Georgia, serif",
  lora: "'Lora', Georgia, serif",
  baskerville: "'Libre Baskerville', Georgia, serif",
  cormorant: "'Cormorant Garamond', Georgia, serif",
  merriweather: "'Merriweather', Georgia, serif",
  source: "'Source Serif 4', 'Newsreader', Georgia, serif",
  sans: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  inter: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  atkinson: "'Atkinson Hyperlegible', -apple-system, BlinkMacSystemFont, sans-serif",
  mono: "'IBM Plex Mono', 'JetBrains Mono', ui-monospace, monospace",
};

export const HEADING_FONT_VALUES: Record<Exclude<HeadingFontId, 'match'>, string> = {
  newsreader: "'Newsreader', 'EB Garamond', Georgia, serif",
  playfair: "'Playfair Display', 'Newsreader', Georgia, serif",
  cormorant: "'Cormorant Garamond', Georgia, serif",
  baskerville: "'Libre Baskerville', Georgia, serif",
  garamond: "'EB Garamond', Georgia, serif",
  merriweather: "'Merriweather', Georgia, serif",
  bricolage: "'Bricolage Grotesque', 'Plus Jakarta Sans', sans-serif",
  fraunces: "'Fraunces', 'Newsreader', Georgia, serif",
  instrument: "'Instrument Serif', 'Newsreader', Georgia, serif",
  sans: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif",
};

export const READING_SIZE_VALUES: Record<ReadingSizeId, string> = {
  compact: '0.93',
  standard: '1',
  comfortable: '1.08',
  large: '1.16',
  xlarge: '1.25',
};

export const READING_WEIGHT_VALUES: Record<ReadingWeightId, string> = {
  regular: '400',
  medium: '500',
  semibold: '600',
};

export const READING_TRACKING_VALUES: Record<ReadingTrackingId, string> = {
  tight: '-0.015em',
  normal: '0em',
  open: '0.02em',
  wide: '0.04em',
};

export const READING_LEADING_VALUES: Record<ReadingLeadingId, string> = {
  snug: '1.46',
  balanced: '1.6',
  airy: '1.78',
};

export const READING_MEASURE_VALUES: Record<ReadingMeasureId, string> = {
  focused: '56ch',
  standard: '66ch',
  wide: '76ch',
  full: 'none',
};

export const DESKTOP_WIDTH_VALUES: Record<DesktopWidthId, string> = {
  focused: '1120px',
  wide: '1440px',
  full: '100%',
};

export function loadTheme(): ThemeId {
  try {
    const param = new URLSearchParams(window.location.search).get('theme');
    if (param && isThemeId(param.toLowerCase())) {
      return normalizeThemeId(param);
    }
  } catch {
    // ignore URL errors
  }
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved) {
      return normalizeThemeId(saved);
    }
  } catch {
    // ignore storage errors
  }
  return 'titanium';
}

export function saveTheme(theme: ThemeId): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // ignore storage errors
  }
}

export function loadUxMode(defaultTheme: ThemeId): UxArchitectureId {
  try {
    const param = new URLSearchParams(window.location.search).get('ux');
    if (param && isUxId(param.toLowerCase())) {
      return param.toLowerCase() as UxArchitectureId;
    }
  } catch {
    // ignore URL errors
  }
  try {
    const saved = localStorage.getItem(UX_KEY);
    if (saved && isUxId(saved.toLowerCase())) {
      return saved.toLowerCase() as UxArchitectureId;
    }
  } catch {
    // ignore storage errors
  }
  return getMoodMeta(defaultTheme).uxId;
}

export function saveUxMode(ux: UxArchitectureId): void {
  try {
    localStorage.setItem(UX_KEY, ux);
  } catch {
    // ignore storage errors
  }
}

export function loadTypography(): TypographySettings {
  let base = { ...DEFAULT_TYPOGRAPHY };
  try {
    const raw = localStorage.getItem(TYPOGRAPHY_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<TypographySettings>;
      base = { ...DEFAULT_TYPOGRAPHY, ...parsed };
    }
  } catch {
    // ignore storage errors
  }
  try {
    const params = new URLSearchParams(window.location.search);
    const widthParam = params.get('width');
    if (widthParam === 'focused' || widthParam === 'wide' || widthParam === 'full') {
      base.layoutWidth = widthParam;
    }
    const measureParam = params.get('measure');
    if (
      measureParam === 'focused' ||
      measureParam === 'standard' ||
      measureParam === 'wide' ||
      measureParam === 'full'
    ) {
      base.measure = measureParam;
    }
  } catch {
    // ignore URL errors
  }
  return base;
}

export function saveTypography(settings: TypographySettings): void {
  try {
    localStorage.setItem(TYPOGRAPHY_KEY, JSON.stringify(settings));
  } catch {
    // ignore storage errors
  }
}

export function loadBookmarks(): string[] {
  try {
    const raw = localStorage.getItem(BOOKMARK_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function saveBookmarks(ids: string[]): void {
  try {
    localStorage.setItem(BOOKMARK_KEY, JSON.stringify(ids));
  } catch {
    // ignore storage errors
  }
}
