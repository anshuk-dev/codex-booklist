import fs from 'node:fs';
import path from 'node:path';

const MANIFEST_PATH = '/Users/anshu_macmini/Downloads/books reader/books_manifest.json';
const CANON_PATH = "/Users/anshu_macmini/anna's archive bookslist/canon_items.json";
const CSV_PATH = "/Users/anshu_macmini/anna's archive bookslist/canon-library/DOWNLOADED.csv";
const NEURO_DIR = '/Users/anshu_macmini/Downloads/Books Primary sources/neuro-study-library-github/webapp/data';
const OUT_DIR = '/Users/anshu_macmini/Downloads/codex-booklist/src/data';

function normalizeKey(title = '', author = '') {
  const t = String(title)
    .toLowerCase()
    .replace(/\([^)]*\)/g, ' ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .split(/\s+/)
    .slice(0, 6)
    .join(' ');
  const a = String(author)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .split(/\s+/)
    .slice(-1)[0] || '';
  return `${t}::${a}`;
}

function normalizeTitleOnly(title = '') {
  return String(title)
    .toLowerCase()
    .replace(/^(the|a|an)\s+/i, '')
    .replace(/[:;].*$/, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field.trim());
      field = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      if (field.length > 0 || row.length > 0) {
        row.push(field.trim());
        rows.push(row);
        row = [];
        field = '';
      }
    } else {
      field += ch;
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field.trim());
    rows.push(row);
  }
  const [header, ...body] = rows;
  return body.map((cols) => {
    const obj = {};
    header.forEach((h, idx) => {
      obj[h] = cols[idx] ?? '';
    });
    return obj;
  });
}

function classifyCategory(text = '', section = '') {
  const s = `${section} ${text}`.toLowerCase();
  if (
    s.includes('neuro') ||
    s.includes('brain') ||
    s.includes('computational biology') ||
    s.includes('synap') ||
    s.includes('predictive') ||
    s.includes('active inference') ||
    s.includes('metzinger') ||
    s.includes('craver') ||
    s.includes('churchland') ||
    s.includes('bechtel') ||
    s.includes('bennett') ||
    section === 'V.' ||
    section === 'VI.'
  ) {
    return 'neuroscience';
  }
  if (
    s.includes('abhidhamma') ||
    s.includes('buddhis') ||
    s.includes('tipitaka') ||
    s.includes('pali') ||
    s.includes('visuddhimagga') ||
    s.includes('patthana') ||
    s.includes('vipassana') ||
    s.includes('nibbana')
  ) {
    return 'buddhist-abhidhamma';
  }
  if (
    s.includes('artificial intelligence') ||
    s.includes('machine learning') ||
    s.includes('explainable ai') ||
    s.includes('neural network') ||
    s.includes('ai ethics') ||
    s.includes('llm') ||
    s.includes('technology') ||
    s.includes('information, and society')
  ) {
    return 'ai-tech';
  }
  if (
    s.includes('consciousness') ||
    s.includes('cognitive') ||
    s.includes('philosophy of mind') ||
    s.includes('phenomenology') ||
    s.includes('embodied') ||
    s.includes('perception') ||
    s.includes('self-model') ||
    s.includes('intentionality')
  ) {
    return 'mind-cogsci';
  }
  if (
    s.includes('philosophy of science') ||
    s.includes('scientific explanation') ||
    s.includes('epistemology') ||
    s.includes('methodology') ||
    s.includes('induction') ||
    s.includes('causation')
  ) {
    return 'science-epistemology';
  }
  return 'western-global-classics';
}

function codexForCategory(cat) {
  if (cat === 'neuroscience' || cat === 'mind-cogsci' || cat === 'ai-tech') return 'noesis';
  if (cat === 'buddhist-abhidhamma') return 'bodhi';
  return 'sophos';
}

const csvRows = parseCsv(fs.readFileSync(CSV_PATH, 'utf8'));
const oaByKey = new Map();
const oaByTitle = new Map();
for (const r of csvRows) {
  if (!r.source_page) continue;
  const entry = {
    url: r.source_page,
    label: r.source || 'Open Access',
  };
  oaByKey.set(normalizeKey(r.requested_title, r.author), entry);
  oaByTitle.set(normalizeTitleOnly(r.requested_title), entry);
}

