import React, { useMemo, useState } from 'react';
import { ArrowRight, BookMarked, Building2, CheckCircle2, Layers } from 'lucide-react';
import { BoardId, Chapter, Medium, SchoolSelection, Subject, Textbook } from '../types';
import { CLASS10_TEXTBOOKS } from '../data/booksAndSchools';
import { getAccentClasses } from '../data/curriculumIndex';

interface BooksLibraryViewProps {
  subjects: Subject[];
  chapters: Chapter[];
  board: BoardId;
  medium: Medium;
  school: SchoolSelection | null;
  onOpenSchoolModal: () => void;
  onOpenBookChapters: (book: Textbook) => void;
}

export const BooksLibraryView: React.FC<BooksLibraryViewProps> = ({
  subjects,
  chapters,
  board,
  medium,
  school,
  onOpenSchoolModal,
  onOpenBookChapters,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'school' | 'ncert' | 'state_board' | 'reference'>(
    school ? 'school' : 'all'
  );
  const [subjectFilter, setSubjectFilter] = useState<string>('all');

  const visibleBooks = useMemo(() => {
    return CLASS10_TEXTBOOKS.filter((book) => {
      if (subjectFilter !== 'all' && book.subjectId !== subjectFilter) return false;
      if (categoryFilter === 'school') {
        return school ? school.prescribedBookIds.includes(book.id) : book.boards.includes(board);
      }
      if (categoryFilter !== 'all' && book.category !== categoryFilter) return false;
      return true;
    });
  }, [categoryFilter, subjectFilter, school, board]);

  const countMatchingChapters = (book: Textbook) => {
    const byBookId = chapters.filter((c) => c.bookId === book.id);
    if (byBookId.length > 0) return byBookId.length;
    if (book.branchFilter) {
      const byBranch = chapters.filter(
        (c) => c.subjectId === book.subjectId && c.branch?.en === book.branchFilter
      );
      if (byBranch.length > 0) return byBranch.length;
    }
    return chapters.filter((c) => c.subjectId === book.subjectId).length;
  };

  const categoryLabel = (cat: Textbook['category']) => {
    if (cat === 'ncert') return medium === 'hi' ? 'NCERT आधिकारिक' : 'NCERT Official';
    if (cat === 'state_board') return medium === 'hi' ? 'राज्य बोर्ड पुस्तक' : 'State Board Book';
    return medium === 'hi' ? 'अतिरिक्त संदर्भ पुस्तक' : 'School Reference Book';
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Header + School Banner */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {medium === 'hi'
              ? 'कक्षा 10 संपूर्ण पुस्तक पुस्तकालय (NCERT, बोर्ड व स्कूल पुस्तकें)'
              : 'Class 10 Complete Textbook & Reference Library'}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-3xl">
            {medium === 'hi'
              ? 'प्रत्येक पुस्तक के अंदर सभी अध्यायों की पूरी सूची, संक्षिप्त व विस्तृत नोट्स, प्रश्नोत्तरी, अध्याय टेस्ट तथा PDF स्टडी मटेरियल उपलब्ध है।'
              : 'Browse every NCERT, State Board, and School-prescribed textbook with full chapter lists, short & long notes, chapter quizzes, and printable PDF study sheets.'}
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenSchoolModal}
          className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-xs sm:text-sm font-semibold hover:bg-blue-700 transition-tactile whitespace-nowrap"
        >
          <Building2 className="w-4 h-4" />
          <span>
            {school
              ? medium === 'hi'
                ? `स्कूल बदलें (${school.schoolName.slice(0, 22)})`
                : `Change School`
              : medium === 'hi'
              ? 'अपना स्कूल चुनें'
              : 'Select Your School'}
          </span>
        </button>
      </div>

      {/* Active School Highlight Strip */}
      {school && (
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <Building2 className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-bold text-blue-950">{school.schoolName}</div>
              <div className="text-xs text-blue-800">
                {school.city} · {school.prescribedBookIds.length}{' '}
                {medium === 'hi' ? 'निर्धारित पुस्तकें सक्रिय हैं' : 'prescribed school books active'}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setCategoryFilter(categoryFilter === 'school' ? 'all' : 'school')}
            className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-white border border-blue-200 text-xs font-semibold text-blue-700 hover:bg-blue-100/50"
          >
            {categoryFilter === 'school'
              ? medium === 'hi'
                ? 'सभी पुस्तकें दिखाएँ'
                : 'Show All Books'
              : medium === 'hi'
              ? 'केवल मेरे स्कूल की पुस्तकें'
              : 'Only My School Books'}
          </button>
        </div>
      )}

      {/* Category & Subject Filters */}
      <div className="space-y-3">
        <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl overflow-x-auto no-scrollbar">
          {(
            [
              { id: 'all', label: medium === 'hi' ? `सभी पुस्तकें (${CLASS10_TEXTBOOKS.length})` : `All Books (${CLASS10_TEXTBOOKS.length})` },
              ...(school
                ? [{ id: 'school' as const, label: medium === 'hi' ? 'मेरे स्कूल की पुस्तकें' : 'My School Books' }]
                : []),
              { id: 'ncert', label: 'NCERT' },
              { id: 'state_board', label: medium === 'hi' ? 'यूपी / राज्य बोर्ड' : 'UP & State Boards' },
              { id: 'reference', label: medium === 'hi' ? 'अतिरिक्त संदर्भ पुस्तकें' : 'Reference Books' },
            ] as const
          ).map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategoryFilter(cat.id)}
              className={`min-h-[38px] px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-tactile ${
                categoryFilter === cat.id ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          <button
            type="button"
            onClick={() => setSubjectFilter('all')}
            className={`min-h-[36px] px-3.5 py-1 rounded-lg text-xs font-semibold border whitespace-nowrap shrink-0 ${
              subjectFilter === 'all'
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-600 border-slate-200'
            }`}
          >
            {medium === 'hi' ? 'सभी विषय' : 'All Subjects'}
          </button>
          {subjects.map((sub) => (
            <button
              key={sub.id}
              type="button"
              onClick={() => setSubjectFilter(sub.id)}
              className={`min-h-[36px] px-3.5 py-1 rounded-lg text-xs font-semibold border whitespace-nowrap shrink-0 ${
                subjectFilter === sub.id
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-600 border-slate-200'
              }`}
            >
              {sub.name[medium]}
            </button>
          ))}
        </div>
      </div>

      {/* Books Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {visibleBooks.map((book) => {
          const subj = subjects.find((s) => s.id === book.subjectId);
          const ac = getAccentClasses(subj?.accent || 'blue');
          const isSchoolBook = Boolean(school?.prescribedBookIds.includes(book.id));
          const chCount = countMatchingChapters(book);

          return (
            <button
              key={book.id}
              type="button"
              onClick={() => onOpenBookChapters(book)}
              className="text-left bg-white border border-slate-200 hover:border-blue-400 rounded-2xl p-5 flex flex-col justify-between gap-4 transition-tactile group"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className={`w-10 h-10 rounded-xl ${ac.bgSoft} ${ac.text} flex items-center justify-center shrink-0`}>
                    <BookMarked className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-[11px] font-semibold text-slate-500">
                      {categoryLabel(book.category)}
                    </span>
                    {isSchoolBook && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {medium === 'hi' ? 'स्कूल पाठ्यक्रम' : 'School Book'}
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <div className={`text-xs font-bold ${ac.text}`}>{subj?.name[medium]}</div>
                  <h2 className="text-base font-bold text-slate-900 group-hover:text-blue-700 mt-0.5 leading-snug">
                    {book.title[medium]}
                  </h2>
                  <p className="text-[11px] text-slate-500 mt-0.5">{book.publisher[medium]}</p>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                  {book.description[medium]}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-700 w-full">
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Layers className="w-3.5 h-3.5 text-slate-400" />
                  {chCount} {medium === 'hi' ? 'अध्याय उपलब्ध' : 'Chapters Ready'}
                </span>
                <span className="inline-flex items-center gap-1 text-blue-700">
                  <span>{medium === 'hi' ? 'पढ़ें' : 'Open'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
