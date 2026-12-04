import { useEffect, useRef, useState } from 'react';
import {
  BookMarked,
  Bookmark,
  Compass,
  Cpu,
  Globe,
  HelpCircle,
  Layers,
  Menu,
  X,
} from 'lucide-react';
import {
  CODEX_NETWORK,
  COMPANION_LIBRARIES,
  buildCodexHref,
} from '../data/codexNetwork';
import type { ThemeId, TypographySettings, UxArchitectureId } from '../utils/storage';
import { TypographyPopover } from './TypographyPopover';

export type BooklistTab =
  | 'catalog'
  | 'neuro'
  | 'mastercore'
  | 'openaccess'
  | 'questions'
  | 'shelf';

interface TopBarProps {
  activeTab: BooklistTab;
  onSelectTab: (tab: BooklistTab) => void;
  totalCount: number;
  filteredCount: number;
  shelfCount: number;
  isRailOpen: boolean;
  onToggleRail: () => void;
  typography: TypographySettings;
  onChangeTypography: (next: TypographySettings) => void;
  theme: ThemeId;
  onSelectTheme: (theme: ThemeId) => void;
  ux: UxArchitectureId;
  onSelectUx: (ux: UxArchitectureId) => void;
}

const TABS: Array<{ id: BooklistTab; label: string; icon: typeof Layers }> = [
  { id: 'catalog', label: 'All Books', icon: Layers },
  { id: 'neuro', label: 'Neuro (EN/HI)', icon: Compass },
  { id: 'mastercore', label: 'Master Core', icon: BookMarked },
  { id: 'openaccess', label: 'Open Access', icon: Globe },
  { id: 'questions', label: 'Research Map', icon: HelpCircle },
  { id: 'shelf', label: 'My Shelf', icon: Bookmark },
];

export function TopBar({
  activeTab,
  onSelectTab,
  totalCount,
  filteredCount,
  shelfCount,
  isRailOpen,
  onToggleRail,
  typography,
  onChangeTypography,
  theme,
  onSelectTheme,
  ux,
  onSelectUx,
}: TopBarProps) {
  const [networkOpen, setNetworkOpen] = useState(false);
  const networkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!networkOpen) return;
    function onDocClick(e: MouseEvent) {
      if (networkRef.current && !networkRef.current.contains(e.target as Node)) {
        setNetworkOpen(false);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setNetworkOpen(false);
    }
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [networkOpen]);

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          type="button"
          className="topbar-icon-btn"
          onClick={onToggleRail}
          aria-expanded={isRailOpen}
          aria-controls="booklist-category-drawer"
          aria-label={isRailOpen ? 'Close library drawer' : 'Open library drawer'}
          title="Open domain & source filters"
        >
          {isRailOpen ? <X size={16} /> : <Menu size={16} />}
        </button>

        <div className="topbar-suite-pill" title="Unified Neuroscience & Philosophy Primary Canon">
          <Cpu size={14} className="topbar-suite-icon" />
          <span className="topbar-suite-num">Codex</span>
          <span className="topbar-suite-title">Master Booklist</span>
        </div>
      </div>

      <nav className="topbar-tabs" aria-label="Booklist views">
        {TABS.map((t) => {
          const Icon = t.icon;
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              className={`topbar-tab${active ? ' is-active' : ''}`}
              aria-current={active ? 'page' : undefined}
              onClick={() => onSelectTab(t.id)}
            >
              <Icon size={14} />
              <span>{t.label}</span>
              {t.id === 'shelf' && shelfCount > 0 ? (
                <span className="topbar-tab-badge">{shelfCount}</span>
              ) : null}
            </button>
          );
        })}
      </nav>

      <div className="topbar-right">
        <span className="topbar-count-pill" title="Matching works in current view">
          {filteredCount} / {totalCount}
        </span>

        <div className="topbar-popover-anchor" ref={networkRef}>
          <button
            type="button"
            className={`topbar-icon-btn topbar-network-btn${networkOpen ? ' is-open' : ''}`}
            onClick={() => setNetworkOpen((v) => !v)}
            aria-expanded={networkOpen}
            aria-label="Switch Codex studio or connected library"
            title="Integrated Codex Studios & Libraries"
          >
            <Globe size={15} />
            <span className="topbar-network-label">Codexes</span>
          </button>

          {networkOpen ? (
            <div className="codex-network-popover" role="dialog" aria-label="Integrated Codex Network">
              <div className="codex-network-head">
                <span className="codex-network-title">Integrated Codex Ecosystem</span>
                <span className="codex-network-sub">
                  Theme ({theme}) & layout sync across studios
                </span>
              </div>

              <div className="codex-network-group-label">Interactive Mastery &amp; Booklist Studios</div>
              <div className="codex-network-list">
                {CODEX_NETWORK.map((entry) => {
                  const isCurrent = entry.id === 'booklist';
                  if (isCurrent) {
                    return (
                      <div key={entry.id} className="codex-network-item is-current">
                        <div className="codex-network-item-top">
                          <span className="codex-network-item-name">{entry.name}</span>
                          <span className="codex-network-badge">Current</span>
                        </div>
                        <span className="codex-network-item-meta">{entry.coverage}</span>
                        <span className="codex-network-item-desc">{entry.tagline}</span>
                      </div>
                    );
                  }
                  return (
                    <a
                      key={entry.id}
                      href={buildCodexHref(entry, theme, typography, ux)}
                      className="codex-network-item"
                    >
                      <div className="codex-network-item-top">
                        <span className="codex-network-item-name">{entry.name}</span>
                        <span className="codex-network-item-meta">{entry.coverage} ↗</span>
                      </div>
                      <span className="codex-network-item-desc">{entry.tagline}</span>
                    </a>
                  );
                })}
              </div>

              <div className="codex-network-group-label">Connected Readers, Repos &amp; Q-Banks</div>
              <div className="codex-network-list">
                {COMPANION_LIBRARIES.map((lib) => (
                  <a
                    key={lib.id}
                    href={lib.url}
                    target="_blank"
                    rel="noreferrer"
                    className="codex-network-item"
                  >
                    <div className="codex-network-item-top">
                      <span className="codex-network-item-name">{lib.name}</span>
                      <span className="codex-network-item-meta">
                        {lib.access} · {lib.coverage} ↗
                      </span>
                    </div>
                    <span className="codex-network-item-desc">{lib.tagline}</span>
                  </a>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        <TypographyPopover
          settings={typography}
          onChange={onChangeTypography}
          theme={theme}
          onSelectTheme={onSelectTheme}
          ux={ux}
          onSelectUx={onSelectUx}
        />
      </div>
    </header>
  );
}
