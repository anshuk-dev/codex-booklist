export type PrimaryCategoryId =
  | 'all'
  | 'neuroscience'
  | 'mind-cogsci'
  | 'ai-tech'
  | 'science-epistemology'
  | 'buddhist-abhidhamma'
  | 'western-global-classics';

export type BookSourceId =
  | 'neuro-study-library'
  | 'books-reader'
  | 'research-canon'
  | 'open-access'
  | 'abhidhamma-library'
  | 'sophos-canon';

export interface BookCatalogItem {
  id: string;
  title: string;
  subtitleHi?: string;
  author: string;
  year?: number;
  pages?: number;
  kind: 'book' | 'paper' | 'canonical-treatise';
  primaryCategory: Exclude<PrimaryCategoryId, 'all'>;
  displayCategory: string;
  subsection?: string;
  cornerstone: boolean;
  masterCore: boolean;
  paradigmTracks: string[];
  tier?: number;
  sources: BookSourceId[];
  notes?: string;
  openAccessUrl?: string;
  openAccessLabel?: string;
  readerUrl?: string;
  codexLink: 'sophos' | 'bodhi' | 'noesis';
}

export interface ResearchQuestionItem {
  domain: string;
  question: string;
}

export interface BooklistCatalog {
  items: BookCatalogItem[];
  researchQuestions: ResearchQuestionItem[];
  stats: {
    total: number;
    categoryCounts: Record<string, number>;
  };
}
