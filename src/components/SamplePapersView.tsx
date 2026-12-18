import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  FileText,
  Printer,
  XCircle,
} from 'lucide-react';
import { BoardInfo, Medium, SamplePaper, Subject } from '../types';
import { BOARD_PYQ_BANK, getAccentClasses } from '../data/curriculumIndex';

interface SamplePapersViewProps {
  papers: SamplePaper[];
  subjects: Subject[];
  boardInfo: BoardInfo;
  medium: Medium;
  initialSubjectFilter?: string;
  initialPaperId?: string | null;
  onClearInitialPaper?: () => void;
}

export const SamplePapersView: React.FC<SamplePapersViewProps> = ({
  papers,
  subjects,
  boardInfo,
  medium,
  initialSubjectFilter = 'all',
  initialPaperId = null,
  onClearInitialPaper,
}) => {
  const [directoryMode, setDirectoryMode] = useState<'papers' | 'pyq'>('papers');
  const [pyqOpenMap, setPyqOpenMap] = useState<Record<string, boolean>>({});
  const [subjectFilter, setSubjectFilter] = useState<string>(initialSubjectFilter);
  const [activePaperId, setActivePaperId] = useState<string | null>(initialPaperId);
  const [sectionFilter, setSectionFilter] = useState<string>('all');
  const [showAllSolutions, setShowAllSolutions] = useState<boolean>(true);
  const [revealedKeys, setRevealedKeys] = useState<Record<string, boolean>>({});
  const [mcqSelections, setMcqSelections] = useState<Record<string, number>>({});

  useEffect(() => {
    setSubjectFilter(initialSubjectFilter);
  }, [initialSubjectFilter]);

  useEffect(() => {
    if (initialPaperId) {
      setActivePaperId(initialPaperId);
      setSectionFilter('all');
      setShowAllSolutions(true);
      setRevealedKeys({});
      setMcqSelections({});
      onClearInitialPaper?.();
    }
  }, [initialPaperId, onClearInitialPaper]);

  const activePaper = useMemo(
    () => papers.find((p) => p.id === activePaperId) || null,
    [papers, activePaperId]
  );

  const siblingPapers = useMemo(() => {
    if (!activePaper) return [];
    return papers
      .filter((p) => p.subjectId === activePaper.subjectId)
      .sort((a, b) => a.paperNumber - b.paperNumber);
  }, [papers, activePaper]);

  const filteredPapers = useMemo(() => {
    if (subjectFilter === 'all') return papers;
    return papers.filter((p) => p.subjectId === subjectFilter);
  }, [papers, subjectFilter]);

  const subjectLookup = useMemo(() => {
    const map = new Map<string, Subject>();
    for (const s of subjects) map.set(s.id, s);
    return map;
  }, [subjects]);

  const openPaper = (paper: SamplePaper) => {
    setActivePaperId(paper.id);
    setSectionFilter('all');
    setShowAllSolutions(true);
    setRevealedKeys({});
    setMcqSelections({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleAllSolutions = () => {
    const next = !showAllSolutions;
    setShowAllSolutions(next);
    setRevealedKeys({});
  };

  const isSolutionOpen = (qKey: string) => {
    if (qKey in revealedKeys) return revealedKeys[qKey];
    return showAllSolutions;
  };

  const toggleSingleSolution = (qKey: string) => {
    setRevealedKeys((prev) => ({
      ...prev,
      [qKey]: !isSolutionOpen(qKey),
    }));
  };

  // =========================================================================
  // ACTIVE SAMPLE PAPER READER WITH SOLUTIONS
  // =========================================================================
  if (activePaper) {
    const subj = subjectLookup.get(activePaper.subjectId);
    const ac = getAccentClasses(subj?.accent || 'blue');
    const visibleSections =
      sectionFilter === 'all'
        ? activePaper.sections
        : activePaper.sections.filter((sec) => sec.id === sectionFilter);

    const totalQuestions = activePaper.sections.reduce((acc, s) => acc + s.questions.length, 0);

    return (
      <div className="space-y-6 pb-10">
        {/* Top Action Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setActivePaperId(null)}
            className="min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{medium === 'hi' ? 'सभी सैंपल पेपर' : 'All Sample Papers'}</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            {/* Switch between Paper 1 and Paper 2 of this Subject */}
            {siblingPapers.length > 1 && (
              <div className="inline-flex items-center p-1 bg-slate-100 rounded-xl">
                {siblingPapers.map((sp) => (
                  <button
                    key={sp.id}
                    type="button"
                    onClick={() => openPaper(sp)}
                    className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-semibold transition-tactile whitespace-nowrap ${
                      sp.id === activePaper.id
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {medium === 'hi' ? `पेपर ${sp.paperNumber}` : `Paper ${sp.paperNumber}`}
                  </button>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={toggleAllSolutions}
              className={`min-h-[40px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-tactile whitespace-nowrap ${
                showAllSolutions
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800 hover:bg-emerald-100'
                  : 'bg-blue-600 border-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              {showAllSolutions ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              <span>
                {showAllSolutions
                  ? medium === 'hi'
                    ? 'उत्तर छिपाएँ (अभ्यास मोड)'
                    : 'Hide All Solutions (Practice)'
                  : medium === 'hi'
                  ? 'सभी उत्तर दिखाएँ'
                  : 'Show All Solutions'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs sm:text-sm font-semibold hover:bg-slate-50 transition-tactile whitespace-nowrap"
            >
              <Printer className="w-4 h-4" />
              <span>{medium === 'hi' ? 'प्रिंट' : 'Print'}</span>
            </button>
          </div>
        </div>

        {/* Authentic Board Question Paper Header */}
        <section className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5">
            <div className="space-y-2 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className={`font-bold ${ac.text}`}>
                  {subj ? subj.name[medium] : activePaper.subjectId}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-slate-700">
                  {boardInfo.shortName[medium]} ({boardInfo.academicYear})
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {medium === 'hi'
                    ? `सैंपल पेपर ${activePaper.paperNumber}`
                    : `Sample Paper ${activePaper.paperNumber}`}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
                {activePaper.title[medium]}
              </h1>
              <p className="text-sm text-slate-600">{activePaper.subtitle[medium]}</p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <div className={`px-4 py-2.5 rounded-2xl ${ac.bgSoft} text-center`}>
                <div className="text-[11px] font-semibold text-slate-600">
                  {medium === 'hi' ? 'अधिकतम अंक' : 'Max Marks'}
                </div>
                <div className={`text-xl font-bold font-math tabular-nums ${ac.text}`}>
                  {activePaper.maxMarks}
                </div>
              </div>
              <div className="px-4 py-2.5 rounded-2xl bg-slate-100 text-center">
                <div className="text-[11px] font-semibold text-slate-600">
                  {medium === 'hi' ? 'समय' : 'Time'}
                </div>
                <div className="text-xl font-bold font-math tabular-nums text-slate-900">
                  {activePaper.durationMinutes}m
                </div>
              </div>
            </div>
          </div>

          {/* General Instructions */}
          <div className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {medium === 'hi' ? 'सामान्य निर्देश (General Instructions)' : 'General Instructions'}
            </h2>
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
              {activePaper.generalInstructions.map((inst, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="font-math font-bold text-slate-400">{idx + 1}.</span>
                  <span>{inst[medium]}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Section Filter Tabs */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => setSectionFilter('all')}
            className={`min-h-[38px] px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-tactile ${
              sectionFilter === 'all' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
            }`}
          >
            {medium === 'hi' ? `सभी खंड (${totalQuestions} प्रश्न)` : `All Sections (${totalQuestions} Qs)`}
          </button>
          {activePaper.sections.map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => setSectionFilter(sec.id)}
              className={`min-h-[38px] px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-tactile ${
                sectionFilter === sec.id ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              {sec.title[medium].split('—')[0].trim()}
            </button>
          ))}
        </div>

        {/* Sections & Solved Questions */}
        <div className="space-y-8">
          {visibleSections.map((sec) => (
            <section key={sec.id} className="space-y-4">
              <div className="border-b border-slate-200 pb-2">
                <h2 className="text-lg sm:text-xl font-bold text-slate-900">{sec.title[medium]}</h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-0.5">{sec.instruction[medium]}</p>
              </div>

              <div className="space-y-4">
                {sec.questions.map((q) => {
                  const qKey = `${activePaper.id}-${sec.id}-${q.qNo}`;
                  const open = isSolutionOpen(qKey);
                  const pickedIdx = mcqSelections[qKey];
                  const hasPicked = pickedIdx !== undefined;

                  return (
                    <article
                      key={qKey}
                      className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4"
                    >
                      {/* Question Meta Row */}
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={`font-math font-bold text-sm ${ac.text}`}>{q.qNo}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-slate-700 tabular-nums">
                            {q.marks} {medium === 'hi' ? 'अंक' : q.marks === 1 ? 'Mark' : 'Marks'}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{q.chapterRef[medium]}</span>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleSingleSolution(qKey)}
                          className="min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-tactile"
                        >
                          {open ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                          <span>
                            {open
                              ? medium === 'hi'
                                ? 'हल छिपाएँ'
                                : 'Hide Solution'
                              : medium === 'hi'
                              ? 'संपूर्ण हल देखें'
                              : 'View Solution'}
                          </span>
                        </button>
                      </div>

                      {/* Question Text */}
                      <p className="text-sm sm:text-base font-semibold text-slate-900 leading-relaxed">
                        {q.question[medium]}
                      </p>

                      {/* Interactive MCQ Options */}
                      {q.options && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {q.options[medium].map((opt, idx) => {
                            const letter = String.fromCharCode(65 + idx);
                            const isSelected = pickedIdx === idx;
                            const isCorrect = q.correctOptionIndex === idx;
                            let btnStyle = 'bg-slate-50 border-slate-200 text-slate-800 hover:border-blue-400';

                            if (hasPicked || open) {
                              if (isCorrect) {
                                btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                              } else if (isSelected && !isCorrect) {
                                btnStyle = 'bg-red-50 border-red-400 text-red-900';
                              }
                            }

                            return (
                              <button
                                key={idx}
                                type="button"
                                onClick={() =>
                                  setMcqSelections((prev) => ({
                                    ...prev,
                                    [qKey]: idx,
                                  }))
                                }
                                className={`min-h-[44px] text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm flex items-center justify-between gap-2 transition-tactile ${btnStyle}`}
                              >
                                <span>
                                  <span className="font-math font-bold mr-2">({letter})</span>
                                  {opt}
                                </span>
                                {(hasPicked || open) && isCorrect && (
                                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                                )}
                                {hasPicked && isSelected && !isCorrect && (
                                  <XCircle className="w-4 h-4 text-red-500 shrink-0" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {/* Complete Step-by-Step Solution Box */}
                      {open && (
                        <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200 p-4 sm:p-5 space-y-3">
                          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-800">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                            <span>
                              {medium === 'hi'
                                ? 'चरणबद्ध आदर्श हल (Step-by-Step Solution)'
                                : 'Step-by-Step Marking Scheme Solution'}
                            </span>
                          </div>

                          <ol className="space-y-2 text-xs sm:text-sm text-slate-800 leading-relaxed">
                            {q.solutionSteps.map((step, sIdx) => (
                              <li key={sIdx} className="flex items-start gap-2.5">
                                <span className="w-5 h-5 rounded-md bg-white border border-emerald-200 text-emerald-700 font-math text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                                  {sIdx + 1}
                                </span>
                                <span>{step[medium]}</span>
                              </li>
                            ))}
                          </ol>

                          <div className="pt-2.5 border-t border-emerald-200/80 text-xs sm:text-sm font-bold text-emerald-950">
                            <span className="text-emerald-700 mr-1.5">
                              {medium === 'hi' ? 'अंतिम उत्तर:' : 'Final Answer:'}
                            </span>
                            {q.finalAnswer[medium]}
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    );
  }

  // =========================================================================
  // SAMPLE PAPERS DIRECTORY (2 SOLVED PAPERS PER SUBJECT) + PYQ BANK
  // =========================================================================
  const filteredPyqs =
    subjectFilter === 'all'
      ? BOARD_PYQ_BANK
      : BOARD_PYQ_BANK.filter((item) => item.subjectId === subjectFilter);

  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {medium === 'hi'
              ? 'कक्षा 10 सैंपल पेपर एवं पिछले वर्षों के बोर्ड प्रश्न (PYQ)'
              : 'Class 10 Sample Papers & Previous Year Board Questions'}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-3xl">
            {medium === 'hi'
              ? `${boardInfo.name.hi} के नवीनतम बोर्ड पैटर्न पर आधारित प्रत्येक विषय के दो-दो हल किए हुए मॉडल पेपर तथा 2024–2025 के महत्वपूर्ण पिछले वर्ष के प्रश्न।`
              : `2 fully solved board-pattern Sample Papers for every Class 10 subject aligned with ${boardInfo.name.en}, plus 2024–2025 Previous Year Board Questions.`}
          </p>
        </div>

        {/* Mode Switch: Sample Papers vs PYQ Bank */}
        <div className="inline-flex items-center p-1 bg-slate-100 rounded-xl shrink-0">
          <button
            type="button"
            onClick={() => setDirectoryMode('papers')}
            className={`min-h-[40px] px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-tactile whitespace-nowrap ${
              directoryMode === 'papers' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600'
            }`}
          >
            {medium === 'hi'
              ? `सैंपल पेपर (${papers.length})`
              : `Sample Papers (${papers.length})`}
          </button>
          <button
            type="button"
            onClick={() => setDirectoryMode('pyq')}
            className={`min-h-[40px] px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-tactile whitespace-nowrap ${
              directoryMode === 'pyq' ? 'bg-white text-orange-700 shadow-xs' : 'text-slate-600'
            }`}
          >
            {medium === 'hi'
              ? `पिछले वर्षों के प्रश्न (${BOARD_PYQ_BANK.length})`
              : `Board PYQs 2024–25 (${BOARD_PYQ_BANK.length})`}
          </button>
        </div>
      </div>

      {/* Subject Filter Bar */}
      <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl overflow-x-auto no-scrollbar">
        <button
          type="button"
          onClick={() => setSubjectFilter('all')}
          className={`min-h-[40px] px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-tactile ${
            subjectFilter === 'all' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
          }`}
        >
          {medium === 'hi'
            ? `सभी विषय (${directoryMode === 'papers' ? papers.length : BOARD_PYQ_BANK.length})`
            : `All Subjects (${directoryMode === 'papers' ? papers.length : BOARD_PYQ_BANK.length})`}
        </button>
        {subjects
          .filter((s) => papers.some((p) => p.subjectId === s.id))
          .map((sub) => (
            <button
              key={sub.id}
              type="button"
              onClick={() => setSubjectFilter(sub.id)}
              className={`min-h-[40px] px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-tactile ${
                subjectFilter === sub.id ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              {sub.name[medium]}
            </button>
          ))}
      </div>

      {directoryMode === 'pyq' ? (
        <div className="space-y-4">
          {filteredPyqs.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-sm text-slate-600">
              {medium === 'hi'
                ? 'इस विषय के PYQ प्रश्न ऊपर "सभी विषय" चुनकर या अध्याय के अंदर देखें।'
                : 'Select "All Subjects" above or open any chapter to study chapter-specific PYQs.'}
            </div>
          ) : (
            filteredPyqs.map((item) => {
              const subj = subjectLookup.get(item.subjectId);
              const ac = getAccentClasses(subj?.accent || 'blue');
              const isOpen = pyqOpenMap[item.id] ?? true;

              return (
                <article
                  key={item.id}
                  className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`font-bold ${ac.text}`}>
                        {subj ? subj.name[medium] : item.subjectId}
                      </span>
                      <span aria-hidden="true" className="text-slate-300">·</span>
                      <span className="font-bold text-orange-700 bg-orange-50 px-2 py-0.5 rounded-md">
                        {item.board} {item.year}
                      </span>
                      <span aria-hidden="true" className="text-slate-300">·</span>
                      <span className="font-semibold text-slate-700 tabular-nums">
                        {item.marks} {medium === 'hi' ? 'अंक' : 'Marks'}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setPyqOpenMap((prev) => ({
                          ...prev,
                          [item.id]: !isOpen,
                        }))
                      }
                      className="min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-tactile"
                    >
                      {isOpen ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      <span>
                        {isOpen
                          ? medium === 'hi'
                            ? 'उत्तर छिपाएँ'
                            : 'Hide Answer'
                          : medium === 'hi'
                          ? 'आदर्श हल देखें'
                          : 'View Solution'}
                      </span>
                    </button>
                  </div>

                  <h2 className="text-sm sm:text-base font-bold text-slate-900 leading-relaxed">
                    {item.question[medium]}
                  </h2>

                  {isOpen && (
                    <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 p-4 text-xs sm:text-sm text-slate-800 leading-relaxed">
                      <span className="font-bold text-emerald-800 mr-1.5">
                        {medium === 'hi' ? 'बोर्ड आदर्श हल:' : 'Board Model Solution:'}
                      </span>
                      {item.solution[medium]}
                    </div>
                  )}
                </article>
              );
            })
          )}
        </div>
      ) : (
        /* Sample Papers Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredPapers.map((paper) => {
            const subj = subjectLookup.get(paper.subjectId);
            const ac = getAccentClasses(subj?.accent || 'blue');
            const totalQs = paper.sections.reduce((acc, s) => acc + s.questions.length, 0);

            return (
              <div
                key={paper.id}
                className="bg-white border border-slate-200 hover:border-slate-400 rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5 transition-tactile"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs">
                      <span className={`font-bold ${ac.text}`}>
                        {subj ? subj.name[medium] : paper.subjectId}
                      </span>
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                      <span className="font-semibold text-slate-700">
                        {medium === 'hi' ? `सेट ${paper.paperNumber}` : `Set ${paper.paperNumber}`}
                      </span>
                    </div>
                    <span className="text-xs font-semibold text-emerald-700">
                      {medium === 'hi' ? 'हल सहित' : 'With Solutions'}
                    </span>
                  </div>

                  <div>
                    <h2 className="text-lg font-bold text-slate-900 leading-snug">
                      {paper.title[medium]}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1">{paper.subtitle[medium]}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pt-1">
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <FileText className="w-3.5 h-3.5 text-slate-400" />
                      {paper.maxMarks} {medium === 'hi' ? 'अंक' : 'Marks'}
                    </span>
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      {paper.durationMinutes} {medium === 'hi' ? 'मिनट' : 'min'}
                    </span>
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <BookOpen className="w-3.5 h-3.5 text-slate-400" />
                      {paper.sections.length} {medium === 'hi' ? 'खंड' : 'Sections'} · {totalQs}{' '}
                      {medium === 'hi' ? 'प्रश्न' : 'Qs'}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => openPaper(paper)}
                  className={`w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-tactile ${ac.solid}`}
                >
                  <FileText className="w-4 h-4" />
                  <span>
                    {medium === 'hi'
                      ? `सैंपल पेपर ${paper.paperNumber} व हल खोलें`
                      : `Open Sample Paper ${paper.paperNumber} & Solutions`}
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