const curatedOa = [
  {
    matchTitle: 'Philosophy of Science for Machine Learning',
    url: 'https://library.oapen.org/handle/20.500.12657/109340',
    label: 'OAPEN / Springer OA',
  },
  {
    matchTitle: 'The Logical Writings of Karl Popper',
    url: 'https://archive.org/details/oapen-20.500.12657-57382',
    label: 'Archive.org / Springer OA',
  },
  {
    matchTitle: 'Organization in Biology',
    url: 'https://library.oapen.org/handle/20.500.12657/85058',
    label: 'OAPEN / Springer OA',
  },
  {
    matchTitle: 'Open Science: the Very Idea',
    url: 'https://library.oapen.org/bitstream/handle/20.500.12657/51498/9789402421156.pdf',
    label: 'OAPEN PDF (CC-BY 4.0)',
  },
];

const items = [];
const byNormTitle = new Map();

function addOrMerge(item) {
  const tKey = normalizeTitleOnly(item.title);
  const existing = byNormTitle.get(tKey);
  if (existing) {
    existing.sources = Array.from(new Set([...existing.sources, ...item.sources]));
    existing.cornerstone = existing.cornerstone || item.cornerstone;
    existing.masterCore = existing.masterCore || item.masterCore;
    existing.paradigmTracks = Array.from(
      new Set([...(existing.paradigmTracks || []), ...(item.paradigmTracks || [])]),
    );
    if (!existing.subtitleHi && item.subtitleHi) existing.subtitleHi = item.subtitleHi;
    if (!existing.readerUrl && item.readerUrl) existing.readerUrl = item.readerUrl;
    if (!existing.openAccessUrl && item.openAccessUrl) {
      existing.openAccessUrl = item.openAccessUrl;
      existing.openAccessLabel = item.openAccessLabel;
    }
    if (!existing.pages && item.pages) existing.pages = item.pages;
    if (!existing.year && item.year) existing.year = item.year;
    if (!existing.tier && item.tier) existing.tier = item.tier;
    if (item.notes && (!existing.notes || existing.notes.length < item.notes.length)) {
      existing.notes = item.notes;
    }
    if (item.primaryCategory === 'neuroscience' && existing.primaryCategory !== 'neuroscience') {
      existing.primaryCategory = 'neuroscience';
      existing.codexLink = 'noesis';
    }
    return existing;
  }
  const normA = normalizeKey(item.title, item.author);
  const oa = oaByKey.get(normA) || oaByTitle.get(tKey);
  if (oa && !item.openAccessUrl) {
    item.openAccessUrl = oa.url;
    item.openAccessLabel = oa.label;
  }
  for (const extra of curatedOa) {
    if (tKey.includes(normalizeTitleOnly(extra.matchTitle))) {
      item.openAccessUrl = extra.url;
      item.openAccessLabel = extra.label;
    }
  }
  byNormTitle.set(tKey, item);
  items.push(item);
  return item;
}

const neuroSources = [
  ['craver', path.join(NEURO_DIR, 'book.js')],
  ['surfing_uncertainty', path.join(NEURO_DIR, 'books/surfing_uncertainty.js')],
  ['philosophical_foundations', path.join(NEURO_DIR, 'books/philosophical_foundations.js')],
  ['neurophilosophy', path.join(NEURO_DIR, 'books/neurophilosophy.js')],
  ['being_no_one', path.join(NEURO_DIR, 'books/being_no_one.js')],
  ['gouveia_methodological_analysis', path.join(NEURO_DIR, 'books/gouveia_methodological_analysis.js')],
  ['bechtel_huang_neuroscience', path.join(NEURO_DIR, 'books/bechtel_huang_neuroscience.js')],
];

