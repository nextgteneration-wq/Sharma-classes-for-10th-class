import { BOARDS, BUILTIN_SUBJECTS } from './boardsAndSubjects';
import { MATH_CHAPTERS } from './mathChapters';
import { SCIENCE_CHAPTERS } from './scienceChapters';
import { SST_CHAPTERS } from './sstChapters';
import { LANGUAGES_AND_IT_CHAPTERS } from './languagesAndItChapters';
import { EXPANDED_CURRICULUM_CHAPTERS } from './expandedCurriculumChapters';
import { CLASS10_TEXTBOOKS, INDIAN_SCHOOL_PRESETS, BOARD_PYQ_BANK } from './booksAndSchools';
import { BUILTIN_TESTS } from './testsData';
import { BUILTIN_SAMPLE_PAPERS, getSamplePapersBySubject } from './samplePapersIndex';
import { BoardId, Chapter, Medium, OnlineTest, Subject } from '../types';

export const BUILTIN_CHAPTERS: Chapter[] = [
  ...MATH_CHAPTERS,
  ...SCIENCE_CHAPTERS,
  ...SST_CHAPTERS,
  ...LANGUAGES_AND_IT_CHAPTERS,
  ...EXPANDED_CURRICULUM_CHAPTERS,
];

export {
  BOARDS,
  BUILTIN_SUBJECTS,
  BUILTIN_TESTS,
  BUILTIN_SAMPLE_PAPERS,
  getSamplePapersBySubject,
  CLASS10_TEXTBOOKS,
  INDIAN_SCHOOL_PRESETS,
  BOARD_PYQ_BANK,
};

export interface SearchHit {
  kind: 'subject' | 'chapter' | 'question' | 'exercise' | 'board' | 'sample_paper';
  id: string;
  subjectId?: string;
  chapterId?: string;
  boardId?: BoardId;
  paperId?: string;
  title: string;
  subtitle: string;
  snippet: string;
}

