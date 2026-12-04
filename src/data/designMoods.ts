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
  | 'midnight'
  | 'butter'
  | 'cobalt'
  | 'coral'
  | 'dose'
  | 'almanac'
  | 'furrow'
  | 'refract'
  | 'monograph'
  | 'sandstone'
  | 'cerulean';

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
  | 'telemetry-ide'
  | 'split-right-rail'
  | 'tab-masonry'
  | 'compact-index'
  | 'hero-drawer-hud'
  | 'ribbon-scroller'
  | 'bento-mosaic'
  | 'topbar-subnav'
  | 'wide-panorama'
  | 'minimal-reader'
  | 'step-wizard';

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

export interface UxArchitectureMeta {
  id: UxArchitectureId;
  name: string;
  shortLabel: string;
  tag: string;
  summary: string;
}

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

export const UX_ARCHITECTURES: UxArchitectureMeta[] = [
  {
    id: 'cupertino-dock',
    name: 'Topbar · 4-Col Bento',
    shortLabel: 'Topbar Bento',
    tag: 'Showcase',
    summary: 'Frosted top bar, centered display hero, 4-up progression grid',
  },
  {
    id: 'bottom-dock',
    name: 'Bottom Dock · Cockpit',
    shortLabel: 'Bottom Dock',
    tag: 'Dock HUD',
    summary: 'Nav floats at viewport bottom; left-split hero & asymmetric cards',
  },
  {
    id: 'codex-spread',
    name: 'Bookplate · Right Notes',
    shortLabel: 'Codex Spread',
    tag: 'Archival',
    summary: 'Double-ruled bookplate, 1-col chapters & right-hand index rail',
  },
  {
    id: 'swiss-broadsheet',
    name: 'Split Masthead · 0px Grid',
    shortLabel: 'Swiss Print',
    tag: 'Newspaper',
    summary: '65/35 masthead split, underlined tabs & gapless 2×2 hairline cells',
  },
  {
    id: 'sidebar-rail',
    name: 'Docked Left Sidebar Rail',
    shortLabel: 'Left Rail',
    tag: 'Workstation',
    summary: 'Permanent 224px left vertical nav column & wide 2-col studio gallery',
  },
  {
    id: 'zen-column',
    name: 'Zen 1-Col · Timeline Path',
    shortLabel: 'Zen 1-Col',
    tag: 'Monastic',
    summary: 'Floating capsule bar, centered 820px stream & vertical stepping rail',
  },
  {
    id: 'split-desk',
    name: 'Dual-Scroll Split Shelf',
    shortLabel: 'Split Desk',
    tag: 'Research IDE',
    summary: 'Compact top header, horizontal tier shelf & independent pane scrolling',
  },
  {
    id: 'cad-matrix',
    name: 'Flipped Bar · CAD Ledger',
    shortLabel: 'CAD Ledger',
    tag: 'Engineering',
    summary: 'Reversed toolbar, right index & tight 1-line specification table',
  },
  {
    id: 'spotlight-stage',
    name: 'Pill Island · 1+3 Stage',
    shortLabel: '1+3 Stage',
    tag: 'Theatrical',
    summary: 'Detached header island & full-width lead banner above 3-col tiles',
  },
  {
    id: 'telemetry-ide',
    name: '44px Strip · Dense 3/4-Col',
    shortLabel: 'Telemetry',
    tag: 'Dense IDE',
    summary: '44px compact strip, 1-line hero bar, right rail & dense 3/4-col cards',
  },
  {
    id: 'split-right-rail',
    name: 'Docked Right Command Rail',
    shortLabel: 'Right Rail',
    tag: 'Inverted',
    summary: 'Permanent 224px right vertical nav rail & left-anchored workspace',
  },
  {
    id: 'tab-masonry',
    name: 'Editorial Waterfall Columns',
    shortLabel: 'Masonry',
    tag: 'Magazine',
    summary: 'Staggered multi-column card waterfall with flush-left display lead',
  },
  {
    id: 'compact-index',
    name: 'Directory Ledger · 1-Line',
    shortLabel: 'Directory',
    tag: 'Wiki List',
    summary: 'Full-width scannable horizontal ledger rows with inline metadata',
  },
  {
    id: 'hero-drawer-hud',
    name: 'Seminar Focus Hood',
    shortLabel: 'Focus Hood',
    tag: 'Presentation',
    summary: 'Compact left-docked header tabs & oversized high-legibility cards',
  },
  {
    id: 'ribbon-scroller',
    name: 'Horizontal Snap Carousels',
    shortLabel: 'Ribbons',
    tag: 'Gallery',
    summary: 'Side-scrolling horizontal snap ribbons across progression & catalogs',
  },
  {
    id: 'bento-mosaic',
    name: 'Weighted Asymmetric Mosaic',
    shortLabel: 'Mosaic 2×2',
    tag: 'Feature First',
    summary: 'Lead card spans 2×2 showcase block surrounded by modular sub-tiles',
  },
  {
    id: 'topbar-subnav',
    name: 'Two-Tier Split Header',
    shortLabel: 'Dual Header',
    tag: 'Portal Nav',
    summary: 'Stacked command utility bar above full-width stretched section strip',
  },
  {
    id: 'wide-panorama',
    name: 'Edge-to-Edge 4/5-Col Bleed',
    shortLabel: 'Panorama',
    tag: 'Ultra-Wide',
    summary: 'Full-bleed viewport canvas packed with 4–5 columns side by side',
  },
  {
    id: 'minimal-reader',
    name: 'Borderless Left-Accent Folio',
    shortLabel: 'Minimal Folio',
    tag: 'Typographic',
    summary: 'Transparent chrome with crisp left accent borders on 740px measure',
  },
  {
    id: 'step-wizard',
    name: 'Sticky Left Ladder Deck',
    shortLabel: 'Sticky Ladder',
    tag: 'Guided Study',
    summary: 'Progression stages pin sticky down the left edge beside active view',
  },
];

