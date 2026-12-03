import { Bookmark, BookOpen, ExternalLink, FileText, Globe, Lock } from 'lucide-react';
import { CODEX_NETWORK, buildCodexHref } from '../data/codexNetwork';
import type { BookCatalogItem } from '../types/booklist';
import type { ThemeId, TypographySettings } from '../utils/storage';

interface BookCardProps {
  book: BookCatalogItem;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  theme: ThemeId;
  typography: TypographySettings;
}

const SOURCE_LABELS: Record<string, string> = {
  'neuro-study-library': 'Neuro Study (EN/HI)',
  'books-reader': 'Books Reader (382)',
  'research-canon': 'Research Canon',
  'open-access': 'Open Access',
  'abhidhamma-library': 'Abhidhamma / Pali',
  'sophos-canon': 'Sophos Canon',
};

export function BookCard({ book, isSaved, onToggleSave, theme, typography }: BookCardProps) {
  const codexTarget = CODEX_NETWORK.find((c) => c.id === book.codexLink);

  return (
    <article className={`booklist-card${book.readerUrl ? ' is-neuro-featured' : ''}`}>
      <div className="booklist-card-top">
        <div className="booklist-badges">
          {book.readerUrl ? (
            <span className="booklist-badge is-neuro">Bilingual EN/HI Reader</span>
          ) : null}
          {book.cornerstone ? (
            <span className="booklist-badge is-cornerstone">Cornerstone</span>
          ) : null}
          {book.masterCore ? (
            <span className="booklist-badge is-core">Master Core 100</span>
          ) : null}
          {book.tier === 1 && !book.readerUrl ? (
            <span className="booklist-badge">Tier 1</span>
          ) : null}
          {book.kind === 'paper' ? (
            <span className="booklist-badge is-paper">
              <FileText size={11} /> Paper
            </span>
          ) : null}
        </div>

        <button
          type="button"
          className={`booklist-bookmark-btn${isSaved ? ' is-saved' : ''}`}
          onClick={() => onToggleSave(book.id)}
          aria-pressed={isSaved}
          aria-label={isSaved ? `Remove ${book.title} from reading shelf` : `Save ${book.title} to reading shelf`}
          title={isSaved ? 'Saved on My Shelf' : 'Save to My Shelf'}
        >
          <Bookmark size={14} fill={isSaved ? 'currentColor' : 'none'} />
        </button>
      </div>

      <h3 className="booklist-title">{book.title}</h3>
      {book.subtitleHi ? <div className="booklist-subtitle-hi">{book.subtitleHi}</div> : null}

      <div className="booklist-author-row">
        <span className="booklist-author">{book.author}</span>
        {book.year || book.pages ? (
          <span className="booklist-meta-nums">
            {book.year ? `${book.year}` : ''}
            {book.year && book.pages ? ' · ' : ''}
            {book.pages ? `${book.pages} pp.` : ''}
          </span>
        ) : null}
      </div>

      <div className="booklist-category-line">
        <span>{book.displayCategory}</span>
        {book.subsection ? <span> · {book.subsection}</span> : null}
      </div>

      {book.notes ? <p className="booklist-notes">{book.notes}</p> : null}

      {book.paradigmTracks.length > 0 ? (
        <div className="booklist-tracks">
          {book.paradigmTracks.map((tr) => (
            <span key={tr} className="booklist-track-tag">
              Sequence: {tr}
            </span>
          ))}
        </div>
      ) : null}

      <div className="booklist-sources-row">
        {book.sources.map((src) => (
          <span key={src} className="booklist-source-pill">
            {SOURCE_LABELS[src] || src}
          </span>
        ))}
      </div>

      <div className="booklist-card-actions">
        {book.readerUrl ? (
          <a
            href={book.readerUrl}
            target="_blank"
            rel="noreferrer"
            className="booklist-action-btn is-primary"
          >
            <Lock size={12} /> Open Neuro Reader (EN/HI) <ExternalLink size={11} />
          </a>
        ) : null}

        {book.openAccessUrl ? (
          <a
            href={book.openAccessUrl}
            target="_blank"
            rel="noreferrer"
            className="booklist-action-btn is-oa"
          >
            <Globe size={12} /> {book.openAccessLabel || 'Open Access'} <ExternalLink size={11} />
          </a>
        ) : null}

        {book.sources.includes('books-reader') ? (
          <a
            href="https://anshuk-dev.github.io/codex-booklist/reader.html"
            target="_blank"
            rel="noreferrer"
            className="booklist-action-btn"
          >
            <BookOpen size={12} /> Open Books Reader (Passcode) <ExternalLink size={11} />
          </a>
        ) : null}

        {codexTarget ? (
          <a
            href={buildCodexHref(codexTarget, theme, typography)}
            className="booklist-action-btn"
          >
            Study in {codexTarget.shortName} ↗
          </a>
        ) : null}
      </div>
    </article>
  );
}
