import { CORE_SAMPLE_PAPERS } from './samplePapersCore';
import { LANG_AND_TECH_SAMPLE_PAPERS } from './samplePapersLangAndTech';
import { SamplePaper } from '../types';

export const BUILTIN_SAMPLE_PAPERS: SamplePaper[] = [
  ...CORE_SAMPLE_PAPERS,
  ...LANG_AND_TECH_SAMPLE_PAPERS,
];

export function getSamplePapersBySubject(subjectId: string): SamplePaper[] {
  return BUILTIN_SAMPLE_PAPERS.filter((p) => p.subjectId === subjectId).sort(
    (a, b) => a.paperNumber - b.paperNumber
  );
}
