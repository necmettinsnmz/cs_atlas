import type { BilingualText, Locale } from '../types/atlas';

export function t(text: BilingualText, locale: Locale): string {
  return text[locale];
}

export const UI_TEXT = {
  appTitle: { tr: 'CS Atlas', en: 'CS Atlas' },
  appSubtitle: {
    tr: 'Bilgisayar Mühendisliği Görsel El Kitabı',
    en: 'Visual Computer Science Handbook',
  },
  searchPlaceholder: {
    tr: 'Kavram, ders veya teknoloji ara (ör. Redis, özyineleme, TCP)...',
    en: 'Search concepts, topics, or tech (e.g. Redis, recursion, TCP)...',
  },
  searchTrigger: { tr: 'Ara...', en: 'Search...' },
  noSearchResults: {
    tr: 'Eşleşen bir kavram bulunamadı. Başka bir anahtar kelime dene.',
    en: 'No matching concept found. Try another keyword.',
  },
  crossLinksLabel: { tr: 'X-Ray Bağlantılar', en: 'X-Ray Links' },
  crossLinksTooltip: {
    tr: 'Seçili kavramın diğer dallardaki ilişkilerini göster',
    en: 'Show relationships to concepts in other branches',
  },
  overviewBtn: { tr: 'Özet', en: 'Overview' },
  expandAllBtn: { tr: 'Tümünü Aç', en: 'Expand All' },
  tourBtn: { tr: 'X-Ray Turları', en: 'X-Ray Tours' },
  toursMenuTitle: { tr: 'Uçtan Uca Sistem Hikâyeleri', en: 'End-to-End System Stories' },
  stepsCount: { tr: 'adım', en: 'steps' },
  searchResultsCount: { tr: 'sonuç', en: 'results' },
  intuitionTab: { tr: 'Sezgi (Sıfırdan)', en: 'Intuition' },
  engineeringTab: { tr: 'Mühendis Modu', en: 'Engineering' },
  tldrLabel: { tr: 'Tek Cümlede Öz', en: 'In One Sentence' },
  analogyLabel: { tr: 'Günlük Hayat Analojisi', en: 'Everyday Analogy' },
  visualLabLabel: { tr: 'Görsel & Etkileşimli Laboratuvar', en: 'Visual & Interactive Lab' },
  interactiveBadge: { tr: 'Etkileşimli', en: 'Interactive' },
  deepDiveLabel: { tr: 'Teknik Derinlik', en: 'Technical Deep Dive' },
  metricsLabel: { tr: 'Karmaşıklık / Ölçütler', en: 'Complexity / Metrics' },
  tradeoffsLabel: { tr: 'Ödünleşimler (Tradeoffs)', en: 'Tradeoffs' },
  pitfallLabel: { tr: 'Bunu Bilmezsen Ne Olur?', en: 'Common Pitfall' },
  examplesLabel: { tr: 'Güncel & Popüler Örnekler', en: 'Real-World Examples' },
  prerequisitesLabel: { tr: 'Önce Bilmen Gerekenler', en: 'Prerequisites' },
  relatedLinksLabel: { tr: 'Diğer Dallarla İlişkisi (X-Ray)', en: 'Cross-Branch Connections (X-Ray)' },
  bridgePortalHint: {
    tr: 'Dala atla',
    en: 'Jump to branch',
  },
  tourPrev: { tr: 'Önceki', en: 'Prev' },
  tourNext: { tr: 'Sonraki', en: 'Next' },
  tourOpenDetail: { tr: 'Detayı Aç', en: 'Open Details' },
  tourExit: { tr: 'Turu Bitir', en: 'Exit Tour' },
  flowPlay: { tr: 'Oynat', en: 'Play' },
  flowPause: { tr: 'Duraklat', en: 'Pause' },
  flowReset: { tr: 'Başa Al', en: 'Reset' },
  flowStep: { tr: 'Adım', en: 'Step' },
  expandBranch: { tr: 'Dalı aç', en: 'Expand branch' },
  collapseBranch: { tr: 'Dalı daralt', en: 'Collapse branch' },
  hintBar: {
    tr: 'Düğümün altındaki rozete tıklayarak dalı açabilir, karta tıklayarak anlatımı açabilirsin.',
    en: 'Click a node card to read & experiment, or click its bottom pill to expand subtopics.',
  },
} as const;
