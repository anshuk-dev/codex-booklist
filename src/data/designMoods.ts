export type ThemeId =
  | 'titanium'
  | 'obsidian'
  | 'vellum'
  | 'editorial'
  | 'atelier'
  | 'matcha'
  | 'chocolate'
  | 'blueprint'
  | 'lumen'
  | 'midnight';

export type MoodReadingFontId =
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

export type MoodHeadingFontId =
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

export interface DesignMoodMeta {
  id: ThemeId;
  name: string;
  shortLabel: string;
  polarity: 'light' | 'dark';
  vibe: string;
  geometry: string;
  inspiration: string;
  radiusPreview: string;
  swatches: {
    ground: string;
    surface: string;
    ink: string;
    accent: string;
  };
  recommendedFont: MoodReadingFontId;
  recommendedHeading: MoodHeadingFontId;
}

export const DESIGN_MOODS: DesignMoodMeta[] = [
  {
    id: 'titanium',
    name: 'Titanium Studio',
    shortLabel: 'Titanium',
    polarity: 'light',
    vibe: 'Satin aluminum & glass clarity',
    geometry: '18px soft panels · Pill chrome',
    inspiration: 'Cupertino · Unslop',
    radiusPreview: '10px',
    swatches: {
      ground: '#F5F5F7',
      surface: '#FFFFFF',
      ink: '#1D1D1F',
      accent: '#0071E3',
    },
    recommendedFont: 'newsreader',
    recommendedHeading: 'sans',
  },
  {
    id: 'obsidian',
    name: 'Obsidian Darkroom',
    shortLabel: 'Obsidian',
    polarity: 'dark',
    vibe: 'Anodized graphite night console',
    geometry: '12px surfaces · 1px razor borders',
    inspiration: 'Unslop Graphite · Hallmark Console',
    radiusPreview: '8px',
    swatches: {
      ground: '#0B0B0D',
      surface: '#161618',
      ink: '#F5F5F7',
      accent: '#2997FF',
    },
    recommendedFont: 'inter',
    recommendedHeading: 'sans',
  },
  {
    id: 'vellum',
    name: 'Vellum Codex',
    shortLabel: 'Vellum',
    polarity: 'light',
    vibe: 'Warm archival manuscript stock',
    geometry: '6px classical folio · Cobalt rules',
    inspiration: 'Hallmark Vellum · Oxford Press',
    radiusPreview: '4px',
    swatches: {
      ground: '#F6F3EC',
      surface: '#FFFDF8',
      ink: '#1C1917',
      accent: '#0A66C2',
    },
    recommendedFont: 'garamond',
    recommendedHeading: 'baskerville',
  },
  {
    id: 'editorial',
    name: 'Broadsheet Editorial',
    shortLabel: 'Editorial',
    polarity: 'light',
    vibe: 'Swiss uncoated print & forest ink',
    geometry: '0px sharp print · 2px column header rule',
    inspiration: 'Hallmark Editorial · Newsprint',
    radiusPreview: '0px',
    swatches: {
      ground: '#F5F2EA',
      surface: '#FDFCF8',
      ink: '#151513',
      accent: '#1B6B46',
    },
    recommendedFont: 'source',
    recommendedHeading: 'bricolage',
  },
  {
    id: 'atelier',
    name: 'Limewash Atelier',
    shortLabel: 'Atelier',
    polarity: 'light',
    vibe: 'Sunlit limestone & terracotta clay',
    geometry: '3px architectural block · Warm mineral border',
    inspiration: 'Hallmark Atelier · Warm Linen',
    radiusPreview: '2px',
    swatches: {
      ground: '#F3ECE2',
      surface: '#FAF6F0',
      ink: '#261E18',
      accent: '#B54726',
    },
    recommendedFont: 'lora',
    recommendedHeading: 'cormorant',
  },
  {
    id: 'matcha',
    name: 'Matcha Botanical',
    shortLabel: 'Matcha',
    polarity: 'light',
    vibe: 'Serene washi green & bamboo ink',
    geometry: '16px organic pillow · Soft daylight depth',
    inspiration: 'Astryx Matcha · Hallmark Garden',
    radiusPreview: '11px',
    swatches: {
      ground: '#EEF3EA',
      surface: '#F9FCF6',
      ink: '#17261C',
      accent: '#286E4E',
    },
    recommendedFont: 'spectral',
    recommendedHeading: 'newsreader',
  },
  {
    id: 'chocolate',
    name: 'Espresso Study',
    shortLabel: 'Chocolate',
    polarity: 'dark',
    vibe: 'Roasted cacao wood & burnished amber',
    geometry: '10px library joints · Warm lamp elevation',
    inspiration: 'Astryx Chocolate · Unslop Warm Dark',
    radiusPreview: '6px',
    swatches: {
      ground: '#14100E',
      surface: '#1F1814',
      ink: '#F2EAE0',
      accent: '#E09145',
    },
    recommendedFont: 'lora',
    recommendedHeading: 'fraunces',
  },
  {
    id: 'blueprint',
    name: 'Hairline Blueprint',
    shortLabel: 'Blueprint',
    polarity: 'light',
    vibe: 'Prussian drafting grid & hairline rule',
    geometry: '0px isometric grid · 1px technical ink',
    inspiration: 'Hairline Engine · Hallmark Blueprint',
    radiusPreview: '0px',
    swatches: {
      ground: '#EDF3FC',
      surface: '#F9FCFF',
      ink: '#0F2342',
      accent: '#155EEF',
    },
    recommendedFont: 'inter',
    recommendedHeading: 'sans',
  },
  {
    id: 'lumen',
    name: 'Lumen Nocturne',
    shortLabel: 'Lumen',
    polarity: 'dark',
    vibe: 'Velvet plum night & molten brass',
    geometry: '12px twilight panels · Gold hairline rim',
    inspiration: 'Hallmark Lumen · Smoked Glass',
    radiusPreview: '8px',
    swatches: {
      ground: '#110E1A',
      surface: '#1A1628',
      ink: '#F3EEFA',
      accent: '#E8B149',
    },
    recommendedFont: 'spectral',
    recommendedHeading: 'instrument',
  },
  {
    id: 'midnight',
    name: 'Midnight Signal',
    shortLabel: 'Midnight',
    polarity: 'dark',
    vibe: 'Deep oceanic navy & ice telemetry',
    geometry: '4px sharp deck · Crisp cyan instrumentation',
    inspiration: 'Hallmark Midnight · Unslop Ink Dark',
    radiusPreview: '3px',
    swatches: {
      ground: '#091221',
      surface: '#101D33',
      ink: '#EDF4FC',
      accent: '#38BDF8',
    },
    recommendedFont: 'inter',
    recommendedHeading: 'sans',
  },
];

const VALID_THEME_SET = new Set<string>(DESIGN_MOODS.map((m) => m.id));

const LEGACY_THEME_ALIASES: Record<string, ThemeId> = {
  bodleian: 'titanium',
  clarendon: 'obsidian',
  lexicon: 'vellum',
  linen: 'vellum',
  sepia: 'atelier',
  ivory: 'titanium',
  forest: 'matcha',
  slate: 'midnight',
  oled: 'obsidian',
  light: 'titanium',
};

export function isThemeId(value: string | null | undefined): value is ThemeId {
  return Boolean(value && VALID_THEME_SET.has(value));
}

export function normalizeThemeId(value: string | null | undefined): ThemeId {
  if (!value) return 'titanium';
  const lowered = value.trim().toLowerCase();
  if (isThemeId(lowered)) return lowered;
  if (lowered in LEGACY_THEME_ALIASES) {
    return LEGACY_THEME_ALIASES[lowered];
  }
  return 'titanium';
}
