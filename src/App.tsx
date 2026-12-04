import { useEffect, useMemo, useState } from 'react';
import { ExternalLink, Globe, Lock, RotateCcw, Search } from 'lucide-react';
import rawCatalog from './data/booklistCatalog.json';
import {
  CODEX_NETWORK,
  COMPANION_LIBRARIES,
  buildCodexHref,
} from './data/codexNetwork';
import type {
  BookCatalogItem,
  BookSourceId,
  BooklistCatalog,
  PrimaryCategoryId,
} from './types/booklist';
import {
  DESKTOP_WIDTH_VALUES,
  HEADING_FONT_VALUES,
  READING_FONT_VALUES,
  READING_LEADING_VALUES,
  READING_MEASURE_VALUES,
  READING_SIZE_VALUES,
  READING_TRACKING_VALUES,
  READING_WEIGHT_VALUES,
  type ThemeId,
  type TypographySettings,
  type UxArchitectureId,
  loadBookmarks,
  loadTheme,
  loadTypography,
  loadUxMode,
  saveBookmarks,
  saveTheme,
  saveTypography,
  saveUxMode,
} from './utils/storage';
import { TopBar, type BooklistTab } from './components/TopBar';
import { CategoryRail } from './components/CategoryRail';
import { BookCard } from './components/BookCard';

const CATALOG = rawCatalog as BooklistCatalog;

const CATEGORY_TABS: Array<{ id: PrimaryCategoryId; label: string }> = [
  { id: 'all', label: 'All Domains' },
  { id: 'neuroscience', label: 'Neuroscience & Neurophilosophy' },
  { id: 'mind-cogsci', label: 'Mind & CogSci' },
  { id: 'ai-tech', label: 'AI & Ethics' },
  { id: 'science-epistemology', label: 'Science & Explanation' },
  { id: 'buddhist-abhidhamma', label: 'Buddhist & Abhidhamma' },
  { id: 'western-global-classics', label: 'Western & Global Classics' },
];

type SortMode = 'curated' | 'title' | 'year-desc' | 'pages-desc';

const PAGE_STEP = 60;

