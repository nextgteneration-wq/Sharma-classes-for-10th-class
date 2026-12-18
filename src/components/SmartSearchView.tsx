import React, { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Calculator, FileText, HelpCircle, Layers, Search, X } from 'lucide-react';
import { BoardId, Chapter, Medium, Subject } from '../types';
import { runSmartSearch, SearchHit } from '../data/curriculumIndex';

interface SmartSearchViewProps {
  medium: Medium;
  subjects: Subject[];
  chapters: Chapter[];
  onSelectSubject: (subjectId: string) => void;
  onSelectChapter: (chapter: Chapter) => void;
  onSelectBoard: (boardId: BoardId) => void;
  onSelectSamplePaper: (paperId: string) => void;
}

const SUGGESTED_QUERIES = {
  en: ['Sample Paper', 'Ex 1.1', 'Ohm', 'Thales', 'Human Heart', 'Trigonometry', 'Dandi', 'CBSE', 'SQL'],
  hi: ['सैंपल पेपर', 'Ex 1.1', 'ओम का नियम', 'थेल्स', 'हृदय', 'त्रिकोणमिति', 'दांडी', 'सूरदास', 'यूपी बोर्ड'],
};

export const SmartSearchView: React.FC<SmartSearchViewProps> = ({
  medium,
  subjects,
  chapters,
  onSelectSubject,
  onSelectChapter,
  onSelectBoard,
  onSelectSamplePaper,
}) => {
  const [query, setQuery] = useState('');
  const [kindFilter, setKindFilter] = useState<'all' | SearchHit['kind']>('all');

  const results = useMemo(
    () => runSmartSearch(query, medium, subjects, chapters),
    [query, medium, subjects, chapters]
  );

  const visibleResults = useMemo(
    () => (kindFilter === 'all' ? results : results.filter((r) => r.kind === kindFilter)),
    [results, kindFilter]
  );

  const handleOpenHit = (hit: SearchHit) => {
    if (hit.kind === 'sample_paper' && hit.paperId) {
      onSelectSamplePaper(hit.paperId);
      return;
    }
    if (hit.kind === 'board' && hit.boardId) {
      onSelectBoard(hit.boardId);
      return;
    }
    if (hit.kind === 'subject' && hit.subjectId) {
      onSelectSubject(hit.subjectId);
      return;
    }
    if (hit.chapterId) {
      const ch = chapters.find((c) => c.id === hit.chapterId);
      if (ch) onSelectChapter(ch);
    }
  };

  const kindMeta = (k: SearchHit['kind']) => {
    const map = {
      subject: { en: 'Subject', hi: 'विषय', icon: BookOpen, cls: 'text-blue-700' },
      chapter: { en: 'Chapter', hi: 'अध्याय', icon: Layers, cls: 'text-emerald-700' },
      exercise: { en: 'Exercise Solution', hi: 'प्रश्नावली हल', icon: Calculator, cls: 'text-orange-700' },
      question: { en: 'Question & Answer', hi: 'प्रश्नोत्तर', icon: HelpCircle, cls: 'text-violet-700' },
      sample_paper: { en: 'Sample Paper', hi: 'सैंपल पेपर', icon: FileText, cls: 'text-blue-700' },
      board: { en: 'Education Board', hi: 'शिक्षा बोर्ड', icon: Layers, cls: 'text-slate-700' },
    };
    return map[k];
  };

  return (
    <div className="space-y-6 pb-8">
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
          {medium === 'hi' ? 'स्मार्ट अध्ययन खोज (Smart Search)' : 'Smart Study Search'}
        </h1>
        <p className="text-sm sm:text-base text-slate-600">
          {medium === 'hi'
            ? 'विषय, अध्याय, प्रश्न, टॉपिक, बोर्ड का नाम या प्रश्नावली संख्या (जैसे Ex 1.1, Ex 8.3) खोजें।'
            : 'Search instantly across subjects, chapters, questions, topics, board names, or textbook exercise numbers (e.g., Ex 1.1, Ex 8.3).'}
        </p>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={
            medium === 'hi'
              ? 'खोजें: त्रिकोणमिति, Ex 1.1, ओम का नियम, मानव हृदय, दांडी मार्च, यूपी बोर्ड...'
              : 'Search: Trigonometry, Ex 1.1, Ohm’s Law, Human Heart, Dandi March, CBSE...'
          }
          className="w-full min-h-[52px] pl-12 pr-12 rounded-2xl border border-slate-300 bg-white text-sm sm:text-base text-slate-900 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-tactile"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 -translate-y-1/2 min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Quick Topic Suggestions */}
      {!query.trim() && (
        <div className="space-y-3">
          <p className="text-xs font-semibold text-slate-500">
            {medium === 'hi' ? 'लोकप्रिय खोज विषय' : 'Popular Board Exam Searches'}
          </p>
          <div className="flex flex-wrap gap-2">
            {SUGGESTED_QUERIES[medium].map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm font-medium text-slate-700 hover:border-blue-400 hover:text-blue-700 transition-tactile"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Results Filter & List */}
      {query.trim() && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-semibold text-slate-700 tabular-nums">
              {visibleResults.length} {medium === 'hi' ? 'परिणाम मिले' : 'results found'}
            </p>
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl overflow-x-auto no-scrollbar">
              {(
                [
                  { id: 'all', label: medium === 'hi' ? 'सभी' : 'All' },
                  { id: 'sample_paper', label: medium === 'hi' ? 'सैंपल पेपर' : 'Sample Papers' },
                  { id: 'chapter', label: medium === 'hi' ? 'अध्याय' : 'Chapters' },
                  { id: 'exercise', label: medium === 'hi' ? 'प्रश्नावली' : 'Exercises' },
                  { id: 'question', label: medium === 'hi' ? 'प्रश्नोत्तर' : 'Q&A' },
                  { id: 'subject', label: medium === 'hi' ? 'विषय' : 'Subjects' },
                  { id: 'board', label: medium === 'hi' ? 'बोर्ड' : 'Boards' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setKindFilter(f.id)}
                  className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-tactile ${
                    kindFilter === f.id ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {visibleResults.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-sm text-slate-500">
              {medium === 'hi'
                ? `"${query}" से मेल खाने वाला कोई परिणाम नहीं मिला। किसी अन्य अध्याय या विषय का नाम लिखें।`
                : `No exact matches for "${query}". Try searching a chapter name, formula, board code, or exercise number like "Ex 1.1".`}
            </div>
          ) : (
            <div className="space-y-3">
              {visibleResults.map((hit) => {
                const meta = kindMeta(hit.kind);
                const Icon = meta.icon;
                return (
                  <button
                    key={hit.id}
                    type="button"
                    onClick={() => handleOpenHit(hit)}
                    className="w-full text-left bg-white border border-slate-200 hover:border-blue-400 rounded-2xl p-4 sm:p-5 flex items-start justify-between gap-4 transition-tactile"
                  >
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className={`inline-flex items-center gap-1 font-semibold ${meta.cls}`}>
                          <Icon className="w-3.5 h-3.5" />
                          {meta[medium]}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{hit.subtitle}</span>
                      </div>
                      <h3 className="text-sm sm:text-base font-bold text-slate-900">{hit.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-600 line-clamp-2">{hit.snippet}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 shrink-0 mt-2" />
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