export function runSmartSearch(
  rawQuery: string,
  medium: Medium,
  subjects: Subject[],
  chapters: Chapter[]
): SearchHit[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return [];
  const hits: SearchHit[] = [];

  for (const board of BOARDS) {
    const haystack = `${board.code} ${board.name.en} ${board.name.hi} ${board.syllabusNote.en} ${board.syllabusNote.hi}`.toLowerCase();
    if (haystack.includes(q)) {
      hits.push({
        kind: 'board',
        id: `board-${board.id}`,
        boardId: board.id,
        title: board.name[medium],
        subtitle: `${board.code} · ${board.academicYear}`,
        snippet: board.examPattern[medium],
      });
    }
  }

  for (const sub of subjects) {
    const haystack = `${sub.name.en} ${sub.name.hi} ${sub.shortDesc.en} ${sub.shortDesc.hi} ${sub.branches.map((b) => `${b.en} ${b.hi}`).join(' ')}`.toLowerCase();
    if (haystack.includes(q)) {
      hits.push({
        kind: 'subject',
        id: `sub-${sub.id}`,
        subjectId: sub.id,
        title: sub.name[medium],
        subtitle: sub.examWeightage[medium],
        snippet: sub.shortDesc[medium],
      });
    }
  }

  for (const ch of chapters) {
    const subj = subjects.find((s) => s.id === ch.subjectId);
    const subjLabel = subj ? subj.name[medium] : ch.subjectId;
    const chHaystack = `${ch.title.en} ${ch.title.hi} ${ch.summary.en} ${ch.summary.hi} ${ch.branch?.en ?? ''} ${ch.branch?.hi ?? ''} ${ch.detailedNotes.map((n) => `${n.heading.en} ${n.heading.hi} ${n.body.en} ${n.body.hi}`).join(' ')}`.toLowerCase();
    if (chHaystack.includes(q)) {
      hits.push({
        kind: 'chapter',
        id: `ch-${ch.id}`,
        subjectId: ch.subjectId,
        chapterId: ch.id,
        title: `${medium === 'hi' ? 'अध्याय' : 'Ch'} ${ch.chapterNumber}: ${ch.title[medium]}`,
        subtitle: `${subjLabel}${ch.branch ? ` · ${ch.branch[medium]}` : ''}`,
        snippet: ch.summary[medium],
      });
    }

    if (ch.exercises) {
      for (const ex of ch.exercises) {
        const exText = `${ex.exerciseRef} ${ex.problem.en} ${ex.problem.hi} ${ex.finalAnswer.en} ${ex.finalAnswer.hi}`.toLowerCase();
        if (exText.includes(q)) {
          hits.push({
            kind: 'exercise',
            id: `ex-${ch.id}-${ex.exerciseRef}`,
            subjectId: ch.subjectId,
            chapterId: ch.id,
            title: `${ex.exerciseRef} — ${ch.title[medium]}`,
            subtitle: `${subjLabel} · ${medium === 'hi' ? 'प्रश्नावली हल' : 'Step-by-Step Solution'}`,
            snippet: ex.problem[medium],
          });
        }
      }
    }

    for (const ques of ch.questions) {
      const qText = `${ques.question.en} ${ques.question.hi} ${ques.answer.en} ${ques.answer.hi} ${ques.boardTag ?? ''}`.toLowerCase();
      if (qText.includes(q)) {
        hits.push({
          kind: 'question',
          id: `q-${ch.id}-${ques.id}`,
          subjectId: ch.subjectId,
          chapterId: ch.id,
          title: ques.question[medium],
          subtitle: `${subjLabel} · Ch ${ch.chapterNumber} · ${ques.marks} ${medium === 'hi' ? 'अंक' : 'Marks'}`,
          snippet: ques.answer[medium],
        });
      }
    }
  }

  for (const paper of BUILTIN_SAMPLE_PAPERS) {
    const subj = subjects.find((s) => s.id === paper.subjectId);
    const subjLabel = subj ? subj.name[medium] : paper.subjectId;
    const qText = paper.sections
      .flatMap((sec) => sec.questions.map((item) => `${item.question.en} ${item.question.hi}`))
      .join(' ');
    const haystack = `sample paper model paper सैंपल पेपर मॉडल पेपर ${paper.title.en} ${paper.title.hi} ${paper.subtitle.en} ${paper.subtitle.hi} ${subj?.name.en ?? ''} ${subj?.name.hi ?? ''} ${qText}`.toLowerCase();
    if (haystack.includes(q)) {
      hits.push({
        kind: 'sample_paper',
        id: `sp-${paper.id}`,
        subjectId: paper.subjectId,
        paperId: paper.id,
        title: paper.title[medium],
        subtitle: `${subjLabel} · ${paper.maxMarks} ${medium === 'hi' ? 'अंक · हल सहित' : 'Marks · With Solutions'}`,
        snippet: paper.subtitle[medium],
      });
    }
  }

  return hits.slice(0, 40);
}

export function getAccentClasses(accent: Subject['accent']) {
  switch (accent) {
    case 'blue':
      return {
        bgSoft: 'bg-blue-50',
        text: 'text-blue-700',
        border: 'border-blue-200',
        solid: 'bg-blue-600 text-white hover:bg-blue-700',
        bar: 'bg-blue-600',
        ring: 'focus-visible:ring-blue-500',
      };
    case 'green':
      return {
        bgSoft: 'bg-emerald-50',
        text: 'text-emerald-700',
        border: 'border-emerald-200',
        solid: 'bg-emerald-600 text-white hover:bg-emerald-700',
        bar: 'bg-emerald-600',
        ring: 'focus-visible:ring-emerald-500',
      };
    case 'orange':
      return {
        bgSoft: 'bg-orange-50',
        text: 'text-orange-700',
        border: 'border-orange-200',
        solid: 'bg-orange-600 text-white hover:bg-orange-700',
        bar: 'bg-orange-600',
        ring: 'focus-visible:ring-orange-500',
      };
    case 'purple':
      return {
        bgSoft: 'bg-violet-50',
        text: 'text-violet-700',
        border: 'border-violet-200',
        solid: 'bg-violet-600 text-white hover:bg-violet-700',
        bar: 'bg-violet-600',
        ring: 'focus-visible:ring-violet-500',
      };
  }
}

export function mergeTestsWithCms(builtin: OnlineTest[], cmsTests: OnlineTest[]): OnlineTest[] {
  const byId = new Map<string, OnlineTest>();
  for (const t of builtin) byId.set(t.id, t);
  for (const t of cmsTests) byId.set(t.id, t);
  return Array.from(byId.values());
}
