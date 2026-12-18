import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Circle,
  ExternalLink,
  FlaskConical,
  HelpCircle,
  BookOpen,
  Calculator,
  Sparkles,
  FileText,
  Clock,
  ChevronDown,
  ChevronUp,
  PenTool,
  Printer,
  RotateCcw,
} from 'lucide-react';
import { Chapter, Medium, Subject } from '../types';
import { getAccentClasses } from '../data/curriculumIndex';
import { InteractiveDiagramPanel } from './InteractiveDiagrams';

interface ChapterStudyViewProps {
  subject: Subject;
  chapter: Chapter;
  allSubjectChapters: Chapter[];
  medium: Medium;
  isCompleted: boolean;
  isFavorite: boolean;
  onToggleComplete: (chapterId: string) => void;
  onToggleFavorite: (chapterId: string) => void;
  onBackToSubject: () => void;
  onSelectChapter: (chapter: Chapter) => void;
  onStartSubjectTest: (subjectId: string) => void;
  onSaveChapterQuizScore?: (payload: {
    chapterId: string;
    chapterTitle: string;
    subjectId: string;
    score: number;
    totalQuestions: number;
  }) => void;
}

type StudyTab = 'notes' | 'visuals' | 'formulas' | 'exercises' | 'qa' | 'quiz' | 'writing';
type QaFilter = 'all' | 'mcq' | 'vsa' | 'sa' | 'la' | 'fill' | 'tf' | 'pyq';