export function App() {
  const [theme, setTheme] = useState<ThemeId>(() => loadTheme());
  const [ux, setUx] = useState<UxArchitectureId>(() => loadUxMode(theme));
  const [typography, setTypography] = useState<TypographySettings>(() => loadTypography());
  const [activeTab, setActiveTab] = useState<BooklistTab>('catalog');
  const [selectedCategory, setSelectedCategory] = useState<PrimaryCategoryId>('all');
  const [selectedSource, setSelectedSource] = useState<BookSourceId | 'all'>('all');
  const [query, setQuery] = useState('');
  const [onlyCornerstone, setOnlyCornerstone] = useState(false);
  const [onlyOpenAccess, setOnlyOpenAccess] = useState(false);
  const [sortBy, setSortBy] = useState<SortMode>('curated');
  const [visibleLimit, setVisibleLimit] = useState(PAGE_STEP);
  const [isRailOpen, setIsRailOpen] = useState(false);
  const [bookmarks, setBookmarks] = useState<string[]>(() => loadBookmarks());

  const bookmarkSet = useMemo(() => new Set(bookmarks), [bookmarks]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-ux', ux);
    saveUxMode(ux);
  }, [ux]);

  useEffect(() => {
    const root = document.documentElement;
    const bodyFont = READING_FONT_VALUES[typography.font];
    const headingFont =
      typography.headingFont === 'match'
        ? bodyFont
        : HEADING_FONT_VALUES[typography.headingFont];
    root.style.setProperty('--reading-font', bodyFont);
    root.style.setProperty('--heading-font', headingFont);
    root.style.setProperty(
      '--ui-font',
      typography.scope === 'global' ? bodyFont : 'var(--mood-ui-font, var(--font-sans))',
    );
    root.style.setProperty('--reading-size-scale', READING_SIZE_VALUES[typography.size]);
    root.style.setProperty('--reading-leading', READING_LEADING_VALUES[typography.leading]);
    root.style.setProperty('--reading-measure', READING_MEASURE_VALUES[typography.measure]);
    root.style.setProperty('--workbench-max-width', DESKTOP_WIDTH_VALUES[typography.layoutWidth]);
    root.style.setProperty('--reading-weight', READING_WEIGHT_VALUES[typography.weight]);
    root.style.setProperty('--reading-tracking', READING_TRACKING_VALUES[typography.tracking]);
    root.style.setProperty('--reading-align', typography.align);
    root.setAttribute('data-typography-scope', typography.scope);
    root.setAttribute('data-layout-width', typography.layoutWidth);
    saveTypography(typography);
  }, [typography]);

  useEffect(() => {
    saveBookmarks(bookmarks);
  }, [bookmarks]);

  function toggleBookmark(id: string) {
    setBookmarks((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  function resetAllFilters() {
    setSelectedCategory('all');
    setSelectedSource('all');
    setQuery('');
    setOnlyCornerstone(false);
    setOnlyOpenAccess(false);
    setSortBy('curated');
    setVisibleLimit(PAGE_STEP);
  }

  function handleSelectTab(tab: BooklistTab) {
    setActiveTab(tab);
    setVisibleLimit(PAGE_STEP);
  }

  const filteredBooks = useMemo<BookCatalogItem[]>(() => {
    const q = query.trim().toLowerCase();
    const list = CATALOG.items.filter((book) => {
      if (activeTab === 'neuro' && book.primaryCategory !== 'neuroscience') return false;
      if (activeTab === 'mastercore' && !book.masterCore) return false;
      if (activeTab === 'openaccess' && !book.openAccessUrl && !book.readerUrl) return false;
      if (activeTab === 'shelf' && !bookmarkSet.has(book.id)) return false;

      if (selectedCategory !== 'all' && book.primaryCategory !== selectedCategory) return false;
      if (selectedSource !== 'all' && !book.sources.includes(selectedSource)) return false;
      if (onlyCornerstone && !book.cornerstone) return false;
      if (onlyOpenAccess && !book.openAccessUrl) return false;

      if (q) {
        const hay = `${book.title} ${book.subtitleHi || ''} ${book.author} ${book.displayCategory} ${book.subsection || ''} ${book.notes || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'curated') return list;
    const copy = [...list];
    if (sortBy === 'title') {
      copy.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === 'year-desc') {
      copy.sort((a, b) => (b.year ?? -9999) - (a.year ?? -9999));
    } else if (sortBy === 'pages-desc') {
      copy.sort((a, b) => (b.pages ?? -1) - (a.pages ?? -1));
    }
    return copy;
  }, [
    activeTab,
    bookmarkSet,
    onlyCornerstone,
    onlyOpenAccess,
    query,
    selectedCategory,
    selectedSource,
    sortBy,
  ]);

  const displayedBooks = useMemo(
    () => filteredBooks.slice(0, visibleLimit),
    [filteredBooks, visibleLimit],
  );

  const neuroStudySeven = useMemo(
    () => CATALOG.items.filter((b) => b.sources.includes('neuro-study-library')),
    [],
  );

  const questionsByDomain = useMemo(() => {
    const grouped = new Map<string, string[]>();
    for (const rq of CATALOG.researchQuestions) {
      if (!grouped.has(rq.domain)) grouped.set(rq.domain, []);
      grouped.get(rq.domain)!.push(rq.question);
    }
    return Array.from(grouped.entries());
  }, []);

  return (
    <div className="app-shell" data-layout-width={typography.layoutWidth}>
      <TopBar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        totalCount={CATALOG.stats.total}
        filteredCount={activeTab === 'questions' ? CATALOG.researchQuestions.length : filteredBooks.length}
        shelfCount={bookmarks.length}
        isRailOpen={isRailOpen}
        onToggleRail={() => setIsRailOpen((v) => !v)}
        typography={typography}
        onChangeTypography={setTypography}
        theme={theme}
        onSelectTheme={setTheme}
        ux={ux}
        onSelectUx={setUx}
      />

      <CategoryRail
        isOpen={isRailOpen}
        onClose={() => setIsRailOpen(false)}
        selectedCategory={selectedCategory}
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          setActiveTab('catalog');
          setVisibleLimit(PAGE_STEP);
        }}
        categoryCounts={CATALOG.stats.categoryCounts}
        totalCount={CATALOG.stats.total}
        selectedSource={selectedSource}
        onSelectSource={(src) => {
          setSelectedSource(src);
          setActiveTab('catalog');
          setVisibleLimit(PAGE_STEP);
        }}
        onlyCornerstone={onlyCornerstone}
        onToggleCornerstone={() => setOnlyCornerstone((v) => !v)}
        onlyOpenAccess={onlyOpenAccess}
        onToggleOpenAccess={() => setOnlyOpenAccess((v) => !v)}
        onResetFilters={resetAllFilters}
        theme={theme}
        onSelectTheme={setTheme}
        typography={typography}
      />

      <main className="codex-workbench">
        <section className="booklist-hero">
          <div className="booklist-hero-main">
            <span className="booklist-eyebrow">
              Unified Primary Canon · Zero Proprietary Leakage · Synced Across All Codex Studios
            </span>
            <h1 className="booklist-hero-title">
              Neuroscience &amp; All Philosophical Books
            </h1>
            <p className="booklist-hero-desc">
              Unified bibliography combining the 7 bilingual English/Hindi textbooks of the{' '}
              <strong>Neuro Study Library</strong>, 382 monographs from{' '}
              <strong>Primary Books Reader (Aetheria)</strong>, the 809-work{' '}
              <strong>Mind, Cognitive Science, Neuroscience, Science &amp; AI Canon</strong>, verified{' '}
              <strong>Open-Access (Archive.org / OAPEN / Springer OA)</strong> editions, and the{' '}
              <strong>Abhidhamma, Tipitaka &amp; Western/Indian Classics</strong> canons.
            </p>
          </div>

          <div className="booklist-stat-grid">
            <button
              type="button"
              className="booklist-stat-card"
              onClick={() => {
                setSelectedCategory('all');
                setSelectedSource('all');
                handleSelectTab('catalog');
              }}
            >
              <span className="booklist-stat-val">{CATALOG.stats.total}</span>
              <span className="booklist-stat-label">Unified Primary Works</span>
            </button>
            <button
              type="button"
              className="booklist-stat-card"
              onClick={() => {
                setSelectedCategory('all');
                setSelectedSource('all');
                handleSelectTab('neuro');
              }}
            >
              <span className="booklist-stat-val">
                {CATALOG.stats.categoryCounts.neuroscience || 0}
              </span>
              <span className="booklist-stat-label">Neuroscience &amp; Neurophil</span>
            </button>
            <button
              type="button"
              className="booklist-stat-card"
              onClick={() => handleSelectTab('openaccess')}
            >
              <span className="booklist-stat-val">
                {CATALOG.items.filter((i) => Boolean(i.openAccessUrl)).length}
              </span>
              <span className="booklist-stat-label">Direct Open-Access Links</span>
            </button>
            <button
              type="button"
              className="booklist-stat-card"
              onClick={() => handleSelectTab('mastercore')}
            >
              <span className="booklist-stat-val">
                {CATALOG.items.filter((i) => i.masterCore).length}
              </span>
              <span className="booklist-stat-label">Master Core Texts</span>
            </button>
          </div>
        </section>

        {activeTab === 'neuro' ? (
          <section className="booklist-neuro-banner">
            <div className="booklist-neuro-banner-top">
              <div>
                <h2>Neuro Study Library · 7 Bilingual (English + Hindi) Textbooks</h2>
                <p>
                  Owner-private interactive reader hosted separately for licensed study texts. Click any
                  textbook below to open its bilingual EN/HI chapter view directly.
                </p>
              </div>
              <div className="booklist-neuro-banner-links">
                <a
                  href="https://neuro-study-private.savoryrain2.chatgpt.site/"
                  target="_blank"
                  rel="noreferrer"
                  className="booklist-action-btn is-primary"
                >
                  <Lock size={13} /> Open Neuro Study Reader <ExternalLink size={12} />
                </a>
                <a
                  href="https://github.com/anshuk-dev/neuro-study-library"
                  target="_blank"
                  rel="noreferrer"
                  className="booklist-action-btn"
                >
                  Private Repo <ExternalLink size={12} />
                </a>
              </div>
            </div>
            <div className="booklist-neuro-strip">
              {neuroStudySeven.map((book) => (
                <a
                  key={book.id}
                  href={book.readerUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="booklist-neuro-pill"
                >
                  <span className="booklist-neuro-pill-title">{book.title}</span>
                  <span className="booklist-neuro-pill-hi">{book.subtitleHi}</span>
                  <span className="booklist-neuro-pill-meta">
                    {book.author} · {book.pages ? `${book.pages} pp.` : 'Bilingual'} ↗
                  </span>
                </a>
              ))}
            </div>
          </section>
        ) : null}

        {activeTab === 'questions' ? (
          <section className="booklist-questions-section">
            <div className="booklist-section-head">
              <div>
                <h2>Research Question Map ({CATALOG.researchQuestions.length} Core Questions)</h2>
                <p>
                  Key thesis questions spanning Philosophy of Science, Explanation, Mind, Cognitive
                  Science, Neuroscience, AI, and AI Ethics. Click any domain to jump straight to its
                  books or practice suites.
                </p>
              </div>
            </div>
            <div className="booklist-questions-grid">
              {questionsByDomain.map(([domain, qs]) => (
                <article key={domain} className="booklist-question-card">
                  <div className="booklist-question-head">
                    <h3>{domain}</h3>
                    <button
                      type="button"
                      className="booklist-action-btn"
                      onClick={() => {
                        setQuery(domain.split(' ')[0] || '');
                        setSelectedCategory('all');
                        setActiveTab('catalog');
                      }}
                    >
                      Find Related Books
                    </button>
                  </div>
                  <ol className="booklist-question-list">
                    {qs.map((q) => (
                      <li key={q}>{q}</li>
                    ))}
                  </ol>
                </article>
              ))}
            </div>
          </section>
        ) : (
          <>
            <section className="booklist-controls" aria-label="Search and filters">
              <div className="booklist-search-row">
                <label className="booklist-search-box">
                  <Search size={15} className="booklist-search-icon" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      setVisibleLimit(PAGE_STEP);
                    }}
                    placeholder="Search title, author, Hindi title, Craver, Clark, Abhidhamma, Mechanistic, XAI..."
                    aria-label="Search books and papers"
                  />
                </label>

                <div className="booklist-sort-group">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortMode)}
                    aria-label="Sort catalog"
                    className="booklist-select"
                  >
                    <option value="curated">Sort: Curated Priority</option>
                    <option value="title">Sort: Title (A–Z)</option>
                    <option value="year-desc">Sort: Year (Newest)</option>
                    <option value="pages-desc">Sort: Length (Longest)</option>
                  </select>

                  <button
                    type="button"
                    className={`booklist-chip${onlyCornerstone ? ' is-active' : ''}`}
                    onClick={() => setOnlyCornerstone((v) => !v)}
                  >
                    Cornerstone
                  </button>

                  <button
                    type="button"
                    className={`booklist-chip${onlyOpenAccess ? ' is-active' : ''}`}
                    onClick={() => setOnlyOpenAccess((v) => !v)}
                  >
                    <Globe size={12} /> Open Access
                  </button>

                  {selectedCategory !== 'all' ||
                  selectedSource !== 'all' ||
                  query ||
                  onlyCornerstone ||
                  onlyOpenAccess ? (
                    <button type="button" className="booklist-chip" onClick={resetAllFilters}>
                      <RotateCcw size={12} /> Reset
                    </button>
                  ) : null}
                </div>
              </div>

              {activeTab !== 'neuro' ? (
                <div className="booklist-category-strip" role="tablist" aria-label="Filter by discipline">
                  {CATEGORY_TABS.map((tab) => {
                    const count =
                      tab.id === 'all'
                        ? CATALOG.stats.total
                        : CATALOG.stats.categoryCounts[tab.id] || 0;
                    const active = selectedCategory === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        className={`booklist-cat-pill${active ? ' is-active' : ''}`}
                        onClick={() => {
                          setSelectedCategory(tab.id);
                          setVisibleLimit(PAGE_STEP);
                        }}
                      >
                        <span>{tab.label}</span>
                        <span className="booklist-cat-count">{count}</span>
                      </button>
                    );
                  })}
                </div>
              ) : null}
            </section>

            {displayedBooks.length === 0 ? (
              <div className="booklist-empty">
                <p>
                  {activeTab === 'shelf'
                    ? 'Your reading shelf is empty. Bookmark any book or treatise to save it here locally.'
                    : 'No titles match the active search or filters.'}
                </p>
                {activeTab === 'shelf' ? (
                  <button
                    type="button"
                    className="booklist-action-btn is-primary"
                    onClick={() => handleSelectTab('catalog')}
                  >
                    Browse All {CATALOG.stats.total} Works
                  </button>
                ) : (
                  <button
                    type="button"
                    className="booklist-action-btn is-primary"
                    onClick={resetAllFilters}
                  >
                    Reset Filters
                  </button>
                )}
              </div>
            ) : (
              <>
                <section className="booklist-grid" aria-label="Book catalog results">
                  {displayedBooks.map((book) => (
                    <BookCard
                      key={book.id}
                      book={book}
                      isSaved={bookmarkSet.has(book.id)}
                      onToggleSave={toggleBookmark}
                      theme={theme}
                      typography={typography}
                    />
                  ))}
                </section>

                {filteredBooks.length > displayedBooks.length ? (
                  <div className="booklist-pagination">
                    <span className="booklist-pagination-meta">
                      Showing {displayedBooks.length} of {filteredBooks.length} works
                    </span>
                    <div className="booklist-pagination-btns">
                      <button
                        type="button"
                        className="booklist-action-btn is-primary"
                        onClick={() => setVisibleLimit((v) => v + PAGE_STEP)}
                      >
                        Load {Math.min(PAGE_STEP, filteredBooks.length - displayedBooks.length)} More
                      </button>
                      <button
                        type="button"
                        className="booklist-action-btn"
                        onClick={() => setVisibleLimit(filteredBooks.length)}
                      >
                        Show All {filteredBooks.length}
                      </button>
                    </div>
                  </div>
                ) : null}
              </>
            )}
          </>
        )}

        <footer className="codex-ecosystem-footer" aria-label="Integrated Codex Ecosystem">
          <div className="codex-eco-header">
            <span className="codex-eco-eyebrow">Connected Codex Philosophy &amp; Book Network</span>
            <span className="codex-eco-sub">
              Click any studio to continue reading &amp; practicing with your active theme and desktop width ({typography.layoutWidth})
            </span>
          </div>

          <div className="codex-eco-grid">
            {CODEX_NETWORK.map((entry) => {
              const isCurrent = entry.id === 'booklist';
              if (isCurrent) {
                return (
                  <div key={entry.id} className="codex-eco-card is-current">
                    <div className="codex-eco-top">
                      <span className="codex-eco-name">{entry.name}</span>
                      <span className="codex-network-badge">Active Studio</span>
                    </div>
                    <span className="codex-eco-meta">{entry.coverage}</span>
                    <span className="codex-eco-desc">{entry.tagline}</span>
                  </div>
                );
              }
              return (
                <a
                  key={entry.id}
                  href={buildCodexHref(entry, theme, typography, ux)}
                  className="codex-eco-card"
                >
                  <div className="codex-eco-top">
                    <span className="codex-eco-name">{entry.name}</span>
                    <span className="codex-eco-open">Open Studio ↗</span>
                  </div>
                  <span className="codex-eco-meta">{entry.coverage}</span>
                  <span className="codex-eco-desc">{entry.tagline}</span>
                </a>
              );
            })}
          </div>

          <div className="codex-eco-libs-header">Connected Primary Readers, Repositories &amp; Rapid Question Banks</div>
          <div className="codex-eco-libs-grid">
            {COMPANION_LIBRARIES.map((lib) => (
              <a
                key={lib.id}
                href={lib.url}
                target="_blank"
                rel="noreferrer"
                className="codex-eco-card"
              >
                <div className="codex-eco-top">
                  <span className="codex-eco-name">{lib.name}</span>
                  <span className="codex-eco-open">{lib.access} ↗</span>
                </div>
                <span className="codex-eco-meta">{lib.coverage}</span>
                <span className="codex-eco-desc">{lib.tagline}</span>
              </a>
            ))}
          </div>
        </footer>
      </main>
    </div>
  );
}
