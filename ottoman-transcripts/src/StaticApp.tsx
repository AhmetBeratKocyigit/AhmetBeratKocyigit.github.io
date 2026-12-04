import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { STATIC_CORPUS } from './data/corpus';
import { TRANSLATIONS } from '../../src/i18n/translations';
import type { DatabaseProject, HistoricalDocument, Language } from '../../src/types/archive';
import { getDeviceProfile, applyDeviceProfileToDocument } from '../../src/utils/deviceProfile';

const PAGE_SIZE = 24;
const corpus: { databases: DatabaseProject[]; documents: HistoricalDocument[] } = STATIC_CORPUS;
const MuseumViewerModal = lazy(() =>
  import('../../src/components/MuseumViewerModal').then((module) => ({
    default: module.MuseumViewerModal,
  }))
);

function foldText(value: string): string {
  return value
    .normalize('NFD')
    .toLowerCase()
    .replace(/ı/g, 'i')
    .replace(/[\u0300-\u036f]/g, '');
}

function getSearchableText(doc: HistoricalDocument): string {
  const transcript = (doc.transcriptLines ?? [])
    .map((line) => {
      const tokens = line.tokens
        .flatMap((token) => [token.original, token.translit, token.modernTr, token.modernEn])
        .join(' ');
      return `${line.label} ${line.labelEn ?? ''} ${tokens}`;
    })
    .join(' ');

  return foldText(
    [
      doc.title,
      doc.titleEn,
      doc.referenceCode,
      doc.dateDisplay,
      doc.location,
      doc.region,
      doc.repository,
      doc.language,
      doc.summary,
      doc.summaryEn,
      doc.transcriptSource,
      doc.tags.join(' '),
      transcript,
    ].join(' ')
  );
}

function formatYear(year: number): string {
  return year < 0 ? `MÖ ${Math.abs(year)}` : String(year);
}