for (const [bookId, filePath] of neuroSources) {
  const head = fs.readFileSync(filePath, 'utf8').slice(0, 1200);
  const titleMatch = head.match(/"title_from_pdf":\s*"([^"]+)"/);
  const hiMatch = head.match(/"title_hi":\s*"([^"]+)"/);
  const authorMatch = head.match(/"author_from_pdf":\s*"([^"]+)"/);
  const pagesMatch = head.match(/"pdf_page_count":\s*(\d+)/);
  const edMatch = head.match(/"edition_from_pdf":\s*"([^"]+)"/);
  addOrMerge({
    id: `neuro-${bookId}`,
    title: titleMatch ? titleMatch[1] : bookId,
    subtitleHi:
      hiMatch ? hiMatch[1] : bookId === 'craver' ? 'मस्तिष्क की व्याख्या: तंत्रिका-विज्ञान की यांत्रिक और मोज़ेक एकता' : undefined,
    author: authorMatch ? authorMatch[1] : 'Neuro Study Source',
    pages: pagesMatch ? Number(pagesMatch[1]) : undefined,
    kind: 'book',
    primaryCategory: 'neuroscience',
    displayCategory: 'Neurophilosophy & Philosophy of Neuroscience (Bilingual EN/HI)',
    subsection: 'Neuro Study Library · 7 Core Textbooks',
    cornerstone: true,
    masterCore: true,
    paradigmTracks: [],
    tier: 1,
    sources: ['neuro-study-library'],
    notes: edMatch ? edMatch[1] : 'Bilingual English + Hindi interactive chapter-by-chapter study edition.',
    readerUrl: `https://neuro-study-private.savoryrain2.chatgpt.site/?book=${bookId}`,
    codexLink: 'noesis',
  });
}

const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
for (const b of manifest) {
  const cat = classifyCategory(
    `${b.display_category || ''} ${b.domain || ''} ${b.subdomain || ''} ${b.title || ''}`,
  );
  addOrMerge({
    id: `br-${b.id}`,
    title: b.title,
    author: b.author || 'Unknown Author',
    year: b.year || undefined,
    pages: b.pages || undefined,
    kind: 'book',
    primaryCategory: cat,
    displayCategory: b.display_category || b.domain || 'Primary Monograph',
    subsection: b.subdomain || undefined,
    cornerstone: b.tier === 1,
    masterCore: false,
    paradigmTracks: [],
    tier: b.tier || undefined,
    sources: ['books-reader'],
    notes: b.reasons || b.domain || undefined,
    codexLink: codexForCategory(cat),
  });
}

const canon = JSON.parse(fs.readFileSync(CANON_PATH, 'utf8'));
const researchQuestions = [];
const trackMap = new Map();
const masterCoreSet = new Set();

for (const c of canon) {
  if (c.section === 'XIV.') {
    const key = normalizeTitleOnly(c.title);
    if (!trackMap.has(key)) trackMap.set(key, new Set());
    trackMap.get(key).add(c.subsection || 'Paradigm Sequence');
    continue;
  }
  if (c.section === 'XV.') {
    masterCoreSet.add(normalizeTitleOnly(c.title));
    continue;
  }
  if (c.section === 'XIX.') {
    researchQuestions.push({
      domain: c.subsection || 'Philosophy',
      question: c.title,
    });
    continue;
  }

  const cat = classifyCategory(
    `${c.section_title || ''} ${c.subsection || ''} ${c.title || ''} ${c.author || ''}`,
    c.section,
  );
  addOrMerge({
    id: `canon-${items.length + 1}`,
    title: c.title,
    author: c.author || 'Canonical Work',
    kind: c.kind === 'paper' ? 'paper' : 'book',
    primaryCategory: cat,
    displayCategory: c.section_title || 'Research Canon',
    subsection: c.subsection || undefined,
    cornerstone: c.cornerstone === 'yes',
    masterCore: masterCoreSet.has(normalizeTitleOnly(c.title)),
    paradigmTracks: [],
    sources: ['research-canon'],
    notes: c.quotes || undefined,
    codexLink: codexForCategory(cat),
  });
}

