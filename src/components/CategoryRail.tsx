import { useEffect } from 'react';
import { BookOpen, ExternalLink, RotateCcw, X } from 'lucide-react';
import {
  CODEX_NETWORK,
  COMPANION_LIBRARIES,
  buildCodexHref,
} from '../data/codexNetwork';
import { DESIGN_MOODS } from '../data/designMoods';
import type { BookSourceId, PrimaryCategoryId } from '../types/booklist';
import type { ThemeId, TypographySettings } from '../utils/storage';

interface CategoryRailProps {
  isOpen: boolean;
  onClose: () => void;
  selectedCategory: PrimaryCategoryId;
  onSelectCategory: (cat: PrimaryCategoryId) => void;
  categoryCounts: Record<string, number>;
  totalCount: number;
  selectedSource: BookSourceId | 'all';
  onSelectSource: (src: BookSourceId | 'all') => void;
  onlyCornerstone: boolean;
  onToggleCornerstone: () => void;
  onlyOpenAccess: boolean;
  onToggleOpenAccess: () => void;
  onResetFilters: () => void;
  theme: ThemeId;
  onSelectTheme: (t: ThemeId) => void;
  typography: TypographySettings;
}

const CATEGORIES: Array<{ id: PrimaryCategoryId; label: string; desc: string }> = [
  { id: 'all', label: 'All Domains & Traditions', desc: 'Complete unified primary catalog' },
  {
    id: 'neuroscience',
    label: 'Neuroscience & Neurophilosophy',
    desc: 'Neuro Study (EN/HI) · Craver · Clark · Churchland · Metzinger · Predictive Mind',
  },
  {
    id: 'mind-cogsci',
    label: 'Philosophy of Mind & CogSci',
    desc: 'Consciousness · 4E Cognition · Phenomenology · Representation · Self',
  },
  {
    id: 'ai-tech',
    label: 'Philosophy of AI, XAI & Ethics',
    desc: 'Interpretability · Deep Learning · LLMs · AI Alignment & Tech Ethics',
  },
  {
    id: 'science-epistemology',
    label: 'Philosophy of Science & Explanation',
    desc: 'Mechanisms · Causation · Confirmation · Realism · Biology',
  },
  {
    id: 'buddhist-abhidhamma',
    label: 'Buddhist Philosophy & Abhidhamma',
    desc: '7 Pitaka Treatises · Visuddhimagga · Madhyamaka · Yogacara · Pramana',
  },
  {
    id: 'western-global-classics',
    label: 'Western & Global Classics',
    desc: 'Plato · Aristotle · Kant · Spinoza · Hume · Wittgenstein · Upanishads',
  },
];

const SOURCES: Array<{ id: BookSourceId | 'all'; label: string }> = [
  { id: 'all', label: 'All Integrated Sources' },
  { id: 'neuro-study-library', label: 'Neuro Study Library (7 EN/HI Texts)' },
  { id: 'books-reader', label: 'Primary Books Reader (382 Monographs)' },
  { id: 'research-canon', label: 'Research Canon & Syllabi' },
  { id: 'open-access', label: 'Open-Access / Free Full Texts' },
  { id: 'abhidhamma-library', label: 'Abhidhamma & Tipitaka Library' },
  { id: 'sophos-canon', label: 'Sophos Philosophical Canon' },
];