export function StaticApp() {
  const [lang, setLang] = useState<Language>('tr');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState<'newest' | 'oldest'>('newest');
  const [activeDoc, setActiveDoc] = useState<HistoricalDocument | null>(null);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    applyDeviceProfileToDocument(getDeviceProfile());
  }, []);

  const filteredDocuments = useMemo(() => {
    const words = foldText(query).trim().split(/\s+/).filter(Boolean);
    const matches = corpus.documents.filter((doc) => {
      const text = getSearchableText(doc);
      return words.every((word) => text.includes(word));
    });

    return matches.sort((a, b) =>
      sort === 'newest' ? b.year - a.year || a.title.localeCompare(b.title) : a.year - b.year || a.title.localeCompare(b.title)
    );
  }, [query, sort]);

  useEffect(() => {
    setPage(1);
  }, [query, sort]);

  const totalPages = Math.max(1, Math.ceil(filteredDocuments.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageDocuments = filteredDocuments.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );
  const activeIndex = activeDoc
    ? filteredDocuments.findIndex((doc) => doc.id === activeDoc.id)
    : -1;
  const database = activeDoc
    ? corpus.databases.find((item) => item.id === activeDoc.databaseId)
    : undefined;

  const changePage = (nextPage: number) => {
    setPage(Math.max(1, Math.min(totalPages, nextPage)));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="ottoman-static">
      <header className="ottoman-header">
        <div className="wrap ottoman-header-inner">
          <a className="ottoman-brand" href="./" aria-label="OpenCelsus ana sayfa">
            <span className="ottoman-brand-mark" aria-hidden="true">⌘</span>
            <span>
              <strong>OPENCELSUS</strong>
              <small>DİJİTAL BELGE KÜTÜPHANESİ</small>
            </span>
          </a>
          <button
            type="button"
            className="ottoman-language"
            onClick={() => setLang((value) => (value === 'tr' ? 'en' : 'tr'))}
            aria-label={lang === 'tr' ? 'Switch to English' : 'Türkçeye geç'}
          >
            {lang === 'tr' ? 'EN' : 'TR'}
          </button>
        </div>
      </header>

      <main className="wrap ottoman-main">
        <section className="ottoman-intro" aria-labelledby="page-title">
          <p className="ottoman-eyebrow">
            {lang === 'tr' ? 'AÇIK TARİHSEL BELGE KOLEKSİYONU' : 'OPEN HISTORICAL DOCUMENT COLLECTION'}
          </p>
          <h1 id="page-title">
            {lang === 'tr' ? 'Osmanlıca Transkriptli Belgeler' : 'Documents Transcribed in Ottoman Turkish'}
          </h1>
          <p className="ottoman-lead">
            {lang === 'tr'
              ? 'Osmanlı Türkçesi transkripti bulunan tarihî belgeleri tarayın, metin katmanlarını inceleyin ve kaynakçalı atıflar oluşturun.'
              : 'Browse historical documents with Ottoman Turkish transcriptions, inspect text layers, and create cited references.'}
          </p>
          <div className="ottoman-stats">
            <span className="ottoman-count">{corpus.documents.length.toLocaleString(lang === 'tr' ? 'tr-TR' : 'en-US')}</span>
            <span>{lang === 'tr' ? 'transkriptli belge' : 'transcribed documents'}</span>
            <span className="ottoman-stat-separator" aria-hidden="true">·</span>
            <span>{corpus.databases.length} {lang === 'tr' ? 'koleksiyon' : 'collections'}</span>
          </div>
        </section>

        <section className="ottoman-controls" aria-label={lang === 'tr' ? 'Katalog araçları' : 'Catalog controls'}>
          <label className="ottoman-search">
            <Search size={18} aria-hidden="true" />
            <span className="sr-only">{lang === 'tr' ? 'Belgelerde ara' : 'Search documents'}</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={lang === 'tr' ? 'Belge, yer veya transkriptte ara…' : 'Search documents, places, or transcripts…'}
            />
          </label>
          <label className="ottoman-sort">
            <span>{lang === 'tr' ? 'Sıralama' : 'Sort'}</span>
            <select value={sort} onChange={(event) => setSort(event.target.value as 'newest' | 'oldest')}>
              <option value="newest">{lang === 'tr' ? 'En yeni tarih' : 'Newest date'}</option>
              <option value="oldest">{lang === 'tr' ? 'En eski tarih' : 'Oldest date'}</option>
            </select>
          </label>
        </section>

        <div className="ottoman-results-heading" aria-live="polite">
          <h2>{lang === 'tr' ? 'Belge kataloğu' : 'Document catalog'}</h2>
          <p>
            {filteredDocuments.length === 0
              ? lang === 'tr' ? 'Sonuç bulunamadı' : 'No results'
              : `${((currentPage - 1) * PAGE_SIZE) + 1}–${Math.min(currentPage * PAGE_SIZE, filteredDocuments.length)} / ${filteredDocuments.length}`}
          </p>
        </div>

        {pageDocuments.length > 0 ? (
          <section className="archive-grid ottoman-grid" aria-label={lang === 'tr' ? 'Osmanlıca transkriptli belgeler' : 'Ottoman Turkish transcript documents'}>
            {pageDocuments.map((doc, index) => (
              <button
                type="button"
                className="plate-item"
                key={doc.id}
                onClick={() => setActiveDoc(doc)}
                aria-label={`${lang === 'tr' ? 'Belgeyi incele' : 'View document'}: ${lang === 'tr' ? doc.title : doc.titleEn}`}
              >
                <div className="plate-mat plate-mat--vellum">
                  <img
                    src={doc.thumbUrl || doc.imageUrl}
                    alt={lang === 'tr' ? doc.title : doc.titleEn}
                    loading={index < 4 ? 'eager' : 'lazy'}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={(event) => {
                      const image = event.currentTarget;
                      if (image.dataset.fullImage === 'true' || !doc.imageUrl) return;
                      image.dataset.fullImage = 'true';
                      image.src = doc.imageUrl;
                    }}
                  />
                </div>
                <div className="plate-caption">
                  <div className="plate-meta-top">
                    <span>{formatYear(doc.year)}</span>
                    <span aria-hidden="true">·</span>
                    <span>{doc.location}</span>
                  </div>
                  <span className="plate-index-tag is-spatial">
                    {doc.hasSpatialTranscript === false
                      ? lang === 'tr' ? 'Edisyon' : 'Edition'
                      : '⌖ ' + (lang === 'tr' ? 'Transkript' : 'Transcript')}
                  </span>
                  <h3 className="plate-title">{lang === 'tr' ? doc.title : doc.titleEn}</h3>
                  <p className="plate-repo">{doc.repository}</p>
                </div>
              </button>
            ))}
          </section>
        ) : (
          <div className="ottoman-empty">
            <p>{lang === 'tr' ? 'Bu aramayla eşleşen belge yok.' : 'No documents match this search.'}</p>
          </div>
        )}

        {totalPages > 1 && (
          <nav className="ottoman-pagination" aria-label={lang === 'tr' ? 'Sayfalar' : 'Pages'}>
            <button type="button" onClick={() => changePage(currentPage - 1)} disabled={currentPage === 1}>
              <ChevronLeft size={18} aria-hidden="true" />
              {lang === 'tr' ? 'Önceki' : 'Previous'}
            </button>
            <span>{currentPage} / {totalPages}</span>
            <button type="button" onClick={() => changePage(currentPage + 1)} disabled={currentPage === totalPages}>
              {lang === 'tr' ? 'Sonraki' : 'Next'}
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </nav>
        )}
      </main>

      <footer className="ottoman-footer">
        <div className="wrap">
          <p>OPENCELSUS · {lang === 'tr' ? 'OSMANLI TÜRKÇESİ TRANSKRİPT KOLEKSİYONU' : 'OTTOMAN TURKISH TRANSCRIPT COLLECTION'}</p>
          <span>{lang === 'tr' ? 'Statik katalog · Sunucu veya veritabanı gerektirmez' : 'Static catalog · No application server or database required'}</span>
        </div>
      </footer>

      {activeDoc && (
        <Suspense fallback={null}>
          <MuseumViewerModal
            doc={activeDoc}
            database={database}
            lang={lang}
            t={t}
            defaultTab="text"
            staticMode
            hasPrev={activeIndex > 0}
            hasNext={activeIndex >= 0 && activeIndex < filteredDocuments.length - 1}
            onPrev={() => {
              if (activeIndex > 0) setActiveDoc(filteredDocuments[activeIndex - 1]);
            }}
            onNext={() => {
              if (activeIndex >= 0 && activeIndex < filteredDocuments.length - 1) {
                setActiveDoc(filteredDocuments[activeIndex + 1]);
              }
            }}
            onClose={() => setActiveDoc(null)}
          />
        </Suspense>
      )}
    </div>
  );
}