for (const item of items) {
  const tk = normalizeTitleOnly(item.title);
  if (masterCoreSet.has(tk)) item.masterCore = true;
  const tr = trackMap.get(tk);
  if (tr) item.paradigmTracks = Array.from(tr);
  if (item.openAccessUrl && !item.sources.includes('open-access')) {
    item.sources.push('open-access');
  }
}

for (const [title, author, year, url, label, notes] of [
  [
    'Philosophy of Science for Machine Learning: Core Issues and New Perspectives',
    'Juan M. Durán & Giorgia Pozzi (eds.)',
    2026,
    'https://library.oapen.org/handle/20.500.12657/109340',
    'OAPEN / Springer OA',
    'Synthese Library 527, 506 pp. Epistemology of ML, explainability, and scientific practice.',
  ],
  [
    'The Logical Writings of Karl Popper',
    'Karl Popper',
    2022,
    'https://archive.org/details/oapen-20.500.12657-57382',
    'Archive.org / Springer OA',
    'Collection of Popper on deductive logic with archive material.',
  ],
  [
    'Organization in Biology',
    'Matteo Mossio (ed.)',
    2024,
    'https://library.oapen.org/handle/20.500.12657/85058',
    'OAPEN / Springer OA',
    'Springer HPTSL 33 — organizationism, reductionism, and theoretical biology.',
  ],
  [
    'Open Science: The Very Idea',
    'Frank Miedema',
    2022,
    'https://library.oapen.org/bitstream/handle/20.500.12657/51498/9789402421156.pdf',
    'OAPEN PDF (CC-BY 4.0)',
    'Philosophy of science as the foundation of open science.',
  ],
]) {
  addOrMerge({
    id: `oa-${items.length + 1}`,
    title,
    author,
    year,
    kind: 'book',
    primaryCategory: title.includes('Machine Learning') ? 'ai-tech' : 'science-epistemology',
    displayCategory: 'Open Access Philosophy of Science & ML',
    cornerstone: false,
    masterCore: false,
    paradigmTracks: [],
    sources: ['open-access', 'research-canon'],
    notes,
    openAccessUrl: url,
    openAccessLabel: label,
    codexLink: title.includes('Machine Learning') ? 'noesis' : 'sophos',
  });
}