export const DESIGN_MOODS: DesignMoodMeta[] = [
  // --- ORIGINAL 6 LIGHT + 4 DARK ---
  {
    id: 'titanium',
    uxId: 'cupertino-dock',
    name: 'Titanium Studio',
    shortLabel: 'Titanium',
    uxBadge: 'Topbar · 4-Col Bento',
    polarity: 'light',
    vibe: 'Satin aluminum & glass clarity',
    geometry: '18px panels · Pill chrome',
    inspiration: 'Cupertino · Unslop',
    radiusPreview: '10px',
    swatches: { ground: '#F5F5F7', surface: '#FFFFFF', ink: '#1D1D1F', accent: '#0071E3' },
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
    vibe: 'Anodized graphite night console',
    geometry: '1px dark · Floating dock',
    inspiration: 'Unslop Graphite · Hallmark',
    radiusPreview: '8px',
    swatches: { ground: '#0B0B0D', surface: '#161618', ink: '#F5F5F7', accent: '#2997FF' },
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
    vibe: 'Warm archival manuscript stock',
    geometry: 'Double border · Cobalt rules',
    inspiration: 'Hallmark Vellum · Oxford',
    radiusPreview: '4px',
    swatches: { ground: '#F6F3EC', surface: '#FFFDF8', ink: '#1C1917', accent: '#0A66C2' },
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
    vibe: 'Uncoated print & forest ink',
    geometry: '0px rules · Print matrix',
    inspiration: 'Hallmark Editorial',
    radiusPreview: '0px',
    swatches: { ground: '#F5F2EA', surface: '#FDFCF8', ink: '#151513', accent: '#1B6B46' },
    recommendedFont: 'source',
    recommendedHeading: 'bricolage',
  },
  {
    id: 'atelier',
    uxId: 'sidebar-rail',
    name: 'Limewash Atelier',
    shortLabel: 'Atelier',
    uxBadge: 'Docked Left Sidebar Rail',
    polarity: 'light',
    vibe: 'Sunlit limestone & terracotta clay',
    geometry: '3px stone · Mineral rail',
    inspiration: 'Hallmark Atelier',
    radiusPreview: '2px',
    swatches: { ground: '#F3ECE2', surface: '#FAF6F0', ink: '#261E18', accent: '#B54726' },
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
    vibe: 'Earthy washi sage & bamboo ink',
    geometry: '20px organic · Calm column',
    inspiration: 'Astryx Matcha · Garden',
    radiusPreview: '11px',
    swatches: { ground: '#EEF3EA', surface: '#F9FCF6', ink: '#17261C', accent: '#286E4E' },
    recommendedFont: 'spectral',
    recommendedHeading: 'newsreader',
  },
  {
    id: 'chocolate',
    uxId: 'split-desk',
    name: 'Espresso Desk',
    shortLabel: 'Chocolate',
    uxBadge: 'Dual-Scroll Split Shelf',
    polarity: 'dark',
    vibe: 'Roasted cacao wood & amber lamp',
    geometry: '10px library · Dual panes',
    inspiration: 'Astryx Chocolate · Unslop',
    radiusPreview: '6px',
    swatches: { ground: '#14100E', surface: '#1F1814', ink: '#F2EAE0', accent: '#E09145' },
    recommendedFont: 'lora',
    recommendedHeading: 'fraunces',
  },
  {
    id: 'blueprint',
    uxId: 'cad-matrix',
    name: 'Hairline Blueprint',
    shortLabel: 'Blueprint',
    uxBadge: 'Flipped Bar · CAD Ledger',
    polarity: 'light',
    vibe: 'Prussian drafting grid & hairline rule',
    geometry: '28px grid · 0px schematic',
    inspiration: 'Hairline · Blueprint',
    radiusPreview: '0px',
    swatches: { ground: '#EDF3FC', surface: '#F9FCFF', ink: '#0F2342', accent: '#155EEF' },
    recommendedFont: 'inter',
    recommendedHeading: 'sans',
  },
  {
    id: 'lumen',
    uxId: 'spotlight-stage',
    name: 'Lumen Stage',
    shortLabel: 'Lumen',
    uxBadge: 'Pill Island · 1+3 Stage',
    polarity: 'dark',
    vibe: 'Velvet plum night & molten brass',
    geometry: '12px glow · 1+3 stage',
    inspiration: 'Hallmark Lumen',
    radiusPreview: '8px',
    swatches: { ground: '#110E1A', surface: '#1A1628', ink: '#F3EEFA', accent: '#E8B149' },
    recommendedFont: 'spectral',
    recommendedHeading: 'instrument',
  },
  {
    id: 'midnight',
    uxId: 'telemetry-ide',
    name: 'Midnight Telemetry',
    shortLabel: 'Midnight',
    uxBadge: '44px Strip · Dense 3/4-Col',
    polarity: 'dark',
    vibe: 'Deep oceanic navy & ice telemetry',
    geometry: '4px sharp · Compact IDE',
    inspiration: 'Hallmark Midnight · Unslop',
    radiusPreview: '3px',
    swatches: { ground: '#091221', surface: '#101D33', ink: '#EDF4FC', accent: '#38BDF8' },
    recommendedFont: 'inter',
    recommendedHeading: 'sans',
  },

  // --- 10 NEW UNIQUE LIGHT UI WORLDS (+ 10 NEW DISTINCT UX PAIRING DEFAULTS) ---
  {
    id: 'butter',
    uxId: 'split-right-rail',
    name: 'Sunlit Butter',
    shortLabel: 'Butter',
    uxBadge: 'Docked Right Command Rail',
    polarity: 'light',
    vibe: 'Warm buttermilk parchment & indigo keycaps',
    geometry: '16px sunlit · Right nav rail',
    inspiration: 'Astryx Butter',
    radiusPreview: '10px',
    swatches: { ground: '#FCF6E3', surface: '#FFFDF6', ink: '#292011', accent: '#1D4ED8' },
    recommendedFont: 'lora',
    recommendedHeading: 'fraunces',
  },
  {
    id: 'cobalt',
    uxId: 'tab-masonry',
    name: 'Cobalt Keycap',
    shortLabel: 'Cobalt',
    uxBadge: 'Editorial Waterfall Columns',
    polarity: 'light',
    vibe: 'Porcelain snow with 3D tactile hardware shadows',
    geometry: '8px keycaps · Masonry flow',
    inspiration: 'Hallmark Cobalt',
    radiusPreview: '6px',
    swatches: { ground: '#F4F7FC', surface: '#FFFFFF', ink: '#14213D', accent: '#0052FF' },
    recommendedFont: 'inter',
    recommendedHeading: 'sans',
  },
  {
    id: 'coral',
    uxId: 'compact-index',
    name: 'Coral Calm',
    shortLabel: 'Coral',
    uxBadge: 'Directory Ledger · 1-Line',
    polarity: 'light',
    vibe: 'Soft architectural chalk & vermilion coral',
    geometry: '10px chalk · Dense 1-line rows',
    inspiration: 'Hallmark Coral',
    radiusPreview: '6px',
    swatches: { ground: '#F4F2F0', surface: '#FFFFFF', ink: '#1F1D1C', accent: '#C93B2B' },
    recommendedFont: 'newsreader',
    recommendedHeading: 'bricolage',
  },
  {
    id: 'dose',
    uxId: 'hero-drawer-hud',
    name: 'Clinic Dose',
    shortLabel: 'Dose',
    uxBadge: 'Seminar Focus Hood',
    polarity: 'light',
    vibe: 'Fresh botanical mint-porcelain & deep spruce',
    geometry: '12px clinical · Seminar zoom',
    inspiration: 'Hallmark Dose',
    radiusPreview: '8px',
    swatches: { ground: '#EFF7F3', surface: '#FFFFFF', ink: '#0F2922', accent: '#0D7A56' },
    recommendedFont: 'atkinson',
    recommendedHeading: 'sans',
  },
  {
    id: 'almanac',
    uxId: 'ribbon-scroller',
    name: 'Almanac Grey',
    shortLabel: 'Almanac',
    uxBadge: 'Horizontal Snap Carousels',
    polarity: 'light',
    vibe: 'Precision slate reference stock & crimson index',
    geometry: '2px tabular · Side scroller',
    inspiration: 'Hallmark Almanac',
    radiusPreview: '2px',
    swatches: { ground: '#ECEFF3', surface: '#FAFCFE', ink: '#18202B', accent: '#A82431' },
    recommendedFont: 'spectral',
    recommendedHeading: 'baskerville',
  },
  {
    id: 'furrow',
    uxId: 'bento-mosaic',
    name: 'Furrow Field',
    shortLabel: 'Furrow',
    uxBadge: 'Weighted Asymmetric Mosaic',
    polarity: 'light',
    vibe: 'Unbleached field oat & burnt tangerine signal',
    geometry: '6px practical · 2×2 Mosaic',
    inspiration: 'Hallmark Furrow',
    radiusPreview: '4px',
    swatches: { ground: '#F5EFE4', surface: '#FFFDF8', ink: '#241E17', accent: '#BA4413' },
    recommendedFont: 'merriweather',
    recommendedHeading: 'bricolage',
  },
  {
    id: 'refract',
    uxId: 'topbar-subnav',
    name: 'Refract Plaster',
    shortLabel: 'Refract',
    uxBadge: 'Two-Tier Split Header',
    polarity: 'light',
    vibe: 'Daylit white plaster with prism aqua shadows',
    geometry: '22px prism · Dual topbar',
    inspiration: 'Hallmark Refract',
    radiusPreview: '12px',
    swatches: { ground: '#F5F9FC', surface: '#FFFFFF', ink: '#0F1F2E', accent: '#0369A1' },
    recommendedFont: 'sans',
    recommendedHeading: 'instrument',
  },
  {
    id: 'monograph',
    uxId: 'wide-panorama',
    name: 'Gallery Monograph',
    shortLabel: 'Monograph',
    uxBadge: 'Edge-to-Edge 4/5-Col Bleed',
    polarity: 'light',
    vibe: 'High-contrast gallery white & obsidian ink',
    geometry: '0px stark · Full-bleed bleed',
    inspiration: 'Hallmark Studio · Ink',
    radiusPreview: '0px',
    swatches: { ground: '#F7F7F8', surface: '#FFFFFF', ink: '#09090B', accent: '#18181B' },
    recommendedFont: 'source',
    recommendedHeading: 'playfair',
  },
  {
    id: 'sandstone',
    uxId: 'minimal-reader',
    name: 'Desert Sandstone',
    shortLabel: 'Sandstone',
    uxBadge: 'Borderless Left-Accent Folio',
    polarity: 'light',
    vibe: 'Warm Sahara travertine & burnished ochre',
    geometry: 'Flat ink rules · Zero card box',
    inspiration: 'Unslop Warm Ramp · Kiln Light',
    radiusPreview: '3px',
    swatches: { ground: '#F7F1E8', surface: '#FFFBF5', ink: '#2C2117', accent: '#8F5106' },
    recommendedFont: 'cormorant',
    recommendedHeading: 'cormorant',
  },
  {
    id: 'cerulean',
    uxId: 'step-wizard',
    name: 'Aegean Cerulean',
    shortLabel: 'Cerulean',
    uxBadge: 'Sticky Left Ladder Deck',
    polarity: 'light',
    vibe: 'Morning frost porcelain & deep Aegean teal',
    geometry: '12px frost · Pinned side steps',
    inspiration: 'Astryx Neutral · Ocean Frost',
    radiusPreview: '7px',
    swatches: { ground: '#EFF6FA', surface: '#FCFEFF', ink: '#0F293A', accent: '#0B6E78' },
    recommendedFont: 'garamond',
    recommendedHeading: 'newsreader',
  },
];

const VALID_THEME_SET = new Set<string>(DESIGN_MOODS.map((m) => m.id));
const VALID_UX_SET = new Set<string>(UX_ARCHITECTURES.map((u) => u.id));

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

export function isUxId(value: string | null | undefined): value is UxArchitectureId {
  return Boolean(value && VALID_UX_SET.has(value));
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

export function getUxMeta(uxId: UxArchitectureId): UxArchitectureMeta {
  return UX_ARCHITECTURES.find((u) => u.id === uxId) ?? UX_ARCHITECTURES[0];
}
