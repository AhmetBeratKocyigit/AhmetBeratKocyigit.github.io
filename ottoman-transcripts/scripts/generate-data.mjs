import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadFullCorpus } from '../../server/corpusLoader.mjs';

const projectDir = dirname(dirname(fileURLToPath(import.meta.url)));
const outputDir = join(projectDir, 'src', 'data');

function normalize(value) {
  return String(value ?? '')
    .normalize('NFD')
    .toLowerCase()
    .replace(/ı/g, 'i')
    .replace(/[\u0300-\u036f]/g, '');
}

function hasOttomanTurkishTranscript(doc) {
  if (!Array.isArray(doc.transcriptLines) || doc.transcriptLines.length === 0) return false;

  const language = normalize(doc.language);
  if (!language.includes('osmanli turkcesi')) return false;

  const recordText = normalize(
    `${doc.title} ${doc.transcriptLines.map((line) => line.label).join(' ')}`
  );
  const isArabicQuran = language.startsWith('arapca /') && /(kur.?an|qur.?an|suresi|ayet)/.test(recordText);
  return !isArabicQuran;
}

const { documents, databases } = loadFullCorpus();
const filteredDocuments = documents.filter(hasOttomanTurkishTranscript);
if (filteredDocuments.length === 0) {
  throw new Error('No Ottoman Turkish transcript documents were found.');
}

const includedDatabaseIds = new Set(filteredDocuments.map((doc) => doc.databaseId));
const filteredDatabases = databases.filter((database) => includedDatabaseIds.has(database.id));
const corpus = {
  databases: filteredDatabases,
  documents: filteredDocuments,
};

await mkdir(outputDir, { recursive: true });
const generatedModule = [
  "import type { DatabaseProject, HistoricalDocument } from '../../../src/types/archive';",
  '',
  `export const STATIC_CORPUS: { databases: DatabaseProject[]; documents: HistoricalDocument[] } = ${JSON.stringify(corpus, null, 2)};`,
  '',
].join('\n');
await writeFile(join(outputDir, 'corpus.ts'), generatedModule, 'utf8');

console.log(
  `[ottoman-static] Wrote ${filteredDocuments.length} transcribed documents from ${filteredDatabases.length} collections.`
);
