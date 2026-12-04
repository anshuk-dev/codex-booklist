import { useEffect, useMemo, useRef, useState } from 'react';
import { Maximize2, Minimize2, RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import {
  DEFAULT_TYPOGRAPHY,
  DESKTOP_WIDTH_VALUES,
  HEADING_FONT_VALUES,
  READING_FONT_VALUES,
  READING_LEADING_VALUES,
  READING_MEASURE_VALUES,
  READING_SIZE_VALUES,
  READING_TRACKING_VALUES,
  READING_WEIGHT_VALUES,
  type DesktopWidthId,
  type HeadingFontId,
  type ReadingAlignId,
  type ReadingFontId,
  type ReadingLeadingId,
  type ReadingMeasureId,
  type ReadingSizeId,
  type ReadingTrackingId,
  type ReadingWeightId,
  type ThemeId,
  type TypographyScopeId,
  type TypographySettings,
} from '../utils/storage';
import { DESIGN_MOODS, type DesignMoodMeta } from '../data/designMoods';
import { RichText } from './RichText';

interface TypographyPopoverProps {
  settings: TypographySettings;
  onChange: (next: TypographySettings) => void;
  theme?: ThemeId;
  onSelectTheme?: (theme: ThemeId) => void;
}

type FontCategory = 'all' | 'serif' | 'sans' | 'mono';
type MoodPolarityFilter = 'all' | 'light' | 'dark';

const DESKTOP_WIDTH_OPTIONS: { id: DesktopWidthId; label: string; hint: string }[] = [
  { id: 'focused', label: 'Centered', hint: '1120px' },
  { id: 'wide', label: 'Wide', hint: '1440px' },
  { id: 'full', label: 'Full Screen', hint: '100%' },
];

const FONT_OPTIONS: {
  id: ReadingFontId;
  label: string;
  sample: string;
  category: Exclude<FontCategory, 'all'>;
}[] = [
  { id: 'newsreader', label: 'Newsreader', sample: 'Editorial Serif', category: 'serif' },
  { id: 'source', label: 'Source Serif 4', sample: 'Broadsheet Press', category: 'serif' },
  { id: 'garamond', label: 'EB Garamond', sample: 'Classical Book', category: 'serif' },
  { id: 'spectral', label: 'Spectral', sample: 'Screen Serif', category: 'serif' },
  { id: 'lora', label: 'Lora', sample: 'Literary Warm', category: 'serif' },
  { id: 'baskerville', label: 'Baskerville', sample: 'Oxford Press', category: 'serif' },
  { id: 'cormorant', label: 'Cormorant', sample: 'Archival Display', category: 'serif' },
  { id: 'merriweather', label: 'Merriweather', sample: 'Book Slab', category: 'serif' },
  { id: 'sans', label: 'Jakarta Sans', sample: 'Clean Studio', category: 'sans' },
  { id: 'inter', label: 'Inter', sample: 'Analytic Neutral', category: 'sans' },
  { id: 'atkinson', label: 'Atkinson', sample: 'Hyperlegible', category: 'sans' },
  { id: 'mono', label: 'IBM Plex Mono', sample: 'Formal Logic', category: 'mono' },
];

const HEADING_OPTIONS: { id: HeadingFontId; label: string }[] = [
  { id: 'match', label: 'Match Body' },
  { id: 'newsreader', label: 'Newsreader' },
  { id: 'bricolage', label: 'Bricolage' },
  { id: 'fraunces', label: 'Fraunces' },
  { id: 'instrument', label: 'Instrument' },
  { id: 'playfair', label: 'Playfair' },
  { id: 'cormorant', label: 'Cormorant' },
  { id: 'baskerville', label: 'Baskerville' },
  { id: 'garamond', label: 'Garamond' },
  { id: 'merriweather', label: 'Merriweather' },
  { id: 'sans', label: 'Jakarta Sans' },
];

const SCOPE_OPTIONS: { id: TypographyScopeId; label: string }[] = [
  { id: 'prose', label: 'Reading & Concepts' },
  { id: 'global', label: 'Whole Studio UI' },
];

const SIZE_OPTIONS: { id: ReadingSizeId; label: string; pct: string }[] = [
  { id: 'compact', label: 'S', pct: '93%' },
  { id: 'standard', label: 'M', pct: '100%' },
  { id: 'comfortable', label: 'L', pct: '108%' },
  { id: 'large', label: 'XL', pct: '116%' },
  { id: 'xlarge', label: 'XXL', pct: '125%' },
];

const WEIGHT_OPTIONS: { id: ReadingWeightId; label: string }[] = [
  { id: 'regular', label: '400 Regular' },
  { id: 'medium', label: '500 Medium' },
  { id: 'semibold', label: '600 Bold' },
];

const TRACKING_OPTIONS: { id: ReadingTrackingId; label: string }[] = [
  { id: 'tight', label: 'Tight' },
  { id: 'normal', label: 'Normal' },
  { id: 'open', label: 'Open' },
  { id: 'wide', label: 'Wide' },
];

const LEADING_OPTIONS: { id: ReadingLeadingId; label: string }[] = [
  { id: 'snug', label: 'Snug' },
  { id: 'balanced', label: 'Balanced' },
  { id: 'airy', label: 'Airy' },
];

const MEASURE_OPTIONS: { id: ReadingMeasureId; label: string }[] = [
  { id: 'focused', label: 'Focused' },
  { id: 'standard', label: 'Standard' },
  { id: 'wide', label: 'Wide' },
  { id: 'full', label: 'Full' },
];

const ALIGN_OPTIONS: { id: ReadingAlignId; label: string }[] = [
  { id: 'left', label: 'Left Align' },
  { id: 'justify', label: 'Justified Book' },
];

export function TypographyPopover({
  settings,
  onChange,
  theme,
  onSelectTheme,
}: TypographyPopoverProps) {
  const [open, setOpen] = useState(false);
  const [fontCategory, setFontCategory] = useState<FontCategory>('all');
  const [moodFilter, setMoodFilter] = useState<MoodPolarityFilter>('all');
  const [syncMoodFonts, setSyncMoodFonts] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(() =>
    typeof document !== 'undefined' ? Boolean(document.fullscreenElement) : false,
  );
  const wrapRef = useRef<HTMLDivElement>(null);

  const visibleMoods = useMemo(() => {
    if (moodFilter === 'all') return DESIGN_MOODS;
    return DESIGN_MOODS.filter((m) => m.polarity === moodFilter);
  }, [moodFilter]);

  const handleSelectMood = (mood: DesignMoodMeta) => {
    if (!onSelectTheme) return;
    onSelectTheme(mood.id);
    if (syncMoodFonts) {
      onChange({
        ...settings,
        font: mood.recommendedFont,
        headingFont: mood.recommendedHeading,
      });
    }
  };

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    window.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKey);
      window.removeEventListener('mousedown', handleClickOutside);
    };
  }, [open]);

  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
      }
    } catch {
      // ignore browser fullscreen permission rejections
    }
  };

  const visibleFonts = useMemo(() => {
    if (fontCategory === 'all') return FONT_OPTIONS;
    return FONT_OPTIONS.filter((f) => f.category === fontCategory);
  }, [fontCategory]);

  const isModified =
    settings.font !== DEFAULT_TYPOGRAPHY.font ||
    settings.headingFont !== DEFAULT_TYPOGRAPHY.headingFont ||
    settings.scope !== DEFAULT_TYPOGRAPHY.scope ||
    settings.size !== DEFAULT_TYPOGRAPHY.size ||
    settings.weight !== DEFAULT_TYPOGRAPHY.weight ||
    settings.tracking !== DEFAULT_TYPOGRAPHY.tracking ||
    settings.leading !== DEFAULT_TYPOGRAPHY.leading ||
    settings.measure !== DEFAULT_TYPOGRAPHY.measure ||
    settings.layoutWidth !== DEFAULT_TYPOGRAPHY.layoutWidth ||
    settings.align !== DEFAULT_TYPOGRAPHY.align;

  const activeFontLabel =
    FONT_OPTIONS.find((f) => f.id === settings.font)?.label ?? settings.font;

  return (
    <div ref={wrapRef} className="typo-wrap">
      <button
        type="button"
        className={`topbar-typo-btn ${open || isModified ? 'is-active' : ''}`}
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label="Typography controls"
        title={`Display & Typography: ${activeFontLabel} · ${DESKTOP_WIDTH_VALUES[settings.layoutWidth]}`}
      >
        <SlidersHorizontal size={13} strokeWidth={1.9} aria-hidden="true" />
        <span>Aa</span>
      </button>

      {open && (
        <div
          className="typo-popover"
          role="dialog"
          aria-label="Reading Typography Controls"
        >
          <div className="typo-popover-head">
            <div>
              <span className="typo-popover-title">Display &amp; Typography Settings</span>
            </div>
            <div className="typo-popover-actions">
              {isModified && (
                <button
                  type="button"
                  className="typo-reset-btn"
                  onClick={() => onChange(DEFAULT_TYPOGRAPHY)}
                >
                  <RotateCcw size={11} strokeWidth={1.8} aria-hidden="true" />
                  <span>Reset</span>
                </button>
              )}
              <button
                type="button"
                className="typo-close-btn"
                onClick={() => setOpen(false)}
                aria-label="Close typography controls"
              >
                <X size={14} strokeWidth={1.8} />
              </button>
            </div>
          </div>

          {/* 0. Desktop Canvas Width & Browser Fullscreen */}
          <div className="typo-group">
            <div className="typo-group-head">
              <span className="typo-group-label">Desktop Canvas Mode</span>
              <span className="typo-group-val font-mono tabular">
                {DESKTOP_WIDTH_VALUES[settings.layoutWidth]}
              </span>
            </div>
            <div className="typo-canvas-row">
              <div
                className="typo-segmented"
                role="group"
                aria-label="Desktop canvas width"
                style={{ flex: 1 }}
              >
                {DESKTOP_WIDTH_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`typo-seg-btn ${settings.layoutWidth === opt.id ? 'is-active' : ''}`}
                    onClick={() => onChange({ ...settings, layoutWidth: opt.id })}
                    title={`${opt.label} (${opt.hint})`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className={`fullscreen-toggle-btn ${isFullscreen ? 'is-active' : ''}`}
                onClick={toggleFullscreen}
                title={isFullscreen ? 'Exit browser fullscreen' : 'Enter browser fullscreen (F11)'}
                aria-pressed={isFullscreen}
              >
                {isFullscreen ? (
                  <Minimize2 size={13} strokeWidth={1.9} aria-hidden="true" />
                ) : (
                  <Maximize2 size={13} strokeWidth={1.9} aria-hidden="true" />
                )}
                <span>{isFullscreen ? 'Exit' : 'Fullscreen'}</span>
              </button>
            </div>
          </div>

          {theme && onSelectTheme && (
            <div className="typo-group">
              <div className="mood-section-bar">
                <span className="typo-group-label">
                  Website Design Mood ({DESIGN_MOODS.length})
                </span>
                <div className="mood-controls-row">
                  <button
                    type="button"
                    className={`mood-sync-btn ${syncMoodFonts ? 'is-active' : ''}`}
                    onClick={() => setSyncMoodFonts((prev) => !prev)}
                    aria-pressed={syncMoodFonts}
                    title="Pair recommended display & reading typefaces when switching moods"
                  >
                    <span>Pair Fonts</span>
                  </button>
                  <div
                    className="typo-cat-pills"
                    role="group"
                    aria-label="Filter website moods by brightness"
                  >
                    {(['all', 'light', 'dark'] as const).map((pol) => (
                      <button
                        key={pol}
                        type="button"
                        className={`typo-cat-pill ${moodFilter === pol ? 'is-active' : ''}`}
                        onClick={() => setMoodFilter(pol)}
                      >
                        {pol === 'all' ? 'All' : pol === 'light' ? 'Light' : 'Dark'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div
                className="mood-grid"
                role="group"
                aria-label="Website design mood presets"
              >
                {visibleMoods.map((mood) => {
                  const isSelected = theme === mood.id;
                  return (
                    <button
                      key={mood.id}
                      type="button"
                      className={`mood-card ${isSelected ? 'is-active' : ''}`}
                      onClick={() => handleSelectMood(mood)}
                      aria-pressed={isSelected}
                      title={`${mood.name} (${mood.inspiration}) — ${mood.geometry}`}
                    >
                      <div className="mood-card-head">
                        <span className="mood-card-name">{mood.name}</span>
                        <span className="mood-swatch-strip" aria-hidden="true">
                          <span
                            className="mood-dot"
                            style={{
                              backgroundColor: mood.swatches.ground,
                              borderRadius: mood.radiusPreview,
                            }}
                          />
                          <span
                            className="mood-dot"
                            style={{
                              backgroundColor: mood.swatches.surface,
                              borderRadius: mood.radiusPreview,
                            }}
                          />
                          <span
                            className="mood-dot"
                            style={{
                              backgroundColor: mood.swatches.accent,
                              borderRadius: mood.radiusPreview,
                            }}
                          />
                        </span>
                      </div>
                      <span className="mood-card-vibe">{mood.vibe}</span>
                      <span className="mood-card-meta">
                        {mood.polarity === 'dark' ? 'Dark' : 'Light'} · {mood.inspiration}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="typo-preview-box">
            <div className="typo-preview-heading">Functionalism · Multiple Realizability</div>
            <p className="typo-preview-text">
              <RichText text="Mental states are individuated by *causal role*, not physical constitution `M → (P₁ ∨ P₂)` (Putnam 1967)." />
            </p>
          </div>

          {/* 1. Apply Scope */}
          <div className="typo-group">
            <div className="typo-group-label">Apply Typeface To</div>
            <div
              className="typo-segmented"
              role="group"
              aria-label="Typography scope"
            >
              {SCOPE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`typo-seg-btn ${settings.scope === opt.id ? 'is-active' : ''}`}
                  onClick={() => onChange({ ...settings, scope: opt.id })}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Prose / Body Typeface (11 families) */}
          <div className="typo-group">
            <div className="typo-group-head">
              <span className="typo-group-label">
                Body &amp; Concept Typeface ({FONT_OPTIONS.length})
              </span>
              <div
                className="typo-cat-pills"
                role="group"
                aria-label="Filter typefaces by family"
              >
                {(['all', 'serif', 'sans', 'mono'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`typo-cat-pill ${fontCategory === cat ? 'is-active' : ''}`}
                    onClick={() => setFontCategory(cat)}
                  >
                    {cat === 'all'
                      ? 'All'
                      : cat === 'serif'
                        ? 'Serif'
                        : cat === 'sans'
                          ? 'Sans'
                          : 'Mono'}
                  </button>
                ))}
              </div>
            </div>
            <div
              className="typo-font-grid"
              role="group"
              aria-label="Reading typeface"
            >
              {visibleFonts.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`typo-font-btn ${settings.font === opt.id ? 'is-active' : ''}`}
                  onClick={() => onChange({ ...settings, font: opt.id })}
                  style={{ fontFamily: READING_FONT_VALUES[opt.id] }}
                >
                  <span className="typo-font-name">{opt.label}</span>
                  <span className="typo-font-hint">{opt.sample}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 3. Heading Font Pairing */}
          <div className="typo-group">
            <div className="typo-group-label">Heading &amp; Title Font</div>
            <div
              className="typo-chip-grid"
              role="group"
              aria-label="Heading typeface"
            >
              {HEADING_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`typo-chip-btn ${settings.headingFont === opt.id ? 'is-active' : ''}`}
                  onClick={() => onChange({ ...settings, headingFont: opt.id })}
                  style={{
                    fontFamily:
                      opt.id === 'match'
                        ? READING_FONT_VALUES[settings.font]
                        : HEADING_FONT_VALUES[opt.id],
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* 4. Text Size */}
          <div className="typo-group">
            <div className="typo-group-head">
              <span className="typo-group-label">Text Size</span>
              <span className="typo-group-val font-mono tabular">
                {Math.round(Number(READING_SIZE_VALUES[settings.size]) * 100)}%
              </span>
            </div>
            <div
              className="typo-segmented"
              role="group"
              aria-label="Reading text size"
            >
              {SIZE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`typo-seg-btn tabular ${settings.size === opt.id ? 'is-active' : ''}`}
                  onClick={() => onChange({ ...settings, size: opt.id })}
                  title={`${opt.pct} reading scale`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* 5. Weight & Alignment */}
          <div className="typo-split">
            <div className="typo-group">
              <div className="typo-group-head">
                <span className="typo-group-label">Weight</span>
                <span className="typo-group-val font-mono tabular">
                  {READING_WEIGHT_VALUES[settings.weight]}
                </span>
              </div>
              <div
                className="typo-segmented"
                role="group"
                aria-label="Font weight"
              >
                {WEIGHT_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`typo-seg-btn ${settings.weight === opt.id ? 'is-active' : ''}`}
                    onClick={() => onChange({ ...settings, weight: opt.id })}
                  >
                    {opt.id === 'regular'
                      ? '400'
                      : opt.id === 'medium'
                        ? '500'
                        : '600'}
                  </button>
                ))}
              </div>
            </div>

            <div className="typo-group">
              <div className="typo-group-head">
                <span className="typo-group-label">Alignment</span>
              </div>
              <div
                className="typo-segmented"
                role="group"
                aria-label="Prose alignment"
              >
                {ALIGN_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`typo-seg-btn ${settings.align === opt.id ? 'is-active' : ''}`}
                    onClick={() => onChange({ ...settings, align: opt.id })}
                  >
                    {opt.id === 'left' ? 'Left' : 'Justify'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 6. Letter Spacing / Tracking */}
          <div className="typo-group">
            <div className="typo-group-head">
              <span className="typo-group-label">Letter Spacing</span>
              <span className="typo-group-val font-mono tabular">
                {READING_TRACKING_VALUES[settings.tracking]}
              </span>
            </div>
            <div
              className="typo-segmented"
              role="group"
              aria-label="Letter spacing"
            >
              {TRACKING_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`typo-seg-btn ${settings.tracking === opt.id ? 'is-active' : ''}`}
                  onClick={() => onChange({ ...settings, tracking: opt.id })}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* 7. Line Rhythm & Column Measure */}
          <div className="typo-group">
            <div className="typo-group-head">
              <span className="typo-group-label">Line Rhythm</span>
              <span className="typo-group-val font-mono tabular">
                {READING_LEADING_VALUES[settings.leading]}
              </span>
            </div>
            <div
              className="typo-segmented"
              role="group"
              aria-label="Line spacing"
            >
              {LEADING_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`typo-seg-btn ${settings.leading === opt.id ? 'is-active' : ''}`}
                  onClick={() => onChange({ ...settings, leading: opt.id })}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="typo-group">
            <div className="typo-group-head">
              <span className="typo-group-label">Prose Column Width (Measure)</span>
              <span className="typo-group-val font-mono tabular">
                {settings.measure === 'full' ? '100%' : READING_MEASURE_VALUES[settings.measure]}
              </span>
            </div>
            <div
              className="typo-segmented"
              role="group"
              aria-label="Reading column width"
            >
              {MEASURE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`typo-seg-btn ${settings.measure === opt.id ? 'is-active' : ''}`}
                  onClick={() => onChange({ ...settings, measure: opt.id })}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