const buddhistCanon = [
  ['Dhammasangani (Enumeration of Phenomena)', 'Abhidhamma Pitaka (Book I)', 'canonical-treatise', true, 'https://anshuk-dev.github.io/abhidhamma-reader/', 'Abhidhamma Reader', 'Foundational classification of citta (consciousness), cetasika (mental factors), rupa (matter), and nibbana.'],
  ['Vibhanga (Book of Analysis)', 'Abhidhamma Pitaka (Book II)', 'canonical-treatise', true, 'https://anshuk-dev.github.io/abhidhamma-reader/', 'Abhidhamma Reader', 'Eighteen analyses of aggregates, sense bases, elements, dependent origination, and mindfulness foundations.'],
  ['Dhatukatha (Discourse on Elements)', 'Abhidhamma Pitaka (Book III)', 'canonical-treatise', false, 'https://anshuk-dev.github.io/abhidhamma-reader/', 'Abhidhamma Reader', 'Relational inclusion and association across khandha, ayatana, and dhatu taxonomies.'],
  ['Puggalapannatti (Designation of Human Types)', 'Abhidhamma Pitaka (Book IV)', 'canonical-treatise', false, 'https://anshuk-dev.github.io/abhidhamma-reader/', 'Abhidhamma Reader', 'Typology of individuals grounded in conventional vs ultimate designations (pannatti vs paramattha).'],
  ['Kathavatthu (Points of Controversy)', 'Abhidhamma Pitaka (Book V · Moggaliputta Tissa)', 'canonical-treatise', true, 'https://anshuk-dev.github.io/abhidhamma-reader/', 'Abhidhamma Reader', 'Dialectical refutation of 200+ early Buddhist doctrinal positions on self, time, and emptiness.'],
  ['Yamaka (Book of Pairs)', 'Abhidhamma Pitaka (Book VI)', 'canonical-treatise', false, 'https://anshuk-dev.github.io/abhidhamma-reader/', 'Abhidhamma Reader', 'Formal logical conversion and distribution analysis across Abhidhamma categories.'],
  ['Patthana (Conditional Relations · Mahapakarana)', 'Abhidhamma Pitaka (Book VII)', 'canonical-treatise', true, 'https://anshuk-dev.github.io/abhidhamma-reader/', 'Abhidhamma Reader', 'Systematic 24 paccaya causal-conditional matrix explaining mind-body co-arising.'],
  ['Visuddhimagga (Path of Purification)', 'Buddhaghosa', 'book', true, 'https://tipitaka-app-7o5.pages.dev', 'Tipitaka App', 'Classical Theravada synthesis of virtue, concentration (samadhi), Abhidhamma metaphysics, and insight (vipassana).'],
  ['Abhidhammattha Sangaha (A Comprehensive Manual of Abhidhamma)', 'Anuruddha (ed. Bhikkhu Bodhi)', 'book', true, 'https://anshuk-dev.github.io/bodhi-codex/', 'Bodhi Codex', 'Concise medieval compendium mapping all 89/121 cittas, 52 cetasikas, 28 rupas, and nibbana.'],
  ['Patisambhidamagga (Path of Discrimination)', 'Khuddaka Nikaya', 'canonical-treatise', true, 'https://tipitaka-app-7o5.pages.dev', 'Tipitaka App', 'Seventy-three kinds of contemplative knowledge, analytical insight, and dependent origination.'],
  ['Mulamadhyamakakarika (Root Verses on the Middle Way)', 'Nagarjuna', 'canonical-treatise', true, 'https://anshuk-dev.github.io/bodhi-codex/', 'Bodhi Codex', 'Deconstruction of svabhava (intrinsic essence) through pratityasamutpada and two-truths epistemology.'],
  ['Pramanasamuccaya & Pramanavarttika', 'Dignaga & Dharmakirti', 'canonical-treatise', true, 'https://anshuk-dev.github.io/bodhi-codex/', 'Bodhi Codex', 'Buddhist apoha semantics, perception vs inference, reflexivity (svasamvedana), and pramana epistemology.'],
  ['Vimsatika & Trimsika (Twenty & Thirty Verses on Consciousness-Only)', 'Vasubandhu', 'canonical-treatise', true, 'https://anshuk-dev.github.io/bodhi-codex/', 'Bodhi Codex', 'Yogacara Critique of naive externalism and three-natures model of experience.'],
  ['Bodhicaryavatara (Entering the Path of Awakening)', 'Santideva', 'canonical-treatise', true, 'https://anshuk-dev.github.io/bodhi-codex/', 'Bodhi Codex', 'Philosophy of bodhicitta, altruism, and Chapter 9 Madhyamaka epistemology.'],
  ['Buddhist Meditation & Abhidhamma Studies Collection (66 Texts)', 'Ven. Pandita, Bhikkhu Analayo, Mahasi Sayadaw, Ashin Janakabhivamsa & Ledi Sayadaw', 'book', false, 'https://anshuk-dev.github.io/abhidhamma-reader/', 'Abhidhamma Books', 'Patthana conditional relations monographs, Mind & Matter (Nama-Rupa), Kamma-Vipaka, and Vipassana treatises.'],
];

for (const [title, author, kind, cornerstone, oaUrl, oaLabel, notes] of buddhistCanon) {
  addOrMerge({
    id: `bud-${items.length + 1}`,
    title,
    author,
    kind,
    primaryCategory: 'buddhist-abhidhamma',
    displayCategory: 'Buddhist Philosophy, Abhidhamma & Tipitaka',
    subsection: 'Tipitaka · Abhidhamma · Madhyamaka · Yogacara · Pramana',
    cornerstone,
    masterCore: cornerstone,
    paradigmTracks: [],
    sources: ['abhidhamma-library', 'open-access'],
    notes,
    openAccessUrl: oaUrl,
    openAccessLabel: oaLabel,
    codexLink: 'bodhi',
  });
}

