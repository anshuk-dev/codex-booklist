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

export type UxArchitectureId =
  | 'cupertino-dock'
  | 'bottom-dock'
  | 'codex-spread'
  | 'swiss-broadsheet'
  | 'sidebar-rail'
  | 'zen-column'
  | 'split-desk'
  | 'cad-matrix'
  | 'spotlight-stage'
  | 'telemetry-ide';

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
  uxId: UxArchitectureId;
  name: string;
  shortLabel: string;
  uxBadge: string;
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
    uxId: 'cupertino-dock',
    name: 'Titanium Studio',
    shortLabel: 'Titanium',
    uxBadge: 'Topbar · 4-Col Bento',
    polarity: 'light',
    vibe: 'Sticky top bar, centered hero & 4-up Bento showcase',
    geometry: '18px panels · Pill chrome',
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
    uxId: 'bottom-dock',
    name: 'Obsidian Console',
    shortLabel: 'Obsidian',
    uxBadge: 'Bottom Dock · Cockpit',
    polarity: 'dark',
    vibe: 'Floating bottom nav dock, left cockpit hero & asymmetric split',
    geometry: 'Floating dock · 1px dark',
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
    uxId: 'codex-spread',
    name: 'Vellum Folio',
    shortLabel: 'Vellum',
    uxBadge: 'Bookplate · Right Notes',
    polarity: 'light',
    vibe: 'Double-ruled bookplate, stacked chapters & right marginalia',
    geometry: '1-col chapters · 6px folio',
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
    uxId: 'swiss-broadsheet',
    name: 'Swiss Broadsheet',
    shortLabel: 'Editorial',
    uxBadge: 'Split Masthead · 0px Matrix',
    polarity: 'light',
    vibe: '65/35 asymmetric masthead, underlined nav & gapless 2×2 grid',
    geometry: '0px rules · Hairline print grid',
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
    uxId: 'sidebar-rail',
    name: 'Limewash Atelier',
    shortLabel: 'Atelier',
    uxBadge: 'Docked Left Rail · 2-Col',
    polarity: 'light',
    vibe: 'Persistent left vertical nav sidebar & wide studio gallery',
    geometry: 'Left rail · 3px stone cards',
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
    uxId: 'zen-column',
    name: 'Matcha Sanctuary',
    shortLabel: 'Matcha',
    uxBadge: 'Zen 1-Col · Timeline Path',
    polarity: 'light',
    vibe: 'Centered 820px slow-reading flow & vertical stepping path',
    geometry: 'Single column · Floating header',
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
    uxId: 'split-desk',
    name: 'Espresso Desk',
    shortLabel: 'Chocolate',
    uxBadge: 'Dual-Scroll Split · Shelf',
    polarity: 'dark',
    vibe: 'Compact horizontal header, scroll shelf & dual independent panes',
    geometry: 'Split scroll IDE · 10px wood',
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
    uxId: 'cad-matrix',
    name: 'Hairline Blueprint',
    shortLabel: 'Blueprint',
    uxBadge: 'Flipped Nav · Spec Ledger',
    polarity: 'light',
    vibe: 'Reversed CAD toolbar, right index & zero-gap tabular ledger',
    geometry: '28px grid · 0px CAD crosshairs',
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
    uxId: 'spotlight-stage',
    name: 'Lumen Stage',
    shortLabel: 'Lumen',
    uxBadge: 'Pill Island · 1+3 Spotlight',
    polarity: 'dark',
    vibe: 'Detached pill header & full-width spotlight stage above 3-col bento',
    geometry: '1+3 hero stage · Molten brass',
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
    uxId: 'telemetry-ide',
    name: 'Midnight Telemetry',
    shortLabel: 'Midnight',
    uxBadge: '44px Strip · 3-Col Dense',
    polarity: 'dark',
    vibe: '44px header, 1-line inline telemetry strip & dense 3-col cards',
    geometry: 'Dense IDE · Right sticky rail',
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

export function getMoodMeta(themeId: ThemeId): DesignMoodMeta {
  return DESIGN_MOODS.find((m) => m.id === themeId) ?? DESIGN_MOODS[0];
}