export function CategoryRail({
  isOpen,
  onClose,
  selectedCategory,
  onSelectCategory,
  categoryCounts,
  totalCount,
  selectedSource,
  onSelectSource,
  onlyCornerstone,
  onToggleCornerstone,
  onlyOpenAccess,
  onToggleOpenAccess,
  onResetFilters,
  theme,
  onSelectTheme,
  typography,
}: CategoryRailProps) {
  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="suite-rail-backdrop" role="presentation" onClick={onClose}>
      <aside
        id="booklist-category-drawer"
        className="suite-rail-drawer"
        aria-label="Catalog filters and connected Codex libraries"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="suite-rail-header">
          <div className="suite-rail-brand-row">
            <div className="suite-rail-brand">
              <div className="suite-rail-logo" aria-hidden="true">
                <BookOpen size={15} />
              </div>
              <div>
                <div className="suite-rail-title">Codex Booklist</div>
                <div className="suite-rail-subtitle">Neuroscience &amp; All Philosophy</div>
              </div>
            </div>
            <button
              type="button"
              className="suite-rail-close"
              onClick={onClose}
              aria-label="Close library drawer"
            >
              <X size={16} />
            </button>
          </div>

          <div className="codex-rail-network" aria-label="Switch Codex studio">
            {CODEX_NETWORK.map((entry) =>
              entry.id === 'booklist' ? (
                <span key={entry.id} className="codex-rail-pill is-active" aria-current="page">
                  {entry.shortName}
                </span>
              ) : (
                <a
                  key={entry.id}
                  href={buildCodexHref(entry, theme, typography)}
                  className="codex-rail-pill"
                >
                  {entry.shortName}
                </a>
              ),
            )}
          </div>

          <div className="codex-rail-companions" aria-label="Direct library links">
            {COMPANION_LIBRARIES.slice(0, 3).map((lib) => (
              <a
                key={lib.id}
                href={lib.url}
                target="_blank"
                rel="noreferrer"
                className="codex-rail-companion-link"
              >
                <span>{lib.shortName}</span>
                <ExternalLink size={10} />
              </a>
            ))}
          </div>
        </div>

        <div className="suite-rail-scroll">
          <section className="suite-group">
            <div className="suite-group-header">
              <span>Domains &amp; Disciplines</span>
            </div>
            <div className="suite-group-list">
              {CATEGORIES.map((cat) => {
                const count = cat.id === 'all' ? totalCount : categoryCounts[cat.id] || 0;
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    className={`suite-row${active ? ' is-active' : ''}`}
                    onClick={() => {
                      onSelectCategory(cat.id);
                      onClose();
                    }}
                  >
                    <div className="suite-row-main">
                      <span className="suite-row-name">{cat.label}</span>
                      <span className="suite-row-sub">{cat.desc}</span>
                    </div>
                    <span className="suite-row-badge">{count}</span>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="suite-group">
            <div className="suite-group-header">
              <span>Filter by Source Collection</span>
            </div>
            <div className="booklist-drawer-chips">
              {SOURCES.map((src) => (
                <button
                  key={src.id}
                  type="button"
                  className={`booklist-chip${selectedSource === src.id ? ' is-active' : ''}`}
                  onClick={() => onSelectSource(src.id)}
                >
                  {src.label}
                </button>
              ))}
            </div>
          </section>

          <section className="suite-group">
            <div className="suite-group-header">
              <span>Quick Toggles</span>
            </div>
            <div className="booklist-drawer-toggles">
              <button
                type="button"
                className={`booklist-chip${onlyCornerstone ? ' is-active' : ''}`}
                onClick={onToggleCornerstone}
              >
                Cornerstone / Tier 1 Only
              </button>
              <button
                type="button"
                className={`booklist-chip${onlyOpenAccess ? ' is-active' : ''}`}
                onClick={onToggleOpenAccess}
              >
                Open-Access Direct Links Only
              </button>
              <button type="button" className="booklist-chip" onClick={onResetFilters}>
                <RotateCcw size={12} /> Reset All Filters
              </button>
            </div>
          </section>
        </div>

        <div className="suite-rail-footer">
          <span className="theme-switcher-label">Website Design Mood ({DESIGN_MOODS.length})</span>
          <div className="theme-switcher" role="group" aria-label="Website design mood">
            {DESIGN_MOODS.map((opt) => {
              const active = theme === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  className={`theme-btn${active ? ' is-active' : ''}`}
                  onClick={() => onSelectTheme(opt.id)}
                  title={`${opt.name} — ${opt.vibe}`}
                  aria-pressed={active}
                >
                  <span className="theme-swatch-row" aria-hidden="true">
                    <span className="theme-swatch" style={{ backgroundColor: opt.swatches.surface }} />
                    <span className="theme-swatch" style={{ backgroundColor: opt.swatches.ink }} />
                    <span className="theme-swatch" style={{ backgroundColor: opt.swatches.accent }} />
                  </span>
                  <span>{opt.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>
      </aside>
    </div>
  );
}