const sophosClassics = [
  ['Republic, Phaedo, Theaetetus & Parmenides', 'Plato', 'book', true, 'Foundational dialogues on Forms, knowledge as justified true belief, soul, and dialectic.'],
  ['Nicomachean Ethics, Metaphysics & De Anima', 'Aristotle', 'book', true, 'Hylomorphism, four causes, eudaimonia, practical wisdom (phronesis), and active intellect.'],
  ['Critique of Pure Reason, Groundwork & Critique of Practical Reason', 'Immanuel Kant', 'book', true, 'Transcendental idealism, synthetic a priori, categories of understanding, and categorical imperative.'],
  ['Ethics & Treatise on the Emendation of the Intellect', 'Baruch Spinoza', 'book', true, 'Dual-aspect monism, geometric rationalism, conatus, and freedom as adequate understanding.'],
  ['A Treatise of Human Nature & An Enquiry Concerning Human Understanding', 'David Hume', 'book', true, 'Empiricism, bundle theory of self, problem of induction, regularity causation, and is-ought gap.'],
  ['Phenomenology of Spirit & Science of Logic', 'G. W. F. Hegel', 'book', true, 'Dialectical development of consciousness, mutual recognition, and conceptual mediation.'],
  ['Being and Time', 'Martin Heidegger', 'book', true, 'Fundamental ontology, Dasein, ready-to-hand vs present-at-hand, and temporality.'],
  ['Philosophical Investigations & Tractatus Logico-Philosophicus', 'Ludwig Wittgenstein', 'book', true, 'Picture theory of meaning, language games, private language argument, and rule-following.'],
  ['A Theory of Justice', 'John Rawls', 'book', true, 'Original position, veil of ignorance, difference principle, and reflective equilibrium.'],
  ['Upanishads, Brahmasutras & Nyaya-Vaisheshika / Samkhya-Yoga Primary Texts', 'Classical Indian Darsana Tradition', 'book', true, 'Pramana theory, Atman-Brahman, Prakriti-Purusha dualism, Nyaya realism, and Navya-Nyaya logic.'],
];

for (const [title, author, kind, cornerstone, notes] of sophosClassics) {
  addOrMerge({
    id: `sophos-${items.length + 1}`,
    title,
    author,
    kind,
    primaryCategory: 'western-global-classics',
    displayCategory: 'Western & Classical Philosophical Canon',
    subsection: 'Sophos Codex Core Reading Canon',
    cornerstone,
    masterCore: cornerstone,
    paradigmTracks: [],
    sources: ['sophos-canon'],
    notes,
    openAccessUrl: 'https://anshuk-dev.github.io/sophos-codex/',
    openAccessLabel: 'Sophos Codex',
    codexLink: 'sophos',
  });
}

items.sort((a, b) => {
  const aNeuro = a.sources.includes('neuro-study-library') ? 1 : 0;
  const bNeuro = b.sources.includes('neuro-study-library') ? 1 : 0;
  if (aNeuro !== bNeuro) return bNeuro - aNeuro;
  if (a.cornerstone !== b.cornerstone) return a.cornerstone ? -1 : 1;
  if (a.masterCore !== b.masterCore) return a.masterCore ? -1 : 1;
  return a.title.localeCompare(b.title);
});

const categoryCounts = {};
for (const it of items) {
  categoryCounts[it.primaryCategory] = (categoryCounts[it.primaryCategory] || 0) + 1;
}

fs.writeFileSync(
  path.join(OUT_DIR, 'booklistCatalog.json'),
  JSON.stringify({ items, researchQuestions, stats: { total: items.length, categoryCounts } }, null, 2),
);

console.log('Generated booklistCatalog.json:', {
  total: items.length,
  categoryCounts,
  neuroStudyCount: items.filter((i) => i.sources.includes('neuro-study-library')).length,
  openAccessCount: items.filter((i) => Boolean(i.openAccessUrl)).length,
  cornerstoneCount: items.filter((i) => i.cornerstone).length,
  masterCoreCount: items.filter((i) => i.masterCore).length,
  researchQuestionsCount: researchQuestions.length,
});