export const ChapterStudyView: React.FC<ChapterStudyViewProps> = ({
  subject,
  chapter,
  allSubjectChapters,
  medium,
  isCompleted,
  isFavorite,
  onToggleComplete,
  onToggleFavorite,
  onBackToSubject,
  onSelectChapter,
  onStartSubjectTest,
  onSaveChapterQuizScore,
}) => {
  const [activeTab, setActiveTab] = useState<StudyTab>('notes');
  const [notesMode, setNotesMode] = useState<'both' | 'short' | 'long'>('both');
  const [qaFilter, setQaFilter] = useState<QaFilter>('all');
  const [mcqSelections, setMcqSelections] = useState<Record<string, number>>({});
  const [revealedAnswers, setRevealedAnswers] = useState<Record<string, boolean>>({});
  const [openExerciseIdx, setOpenExerciseIdx] = useState<number>(0);

  // Chapter-wise Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);

  // Answer Writing Practice state
  const [writingPromptIdx, setWritingPromptIdx] = useState<number>(0);
  const [draftAnswer, setDraftAnswer] = useState<string>('');
  const [showModelComparison, setShowModelComparison] = useState<boolean>(false);
  const [rubricChecks, setRubricChecks] = useState<Record<number, boolean>>({});

  const accent = getAccentClasses(subject.accent);

  const currentIndex = allSubjectChapters.findIndex((c) => c.id === chapter.id);
  const prevChapter = currentIndex > 0 ? allSubjectChapters[currentIndex - 1] : null;
  const nextChapter =
    currentIndex >= 0 && currentIndex < allSubjectChapters.length - 1
      ? allSubjectChapters[currentIndex + 1]
      : null;

  // Auto-derive concise Short Revision Notes for every chapter
  const shortRevisionBullets = useMemo(() => {
    if (chapter.shortNotes && chapter.shortNotes.length > 0) return chapter.shortNotes;
    const derived = chapter.detailedNotes.flatMap((n) => n.keyPoints).slice(0, 5);
    if (derived.length > 0) return derived;
    return [chapter.summary];
  }, [chapter]);

  // Build Chapter-wise Quiz Pool (uses chapter MCQs + synthesizes concept check if fewer than 3 MCQs)
  const chapterQuizItems = useMemo(() => {
    const mcqs = chapter.questions
      .filter((q) => q.qType === 'mcq' && q.options && q.correctIndex !== undefined)
      .map((q) => ({
        id: q.id,
        question: q.question,
        options: q.options!,
        correctIndex: q.correctIndex!,
        explanation: q.explanation || q.answer,
      }));

    if (mcqs.length >= 2) return mcqs;

    // Add a chapter-concept verification MCQ from definitions so EVERY chapter has a real interactive quiz
    const extra = [...mcqs];
    if (chapter.definitions.length > 0) {
      const def = chapter.definitions[0];
      extra.push({
        id: `${chapter.id}-def-quiz`,
        question: {
          en: `Which concept from "${chapter.title.en}" is defined as: "${def.meaning.en}"?`,
          hi: `"${chapter.title.hi}" के अंतर्गत यह परिभाषा किसकी है: "${def.meaning.hi}"?`,
        },
        options: {
          en: [def.term.en, 'None of the chapter concepts', 'Unrelated external law', 'Optional footnote'],
          hi: [def.term.hi, 'अध्याय से असंबंधित', 'इनमें से कोई नहीं', 'केवल सामान्य टिप्पणी'],
        },
        correctIndex: 0,
        explanation: def.meaning,
      });
    }
    return extra;
  }, [chapter]);

  // Subjective questions for Answer Writing Practice
  const writingPrompts = useMemo(() => {
    const subjective = chapter.questions.filter((q) => q.qType !== 'mcq');
    if (subjective.length > 0) return subjective;
    return [
      {
        id: `${chapter.id}-write-default`,
        qType: 'sa' as const,
        marks: 3,
        question: {
          en: `Explain the core concepts and exam-important points of "${chapter.title.en}" in your own words (60–80 words).`,
          hi: `"${chapter.title.hi}" की मुख्य अवधारणाएँ और बोर्ड परीक्षा हेतु महत्वपूर्ण बिंदु अपने शब्दों में लिखिए (60–80 शब्द)।`,
        },
        answer: chapter.summary,
      },
    ];
  }, [chapter]);

  const activeWritingPrompt = writingPrompts[writingPromptIdx] || writingPrompts[0];
  const wordCount = draftAnswer.trim() ? draftAnswer.trim().split(/\s+/).length : 0;

  const filteredQuestions = useMemo(() => {
    if (qaFilter === 'all') return chapter.questions;
    if (qaFilter === 'pyq') return chapter.questions.filter((q) => q.isPYQ || q.isImportant);
    return chapter.questions.filter((q) => q.qType === qaFilter);
  }, [chapter.questions, qaFilter]);

  const tabs: { id: StudyTab; label: string; count?: number }[] = [
    { id: 'notes', label: medium === 'hi' ? 'शॉर्ट व लॉन्ग नोट्स' : 'Short & Long Notes' },
    { id: 'visuals', label: medium === 'hi' ? 'चित्र व माइंड मैप' : 'Diagrams & Mind Map' },
    { id: 'formulas', label: medium === 'hi' ? 'सूत्र व परिभाषाएँ' : 'Formulas & Terms' },
    ...(chapter.exercises && chapter.exercises.length > 0
      ? [{ id: 'exercises' as StudyTab, label: medium === 'hi' ? 'प्रश्नावली हल' : 'Exercises', count: chapter.exercises.length }]
      : []),
    { id: 'qa', label: medium === 'hi' ? 'प्रश्नोत्तर व MCQ' : 'Q&A Bank', count: chapter.questions.length },
    { id: 'quiz', label: medium === 'hi' ? 'अध्याय क्विज़ / टेस्ट' : 'Chapter Quiz', count: chapterQuizItems.length },
    { id: 'writing', label: medium === 'hi' ? 'उत्तर लेखन अभ्यास' : 'Answer Writing' },
  ];

  const qTypeLabel = (type: string) => {
    const map: Record<string, { en: string; hi: string }> = {
      mcq: { en: 'MCQ', hi: 'बहुविकल्पीय' },
      vsa: { en: 'Very Short', hi: 'अति लघु' },
      sa: { en: 'Short Answer', hi: 'लघु उत्तरीय' },
      la: { en: 'Long Answer', hi: 'दीर्घ उत्तरीय' },
      fill: { en: 'Fill in Blank', hi: 'रिक्त स्थान' },
      tf: { en: 'True / False', hi: 'सत्य / असत्य' },
    };
    return map[type]?.[medium] || type.toUpperCase();
  };

  const handleSubmitChapterQuiz = () => {
    const score = chapterQuizItems.reduce(
      (acc, q) => acc + (quizAnswers[q.id] === q.correctIndex ? 1 : 0),
      0
    );
    setQuizSubmitted(true);
    onSaveChapterQuizScore?.({
      chapterId: chapter.id,
      chapterTitle: `${subject.name[medium]} — Ch ${chapter.chapterNumber}: ${chapter.title[medium]}`,
      subjectId: subject.id,
      score,
      totalQuestions: chapterQuizItems.length,
    });
  };

  const resetForChapterChange = (target: Chapter) => {
    setActiveTab('notes');
    setQuizAnswers({});
    setQuizSubmitted(false);
    setDraftAnswer('');
    setShowModelComparison(false);
    setWritingPromptIdx(0);
    onSelectChapter(target);
  };

  const quizScore = chapterQuizItems.reduce(
    (acc, q) => acc + (quizAnswers[q.id] === q.correctIndex ? 1 : 0),
    0
  );

  return (
    <div className="space-y-6 pb-8">
      {/* Top Breadcrumb & Chapter Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToSubject}
          className="min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900 transition-tactile"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{subject.name[medium]}</span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="min-h-[44px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 text-xs sm:text-sm font-semibold transition-tactile whitespace-nowrap"
          >
            <Printer className="w-4 h-4 text-blue-600" />
            <span>{medium === 'hi' ? 'PDF स्टडी शीट' : 'Save PDF Sheet'}</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleFavorite(chapter.id)}
            className={`min-h-[44px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-tactile whitespace-nowrap ${
              isFavorite
                ? 'bg-orange-50 border-orange-200 text-orange-700'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {isFavorite ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
            <span>{isFavorite ? (medium === 'hi' ? 'सहेजा गया' : 'Saved') : medium === 'hi' ? 'पसंदीदा' : 'Favorite'}</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleComplete(chapter.id)}
            className={`min-h-[44px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-tactile whitespace-nowrap ${
              isCompleted
                ? 'bg-emerald-600 border-emerald-600 text-white'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
            <span>
              {isCompleted
                ? medium === 'hi'
                  ? 'पूर्ण किया गया'
                  : 'Completed'
                : medium === 'hi'
                ? 'पूर्ण चिह्नित करें'
                : 'Mark Complete'}
            </span>
          </button>
        </div>
      </div>

      {/* Chapter Header Card */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 space-y-4">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-slate-500">
          <span className={`font-semibold ${accent.text}`}>{subject.name[medium]}</span>
          {chapter.branch && (
            <>
              <span aria-hidden="true">·</span>
              <span>{chapter.branch[medium]}</span>
            </>
          )}
          <span aria-hidden="true">·</span>
          <span>
            {medium === 'hi' ? `अध्याय ${chapter.chapterNumber}` : `Chapter ${chapter.chapterNumber}`}
          </span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1 tabular-nums">
            <Clock className="w-3.5 h-3.5" />
            {chapter.estimatedMinutes} {medium === 'hi' ? 'मिनट' : 'min'}
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
          {chapter.title[medium]}
        </h1>

        <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-4xl">
          {chapter.summary[medium]}
        </p>

        {chapter.boardSpecificNote && (
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700">
            <span className="font-semibold text-slate-900">
              {medium === 'hi' ? 'बोर्ड पाठ्यक्रम टिप्पणी: ' : 'Board Syllabus Note: '}
            </span>
            {chapter.boardSpecificNote[medium]}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => setActiveTab('quiz')}
            className={`min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-tactile whitespace-nowrap ${accent.solid}`}
          >
            <Award className="w-4 h-4" />
            <span>{medium === 'hi' ? 'अध्याय टेस्ट / क्विज़ दें' : 'Take Chapter Quiz'}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('writing')}
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-tactile whitespace-nowrap"
          >
            <PenTool className="w-4 h-4 text-violet-600" />
            <span>{medium === 'hi' ? 'उत्तर लेखन अभ्यास' : 'Answer Writing Practice'}</span>
          </button>

          <button
            type="button"
            onClick={() => onStartSubjectTest(subject.id)}
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 text-sm font-semibold text-slate-700 hover:bg-slate-200 transition-tactile whitespace-nowrap"
          >
            <HelpCircle className="w-4 h-4" />
            <span>{medium === 'hi' ? 'विषय मॉक टेस्ट' : 'Subject Mock Test'}</span>
          </button>

          {chapter.pdfNoteUrl && (
            <a
              href={chapter.pdfNoteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-orange-200 bg-orange-50 text-sm font-semibold text-orange-800 hover:bg-orange-100 transition-tactile whitespace-nowrap"
            >
              <FileText className="w-4 h-4" />
              <span>{medium === 'hi' ? 'अतिरिक्त PDF नोट्स' : 'External PDF Notes'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </section>

      {/* Segmented Study Mode Tabs */}
      <div className="flex items-center gap-1.5 p-1.5 bg-slate-100 rounded-xl overflow-x-auto no-scrollbar">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`min-h-[40px] px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-tactile ${
              activeTab === tab.id
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {tab.label}
            {typeof tab.count === 'number' && (
              <span className="ml-1.5 text-xs text-slate-400 tabular-nums">({tab.count})</span>
            )}
          </button>
        ))}
      </div>

      {/* TAB 1: SHORT NOTES + LONG DETAILED NOTES */}
      {activeTab === 'notes' && (
        <div className="space-y-6">
          {/* Short vs Long Notes Selector */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center p-1 bg-slate-100 rounded-xl">
              {(
                [
                  { id: 'both', label: medium === 'hi' ? 'शॉर्ट + लॉन्ग दोनों' : 'Short + Long Notes' },
                  { id: 'short', label: medium === 'hi' ? 'केवल शॉर्ट नोट्स' : 'Short Revision Notes' },
                  { id: 'long', label: medium === 'hi' ? 'केवल विस्तृत नोट्स' : 'Long Detailed Notes' },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setNotesMode(m.id)}
                  className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-semibold transition-tactile whitespace-nowrap ${
                    notesMode === m.id ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {/* Short Revision Notes Card */}
          {(notesMode === 'both' || notesMode === 'short') && (
            <section className={`rounded-2xl border ${accent.border} ${accent.bgSoft} p-5 sm:p-6 space-y-3`}>
              <div className="flex items-center justify-between gap-2">
                <h2 className={`text-base sm:text-lg font-bold ${accent.text}`}>
                  {medium === 'hi'
                    ? 'त्वरित शॉर्ट नोट्स (2-मिनट बोर्ड रिवीज़न)'
                    : 'Quick Short Notes (2-Minute Board Revision)'}
                </h2>
              </div>
              <ul className="space-y-2">
                {shortRevisionBullets.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-800 leading-relaxed">
                    <CheckCircle2 className={`w-4 h-4 mt-0.5 shrink-0 ${accent.text}`} />
                    <span>{pt[medium]}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Long Detailed Notes */}
          {(notesMode === 'both' || notesMode === 'long') &&
            chapter.detailedNotes.map((sec, idx) => (
              <article key={idx} className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <div
                    className={`w-8 h-8 rounded-lg ${accent.bgSoft} ${accent.text} flex items-center justify-center font-bold text-sm shrink-0 tabular-nums`}
                  >
                    {idx + 1}
                  </div>
                  <div className="space-y-2 flex-1">
                    <h2 className="text-lg sm:text-xl font-bold text-slate-900">{sec.heading[medium]}</h2>
                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{sec.body[medium]}</p>
                  </div>
                </div>

                {sec.keyPoints.length > 0 && (
                  <div className="pt-3 border-t border-slate-100">
                    <ul className="space-y-2.5">
                      {sec.keyPoints.map((kp, kIdx) => (
                        <li key={kIdx} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                          <span className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${accent.bar}`} />
                          <span>{kp[medium]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            ))}

          {/* Historical Timeline */}
          {chapter.timeline && chapter.timeline.length > 0 && (
            <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                {medium === 'hi' ? 'महत्वपूर्ण ऐतिहासिक तिथियाँ व समय-रेखा' : 'Important Dates & Historical Timeline'}
              </h2>
              <div className="space-y-4">
                {chapter.timeline.map((item, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 pb-4 border-b border-slate-100 last:border-b-0 last:pb-0"
                  >
                    <div className="sm:col-span-2 font-math font-bold text-orange-700 text-sm sm:text-base tabular-nums">
                      {item.year}
                    </div>
                    <div className="sm:col-span-10 space-y-1">
                      <h3 className="text-sm sm:text-base font-bold text-slate-900">{item.title[medium]}</h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.detail[medium]}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Practical Lab Activity */}
          {chapter.practicalActivity && (
            <section className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-2.5 text-emerald-800">
                <FlaskConical className="w-5 h-5" />
                <h2 className="text-lg font-bold">{chapter.practicalActivity.title[medium]}</h2>
              </div>
              <p className="text-sm text-slate-800">
                <strong className="font-semibold">{medium === 'hi' ? 'उद्देश्य: ' : 'Aim: '}</strong>
                {chapter.practicalActivity.aim[medium]}
              </p>
              <ol className="space-y-2 list-decimal list-inside text-sm text-slate-700">
                {chapter.practicalActivity.procedure.map((step, sIdx) => (
                  <li key={sIdx} className="leading-relaxed">
                    {step[medium]}
                  </li>
                ))}
              </ol>
              <div className="p-3.5 rounded-xl bg-white border border-emerald-200 text-sm text-emerald-950">
                <strong>{medium === 'hi' ? 'प्रेक्षण व निष्कर्ष: ' : 'Observation & Conclusion: '}</strong>
                {chapter.practicalActivity.observation[medium]}
              </div>
            </section>
          )}
        </div>
      )}

      {/* TAB 2: DIAGRAMS & MIND MAP */}
      {activeTab === 'visuals' && (
        <div className="space-y-6">
          {chapter.visual && <InteractiveDiagramPanel visual={chapter.visual} medium={medium} />}

          <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                {medium === 'hi' ? 'रंगीन अध्याय माइंड मैप व त्वरित सार' : 'Colorful Chapter Mind Map & Visual Summary'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                {medium === 'hi'
                  ? 'परीक्षा से पहले पूरे अध्याय को एक नज़र में दोहराएँ।'
                  : 'Scan key concepts, relationships, and exam triggers at a glance.'}
              </p>
            </div>

            <div className="flex flex-col items-center">
              <div className={`px-5 py-3 rounded-xl font-bold text-sm sm:text-base text-center ${accent.solid}`}>
                {chapter.title[medium]}
              </div>
              <div className="w-0.5 h-6 bg-slate-300" />
              <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {chapter.mindMap.map((branch, idx) => {
                  const bStyle = getAccentClasses(branch.color);
                  return (
                    <div key={idx} className={`rounded-xl border ${bStyle.border} ${bStyle.bgSoft} p-4 space-y-2.5`}>
                      <h3 className={`text-sm font-bold ${bStyle.text}`}>{branch.heading[medium]}</h3>
                      <ul className="space-y-1.5">
                        {branch.points.map((pt, pIdx) => (
                          <li key={pIdx} className="text-xs sm:text-sm text-slate-800 leading-relaxed flex items-start gap-2">
                            <span className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${bStyle.bar}`} />
                            <span>{pt[medium]}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* TAB 3: FORMULAS & DEFINITIONS */}
      {activeTab === 'formulas' && (
        <div className="space-y-6">
          {chapter.formulas && chapter.formulas.length > 0 && (
            <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-2 text-blue-700">
                <Calculator className="w-5 h-5" />
                <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                  {medium === 'hi' ? 'महत्वपूर्ण सूत्र व समीकरण पत्रक' : 'Formula & Equation Sheet'}
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {chapter.formulas.map((f, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                    <div className="text-xs font-semibold text-slate-500">{f.label[medium]}</div>
                    <div className="font-math text-sm sm:text-base font-semibold text-blue-800 break-words">
                      {f.expression}
                    </div>
                    {f.note && <div className="text-xs text-slate-600">{f.note[medium]}</div>}
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2 text-emerald-700">
              <BookOpen className="w-5 h-5" />
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                {medium === 'hi' ? 'महत्वपूर्ण परिभाषाएँ एवं शब्दावली' : 'Important Definitions & Terminology'}
              </h2>
            </div>
            <div className="divide-y divide-slate-100">
              {chapter.definitions.map((def, idx) => (
                <div key={idx} className="py-3.5 first:pt-0 last:pb-0 space-y-1">
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">{def.term[medium]}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{def.meaning[medium]}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 4: TEXTBOOK EXERCISES */}
      {activeTab === 'exercises' && chapter.exercises && (
        <div className="space-y-4">
          {chapter.exercises.map((ex, idx) => {
            const isOpen = openExerciseIdx === idx;
            return (
              <div key={idx} className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenExerciseIdx(isOpen ? -1 : idx)}
                  className="w-full text-left px-5 py-4 flex items-start justify-between gap-4 hover:bg-slate-50 transition-tactile"
                >
                  <div className="space-y-1">
                    <div className="text-xs font-semibold text-blue-700 font-math">{ex.exerciseRef}</div>
                    <div className="text-sm sm:text-base font-bold text-slate-900">{ex.problem[medium]}</div>
                  </div>
                  <span className="mt-1 text-slate-400 shrink-0">
                    {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-2 border-t border-slate-100 space-y-3">
                    <div className="space-y-2">
                      {ex.steps.map((st, sIdx) => (
                        <div key={sIdx} className="text-sm text-slate-700 leading-relaxed font-sans">
                          {st[medium]}
                        </div>
                      ))}
                    </div>
                    <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-sm font-bold text-emerald-900">
                      {medium === 'hi' ? 'अंतिम उत्तर: ' : 'Final Answer: '}
                      {ex.finalAnswer[medium]}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 5: Q&A BANK */}
      {activeTab === 'qa' && (
        <div className="space-y-5">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {(
              [
                { id: 'all', label: medium === 'hi' ? 'सभी प्रश्न' : 'All' },
                { id: 'mcq', label: 'MCQ' },
                { id: 'vsa', label: medium === 'hi' ? 'अति लघु (1 अंक)' : 'Very Short' },
                { id: 'sa', label: medium === 'hi' ? 'लघु (2–3 अंक)' : 'Short' },
                { id: 'la', label: medium === 'hi' ? 'दीर्घ (5 अंक)' : 'Long' },
                { id: 'fill', label: medium === 'hi' ? 'रिक्त स्थान' : 'Fill Blanks' },
                { id: 'tf', label: medium === 'hi' ? 'सत्य/असत्य' : 'True/False' },
                { id: 'pyq', label: medium === 'hi' ? 'बोर्ड प्रमुख / PYQ' : 'Important / PYQ' },
              ] as { id: QaFilter; label: string }[]
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setQaFilter(f.id)}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold border whitespace-nowrap shrink-0 transition-tactile ${
                  qaFilter === f.id
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {filteredQuestions.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-sm text-slate-500">
              {medium === 'hi'
                ? 'इस श्रेणी में अभी प्रश्न नहीं हैं। "सभी प्रश्न" चुनकर अभ्यास करें।'
                : 'No questions under this filter yet. Switch to "All" to view all chapter questions.'}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredQuestions.map((q, idx) => {
                const chosen = mcqSelections[q.id];
                const isRevealed = revealedAnswers[q.id];
                return (
                  <div key={q.id} className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-slate-800">Q{idx + 1}</span>
                        <span aria-hidden="true">·</span>
                        <span>{qTypeLabel(q.qType)}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          {q.marks} {medium === 'hi' ? 'अंक' : q.marks === 1 ? 'Mark' : 'Marks'}
                        </span>
                      </div>
                      {(q.boardTag || q.isPYQ) && (
                        <span className="font-semibold text-orange-700">
                          {q.boardTag || (medium === 'hi' ? 'बोर्ड परीक्षा प्रश्न' : 'Board Exam PYQ')}
                        </span>
                      )}
                    </div>

                    <p className="text-sm sm:text-base font-bold text-slate-900 leading-relaxed">
                      {q.question[medium]}
                    </p>

                    {q.qType === 'mcq' && q.options ? (
                      <div className="space-y-2.5">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {q.options[medium].map((opt, oIdx) => {
                            const isPicked = chosen === oIdx;
                            const isCorrect = q.correctIndex === oIdx;
                            let btnStyle = 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50';
                            if (chosen !== undefined) {
                              if (isCorrect) {
                                btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                              } else if (isPicked && !isCorrect) {
                                btnStyle = 'bg-red-50 border-red-400 text-red-900';
                              }
                            }
                            return (
                              <button
                                key={oIdx}
                                type="button"
                                onClick={() => setMcqSelections((prev) => ({ ...prev, [q.id]: oIdx }))}
                                className={`min-h-[44px] text-left px-4 py-2.5 rounded-xl border text-sm transition-tactile ${btnStyle}`}
                              >
                                <span className="font-math font-semibold mr-2">
                                  {String.fromCharCode(65 + oIdx)}.
                                </span>
                                {opt}
                              </button>
                            );
                          })}
                        </div>

                        {chosen !== undefined && (
                          <div
                            className={`p-3.5 rounded-xl text-xs sm:text-sm ${
                              chosen === q.correctIndex
                                ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                                : 'bg-orange-50 text-orange-950 border border-orange-200'
                            }`}
                          >
                            <div className="font-bold mb-1">
                              {chosen === q.correctIndex
                                ? medium === 'hi'
                                  ? 'सही उत्तर!'
                                  : 'Correct Answer!'
                                : medium === 'hi'
                                ? `सही उत्तर: ${q.answer[medium]}`
                                : `Correct Answer: ${q.answer[medium]}`}
                            </div>
                            {q.explanation && <p>{q.explanation[medium]}</p>}
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <button
                          type="button"
                          onClick={() =>
                            setRevealedAnswers((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                          }
                          className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-blue-700 hover:bg-blue-50 transition-tactile"
                        >
                          <Sparkles className="w-4 h-4" />
                          <span>
                            {isRevealed
                              ? medium === 'hi'
                                ? 'उत्तर छिपाएँ'
                                : 'Hide Solution'
                              : medium === 'hi'
                              ? 'संपूर्ण उत्तर देखें'
                              : 'View Step-by-Step Solution'}
                          </span>
                        </button>
                        {isRevealed && (
                          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 leading-relaxed">
                            <span className="font-bold text-emerald-700 mr-1.5">
                              {medium === 'hi' ? 'उत्तर:' : 'Solution:'}
                            </span>
                            {q.answer[medium]}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 6: BUILT-IN CHAPTER-WISE QUIZ / TEST */}
      {activeTab === 'quiz' && (
        <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                {medium === 'hi'
                  ? `अध्याय ${chapter.chapterNumber} क्विज़ एवं स्व-मूल्यांकन टेस्ट`
                  : `Chapter ${chapter.chapterNumber} Interactive Quiz & Self-Test`}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                {medium === 'hi'
                  ? 'सबमिट करते ही स्कोरकार्ड आपके Progress Report में सहेजा जाएगा।'
                  : 'Instant grading & automatic saving to your Student Progress Report.'}
              </p>
            </div>

            {quizSubmitted && (
              <div className="flex items-center gap-3">
                <div className="px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 font-math font-bold text-sm tabular-nums">
                  {quizScore}/{chapterQuizItems.length} (
                  {Math.round((quizScore / Math.max(1, chapterQuizItems.length)) * 100)}%)
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setQuizAnswers({});
                    setQuizSubmitted(false);
                  }}
                  className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{medium === 'hi' ? 'पुनः प्रयास' : 'Retry'}</span>
                </button>
              </div>
            )}
          </div>

          <div className="space-y-4">
            {chapterQuizItems.map((item, idx) => {
              const selected = quizAnswers[item.id];
              return (
                <div key={item.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                  <p className="text-sm sm:text-base font-bold text-slate-900">
                    <span className="font-math text-blue-700 mr-2">Q{idx + 1}.</span>
                    {item.question[medium]}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {item.options[medium].map((opt, oIdx) => {
                      const isSel = selected === oIdx;
                      const isRight = item.correctIndex === oIdx;
                      let cls = 'bg-white border-slate-200 text-slate-800 hover:border-blue-400';
                      if (!quizSubmitted && isSel) {
                        cls = 'bg-blue-50 border-blue-600 text-blue-900 font-semibold';
                      } else if (quizSubmitted) {
                        if (isRight) cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                        else if (isSel && !isRight) cls = 'bg-red-50 border-red-400 text-red-900';
                      }
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          disabled={quizSubmitted}
                          onClick={() => setQuizAnswers((prev) => ({ ...prev, [item.id]: oIdx }))}
                          className={`min-h-[42px] text-left px-3.5 py-2 rounded-xl border text-xs sm:text-sm transition-tactile ${cls}`}
                        >
                          <span className="font-math font-bold mr-1.5">{String.fromCharCode(65 + oIdx)}.</span>
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {quizSubmitted && (
                    <div className="text-xs sm:text-sm text-emerald-900 bg-emerald-50/70 border border-emerald-200 rounded-xl p-3">
                      <strong className="mr-1">{medium === 'hi' ? 'व्याख्या:' : 'Explanation:'}</strong>
                      {item.explanation[medium]}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {!quizSubmitted && (
            <button
              type="button"
              onClick={handleSubmitChapterQuiz}
              className={`min-h-[46px] inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold transition-tactile ${accent.solid}`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{medium === 'hi' ? 'क्विज़ सबमिट करें व परिणाम देखें' : 'Submit Chapter Quiz & Save Score'}</span>
            </button>
          )}
        </section>
      )}

      {/* TAB 7: BOARD ANSWER WRITING PRACTICE */}
      {activeTab === 'writing' && (
        <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                {medium === 'hi' ? 'बोर्ड परीक्षा उत्तर लेखन अभ्यास' : 'Board Exam Answer Writing Practice'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                {medium === 'hi'
                  ? 'अपना उत्तर लिखें, शब्द सीमा जाँचें और आदर्श बोर्ड उत्तर से तुलना करें।'
                  : 'Draft your board exam answer, track word count, and compare with the Model Marking Scheme.'}
              </p>
            </div>
            {writingPrompts.length > 1 && (
              <select
                value={writingPromptIdx}
                onChange={(e) => {
                  setWritingPromptIdx(Number(e.target.value));
                  setDraftAnswer('');
                  setShowModelComparison(false);
                }}
                className="min-h-[38px] px-3 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700"
              >
                {writingPrompts.map((wp, idx) => (
                  <option key={wp.id} value={idx}>
                    {medium === 'hi' ? `प्रश्न ${idx + 1} (${wp.marks} अंक)` : `Question ${idx + 1} (${wp.marks} Marks)`}
                  </option>
                ))}
              </select>
            )}
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
            <div className="text-xs font-semibold text-blue-700">
              {activeWritingPrompt.marks} {medium === 'hi' ? 'अंक का बोर्ड प्रश्न' : 'Marks Board Question'}
            </div>
            <p className="text-sm sm:text-base font-bold text-slate-900">
              {activeWritingPrompt.question[medium]}
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <label htmlFor="answer-writing-box" className="font-semibold text-slate-700">
                {medium === 'hi' ? 'आपका अभ्यास उत्तर:' : 'Your Practice Answer:'}
              </label>
              <span className="font-math font-semibold tabular-nums">
                {wordCount} {medium === 'hi' ? 'शब्द' : 'words'}
              </span>
            </div>
            <textarea
              id="answer-writing-box"
              rows={6}
              value={draftAnswer}
              onChange={(e) => setDraftAnswer(e.target.value)}
              placeholder={
                medium === 'hi'
                  ? 'यहाँ बिंदुओं में अपना बोर्ड उत्तर लिखना शुरू करें (भूमिका, मुख्य तथ्य/सूत्र, निष्कर्ष)...'
                  : 'Write your structured board answer here using clear points, formulas/dates, and a crisp conclusion...'
              }
              className="w-full p-4 rounded-2xl border border-slate-300 bg-white text-sm text-slate-900 leading-relaxed focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* Self-Evaluation Board Checklist */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {[
              {
                en: 'Included key terms / formula / date',
                hi: 'मुख्य शब्द / सूत्र / तिथि शामिल की',
              },
              {
                en: 'Written in clean numbered points',
                hi: 'स्पष्ट क्रमांकित बिंदुओं में लिखा',
              },
              {
                en: 'Accurate conclusion / SI unit',
                hi: 'सटीक निष्कर्ष / मात्रक लिखा',
              },
            ].map((item, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setRubricChecks((p) => ({ ...p, [idx]: !p[idx] }))}
                className={`min-h-[40px] px-3 py-2 rounded-xl border text-xs font-semibold flex items-center gap-2 text-left transition-tactile ${
                  rubricChecks[idx]
                    ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
                    : 'bg-slate-50 border-slate-200 text-slate-600'
                }`}
              >
                <CheckCircle2
                  className={`w-4 h-4 shrink-0 ${rubricChecks[idx] ? 'text-emerald-600' : 'text-slate-300'}`}
                />
                <span>{item[medium]}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowModelComparison((v) => !v)}
            className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-tactile"
          >
            <Sparkles className="w-4 h-4" />
            <span>
              {showModelComparison
                ? medium === 'hi'
                  ? 'आदर्श उत्तर छिपाएँ'
                  : 'Hide Model Answer'
                : medium === 'hi'
                ? 'आदर्श बोर्ड उत्तर से तुलना करें'
                : 'Compare with Model Board Answer'}
            </span>
          </button>

          {showModelComparison && (
            <div className="p-4 sm:p-5 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                {medium === 'hi' ? 'आदर्श बोर्ड उत्तर (Model Answer)' : 'Model Board Answer'}
              </div>
              <p className="text-sm text-emerald-950 leading-relaxed">{activeWritingPrompt.answer[medium]}</p>
            </div>
          )}
        </section>
      )}

      {/* Previous / Next Chapter Navigation */}
      <div className="flex items-center justify-between gap-4 pt-4 border-t border-slate-200">
        {prevChapter ? (
          <button
            type="button"
            onClick={() => resetForChapterChange(prevChapter)}
            className="min-h-[48px] flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-left hover:bg-slate-50 transition-tactile max-w-[48%]"
          >
            <ArrowLeft className="w-4 h-4 text-slate-500 shrink-0" />
            <div className="truncate">
              <div className="text-[11px] text-slate-500">{medium === 'hi' ? 'पिछला अध्याय' : 'Previous'}</div>
              <div className="text-xs sm:text-sm font-semibold text-slate-900 truncate">{prevChapter.title[medium]}</div>
            </div>
          </button>
        ) : (
          <div />
        )}

        {nextChapter && (
          <button
            type="button"
            onClick={() => resetForChapterChange(nextChapter)}
            className="min-h-[48px] flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-right hover:bg-blue-700 transition-tactile max-w-[48%]"
          >
            <div className="truncate">
              <div className="text-[11px] text-blue-100">{medium === 'hi' ? 'अगला अध्याय' : 'Next Chapter'}</div>
              <div className="text-xs sm:text-sm font-semibold truncate">{nextChapter.title[medium]}</div>
            </div>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        )}
      </div>
    </div>
  );
};
