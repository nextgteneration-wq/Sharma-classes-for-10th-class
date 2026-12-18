import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Clock,
  Play,
  RotateCcw,
  XCircle,
  ArrowLeft,
  ArrowRight,
  FileCheck2,
} from 'lucide-react';
import { BoardId, Medium, OnlineTest, Subject, TestScorecard } from '../types';

interface OnlineTestsViewProps {
  tests: OnlineTest[];
  subjects: Subject[];
  scorecards: TestScorecard[];
  board: BoardId;
  medium: Medium;
  initialSubjectFilter?: string;
  onSaveScorecard: (result: Omit<TestScorecard, 'id' | 'studentId' | 'createdAtMs'>) => Promise<void>;
}

export const OnlineTestsView: React.FC<OnlineTestsViewProps> = ({
  tests,
  subjects,
  scorecards,
  board,
  medium,
  initialSubjectFilter = 'all',
  onSaveScorecard,
}) => {
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [subjectFilter, setSubjectFilter] = useState<string>(initialSubjectFilter);
  const [activeTest, setActiveTest] = useState<OnlineTest | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [savingResult, setSavingResult] = useState(false);

  useEffect(() => {
    setSubjectFilter(initialSubjectFilter);
  }, [initialSubjectFilter]);

  useEffect(() => {
    if (!activeTest || submitted) return;
    if (secondsLeft <= 0) {
      void handleSubmitTest();
      return;
    }
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTest, submitted, secondsLeft]);

  const filteredTests = useMemo(() => {
    return tests.filter((t) => {
      if (typeFilter !== 'all' && t.testType !== typeFilter) return false;
      if (subjectFilter !== 'all' && t.subjectId !== subjectFilter && t.subjectId !== 'all') return false;
      return true;
    });
  }, [tests, typeFilter, subjectFilter]);

  const startExam = (test: OnlineTest) => {
    setActiveTest(test);
    setCurrentIdx(0);
    setAnswers({});
    setSecondsLeft(test.durationMinutes * 60);
    setSubmitted(false);
  };

  const handleSubmitTest = async () => {
    if (!activeTest || submitted) return;
    setSubmitted(true);
    const total = activeTest.questions.length;
    const correct = activeTest.questions.reduce(
      (acc, q) => acc + (answers[q.id] === q.correctIndex ? 1 : 0),
      0
    );
    const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;
    const timeTakenSec = Math.max(1, activeTest.durationMinutes * 60 - secondsLeft);

    setSavingResult(true);
    try {
      await onSaveScorecard({
        testId: activeTest.id,
        testTitle: activeTest.title[medium],
        subjectId: activeTest.subjectId,
        board,
        medium,
        score: correct,
        totalQuestions: total,
        percentage,
        timeTakenSec,
        status: 'completed',
      });
    } finally {
      setSavingResult(false);
    }
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const testTypeLabel = (tt: OnlineTest['testType']) => {
    const map = {
      chapter: { en: 'Chapter Test', hi: 'अध्याय टेस्ट' },
      subject: { en: 'Subject Test', hi: 'विषय टेस्ट' },
      mock: { en: 'Full Syllabus Mock', hi: 'संपूर्ण मॉक टेस्ट' },
      board_paper: { en: 'Board Practice Paper', hi: 'बोर्ड अभ्यास पेपर' },
    };
    return map[tt][medium];
  };

  // === ACTIVE TIMED TEST RUNNER ===
  if (activeTest && !submitted) {
    const q = activeTest.questions[currentIdx];
    const answeredCount = Object.keys(answers).length;

    return (
      <div className="space-y-6 pb-8">
        <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="text-xs text-slate-500">
              {testTypeLabel(activeTest.testType)} · {answeredCount}/{activeTest.questions.length}{' '}
              {medium === 'hi' ? 'हल किए गए' : 'Answered'}
            </div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900 truncate">
              {activeTest.title[medium]}
            </h2>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-math font-bold text-sm tabular-nums ${
                secondsLeft <= 60 ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-blue-50 text-blue-700 border border-blue-200'
              }`}
            >
              <Clock className="w-4 h-4" />
              <span>{formatTimer(secondsLeft)}</span>
            </div>
            <button
              type="button"
              onClick={() => void handleSubmitTest()}
              className="min-h-[40px] px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs sm:text-sm font-semibold hover:bg-emerald-700 transition-tactile whitespace-nowrap"
            >
              {medium === 'hi' ? 'टेस्ट सबमिट करें' : 'Submit Test'}
            </button>
          </div>
        </div>

        {/* Question Palette */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {activeTest.questions.map((item, idx) => {
            const isAns = answers[item.id] !== undefined;
            const isCurr = idx === currentIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setCurrentIdx(idx)}
                className={`min-w-[40px] h-10 rounded-xl text-xs font-bold font-math tabular-nums border transition-tactile shrink-0 ${
                  isCurr
                    ? 'bg-blue-600 text-white border-blue-600'
                    : isAns
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>

        {/* Active Question Card */}
        {q && (
          <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 space-y-5">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span className="font-semibold text-blue-700">
                {medium === 'hi' ? `प्रश्न ${currentIdx + 1} / ${activeTest.questions.length}` : `Question ${currentIdx + 1} of ${activeTest.questions.length}`}
              </span>
              <span>{q.chapterRef[medium]}</span>
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
              {q.question[medium]}
            </h3>

            <div className="grid grid-cols-1 gap-3">
              {q.options[medium].map((opt, oIdx) => {
                const selected = answers[q.id] === oIdx;
                return (
                  <button
                    key={oIdx}
                    type="button"
                    onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                    className={`min-h-[52px] text-left px-4 py-3 rounded-xl border text-sm sm:text-base transition-tactile flex items-center gap-3 ${
                      selected
                        ? 'bg-blue-50 border-blue-600 text-blue-950 font-semibold'
                        : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-lg font-math text-xs font-bold flex items-center justify-center shrink-0 ${
                        selected ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {String.fromCharCode(65 + oIdx)}
                    </span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-3 pt-4 border-t border-slate-100">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 disabled:opacity-40 hover:bg-slate-50"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{medium === 'hi' ? 'पिछला' : 'Previous'}</span>
              </button>

              {currentIdx < activeTest.questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentIdx((i) => i + 1)}
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700"
                >
                  <span>{medium === 'hi' ? 'अगला प्रश्न' : 'Next Question'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => void handleSubmitTest()}
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700"
                >
                  <FileCheck2 className="w-4 h-4" />
                  <span>{medium === 'hi' ? 'परिणाम देखें' : 'Finish & Grade'}</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  // === INSTANT SCORECARD & DETAILED EXPLANATIONS ===
  if (activeTest && submitted) {
    const total = activeTest.questions.length;
    const correct = activeTest.questions.reduce(
      (acc, q) => acc + (answers[q.id] === q.correctIndex ? 1 : 0),
      0
    );
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;

    return (
      <div className="space-y-6 pb-8">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-emerald-700">
                {medium === 'hi' ? 'तुरंत परीक्षा परिणाम व स्कोरकार्ड' : 'Instant Examination Scorecard'}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">{activeTest.title[medium]}</h2>
            </div>
            <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-700 flex flex-col items-center justify-center font-math">
              <span className="text-xl font-bold tabular-nums">{pct}%</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-2 border-t border-slate-100">
            <div className="p-3.5 rounded-xl bg-emerald-50">
              <div className="text-xs text-emerald-700">{medium === 'hi' ? 'सही उत्तर' : 'Correct'}</div>
              <div className="text-xl font-bold font-math text-emerald-900 tabular-nums">
                {correct} / {total}
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-orange-50">
              <div className="text-xs text-orange-700">{medium === 'hi' ? 'गलत / छोड़े' : 'Incorrect / Skipped'}</div>
              <div className="text-xl font-bold font-math text-orange-900 tabular-nums">{total - correct}</div>
            </div>
            <div className="p-3.5 rounded-xl bg-blue-50">
              <div className="text-xs text-blue-700">{medium === 'hi' ? 'स्थिति' : 'Grade'}</div>
              <div className="text-base sm:text-lg font-bold text-blue-900">
                {pct >= 80
                  ? medium === 'hi'
                    ? 'उत्कृष्ट'
                    : 'Distinction'
                  : pct >= 50
                  ? medium === 'hi'
                    ? 'उत्तीर्ण'
                    : 'Passed'
                  : medium === 'hi'
                  ? 'अभ्यास आवश्यक'
                  : 'Needs Review'}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => startExam(activeTest)}
              className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{medium === 'hi' ? 'पुनः प्रयास करें' : 'Retake Test'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTest(null);
                setSubmitted(false);
              }}
              className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              <span>{medium === 'hi' ? 'सभी टेस्ट देखें' : 'Back to All Tests'}</span>
            </button>
            {savingResult && (
              <span className="text-xs text-slate-500">
                {medium === 'hi' ? 'स्कोरकार्ड सहेजा जा रहा है...' : 'Saving scorecard...'}
              </span>
            )}
          </div>
        </div>

        {/* Question-by-Question Review */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900">
            {medium === 'hi' ? 'विस्तृत उत्तर व्याख्या' : 'Detailed Answer Explanations'}
          </h3>
          {activeTest.questions.map((q, idx) => {
            const picked = answers[q.id];
            const isCorrect = picked === q.correctIndex;
            return (
              <div key={q.id} className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm sm:text-base font-bold text-slate-900">
                    {idx + 1}. {q.question[medium]}
                  </p>
                  {isCorrect ? (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                      {medium === 'hi' ? 'सही' : 'Correct'}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-red-600 shrink-0">
                      <XCircle className="w-4 h-4" />
                      {medium === 'hi' ? 'गलत' : 'Wrong'}
                    </span>
                  )}
                </div>

                <div className="text-xs sm:text-sm space-y-1">
                  <div className="text-slate-600">
                    {medium === 'hi' ? 'आपका उत्तर: ' : 'Your Answer: '}
                    <span className={isCorrect ? 'font-semibold text-emerald-700' : 'font-semibold text-red-600'}>
                      {picked !== undefined ? q.options[medium][picked] : medium === 'hi' ? 'छोड़ा गया' : 'Not Attempted'}
                    </span>
                  </div>
                  <div className="text-slate-700">
                    {medium === 'hi' ? 'सही उत्तर: ' : 'Correct Answer: '}
                    <span className="font-semibold text-emerald-700">{q.options[medium][q.correctIndex]}</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 text-xs sm:text-sm text-slate-700">
                  <strong className="text-slate-900">{medium === 'hi' ? 'व्याख्या: ' : 'Explanation: '}</strong>
                  {q.explanation[medium]}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // === TEST CATALOG ===
  return (
    <div className="space-y-6 pb-8">
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
          {medium === 'hi' ? 'ऑनलाइन परीक्षा एवं बोर्ड मॉक टेस्ट' : 'Online Tests & Board Exam Practice'}
        </h1>
        <p className="text-sm sm:text-base text-slate-600">
          {medium === 'hi'
            ? 'समयबद्ध बहुविकल्पीय परीक्षाएँ दें, तुरंत परिणाम पाएँ और विस्तृत व्याख्या के साथ अपनी तैयारी जाँचें।'
            : 'Take timed chapter tests, subject exams, and full-syllabus board papers with automatic grading and detailed explanations.'}
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl overflow-x-auto no-scrollbar">
          {[
            { id: 'all', label: medium === 'hi' ? 'सभी प्रकार' : 'All Tests' },
            { id: 'chapter', label: medium === 'hi' ? 'अध्याय-वार' : 'Chapter' },
            { id: 'subject', label: medium === 'hi' ? 'विषय-वार' : 'Subject' },
            { id: 'mock', label: medium === 'hi' ? 'फुल मॉक' : 'Full Mock' },
            { id: 'board_paper', label: medium === 'hi' ? 'बोर्ड पेपर' : 'Board Papers' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTypeFilter(item.id)}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-tactile ${
                typeFilter === item.id ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <select
          value={subjectFilter}
          onChange={(e) => setSubjectFilter(e.target.value)}
          aria-label="Filter by subject"
          className="min-h-[42px] px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm font-medium text-slate-700"
        >
          <option value="all">{medium === 'hi' ? 'सभी विषय' : 'All Subjects'}</option>
          {subjects.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name[medium]}
            </option>
          ))}
        </select>
      </div>

      {/* Test Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredTests.map((t) => (
          <div key={t.id} className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span className="font-semibold text-blue-700">{testTypeLabel(t.testType)}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{t.questions.length} {medium === 'hi' ? 'प्रश्न' : 'Questions'}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{t.durationMinutes} {medium === 'hi' ? 'मिनट' : 'min'}</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900">{t.title[medium]}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{t.description[medium]}</p>
            </div>

            <button
              type="button"
              onClick={() => startExam(t)}
              disabled={t.questions.length === 0}
              className="min-h-[44px] w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 disabled:opacity-50 transition-tactile"
            >
              <Play className="w-4 h-4" />
              <span>{medium === 'hi' ? 'समयबद्ध टेस्ट शुरू करें' : 'Start Timed Exam'}</span>
            </button>
          </div>
        ))}
      </div>

      {/* Recent Scorecards */}
      {scorecards.length > 0 && (
        <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2 text-slate-900">
            <Award className="w-5 h-5 text-orange-600" />
            <h2 className="text-lg font-bold">
              {medium === 'hi' ? 'आपके हालिया स्कोरकार्ड' : 'Your Recent Scorecards'}
            </h2>
          </div>
          <div className="divide-y divide-slate-100">
            {scorecards.slice(0, 8).map((sc) => (
              <div key={sc.id} className="py-3 flex flex-wrap items-center justify-between gap-2 text-sm">
                <div>
                  <div className="font-semibold text-slate-900">{sc.testTitle}</div>
                  <div className="text-xs text-slate-500">
                    {sc.board.toUpperCase()} · {Math.round(sc.timeTakenSec / 60)}m {sc.timeTakenSec % 60}s
                  </div>
                </div>
                <div className="font-math font-bold text-right tabular-nums">
                  <span className={sc.percentage >= 70 ? 'text-emerald-700' : 'text-orange-700'}>
                    {sc.score}/{sc.totalQuestions} ({sc.percentage}%)
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
