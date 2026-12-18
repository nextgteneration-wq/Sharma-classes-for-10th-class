import React from 'react';
import {
  Award,
  Bookmark,
  BookOpen,
  CheckCircle2,
  LogIn,
  LogOut,
  PlayCircle,
  ShieldCheck,
  User as UserIcon,
} from 'lucide-react';
import { BoardId, Chapter, Medium, StudentProfile, Subject, TestScorecard } from '../types';
import { BOARDS, getAccentClasses } from '../data/curriculumIndex';

interface StudentDashboardViewProps {
  profile: StudentProfile;
  isSignedIn: boolean;
  isAdmin: boolean;
  subjects: Subject[];
  chapters: Chapter[];
  scorecards: TestScorecard[];
  medium: Medium;
  onSignIn: () => void;
  onSignOut: () => void;
  onChangeBoard: (board: BoardId) => void;
  onChangeMedium: (medium: Medium) => void;
  onToggleSelectedSubject: (subjectId: string) => void;
  onOpenChapter: (chapter: Chapter) => void;
  onOpenAdmin: () => void;
}

export const StudentDashboardView: React.FC<StudentDashboardViewProps> = ({
  profile,
  isSignedIn,
  isAdmin,
  subjects,
  chapters,
  scorecards,
  medium,
  onSignIn,
  onSignOut,
  onChangeBoard,
  onChangeMedium,
  onToggleSelectedSubject,
  onOpenChapter,
  onOpenAdmin,
}) => {
  const totalChapters = chapters.length;
  const completedCount = profile.completedChapters.length;
  const overallPct = totalChapters > 0 ? Math.round((completedCount / totalChapters) * 100) : 0;
  const avgScore =
    scorecards.length > 0
      ? Math.round(scorecards.reduce((sum, s) => sum + s.percentage, 0) / scorecards.length)
      : 0;

  const lastVisitedChapter = chapters.find((c) => c.id === profile.lastVisitedChapterId) || chapters[0];
  const favoriteChapterObjs = chapters.filter((c) => profile.favoriteChapters.includes(c.id));

  return (
    <div className="space-y-6 pb-8">
      {/* Account Header */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shrink-0">
            <UserIcon className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              {isSignedIn
                ? profile.displayName
                : medium === 'hi'
                ? 'अतिथि विद्यार्थी (Guest Student)'
                : 'Guest Student'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              {isSignedIn
                ? `${profile.email} · ${medium === 'hi' ? 'क्लाउड सिंक सक्रिय' : 'Cloud Sync Active'}`
                : medium === 'hi'
                ? 'प्रगति व टेस्ट स्कोरकार्ड क्लाउड में सुरक्षित रखने के लिए Google से लॉगिन करें'
                : 'Sign in with Google to save progress, favorites, and test scorecards across devices'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {isAdmin && (
            <button
              type="button"
              onClick={onOpenAdmin}
              className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-600 text-white text-sm font-semibold hover:bg-violet-700 transition-tactile whitespace-nowrap"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{medium === 'hi' ? 'एडमिन CMS खोलें' : 'Open Admin CMS'}</span>
            </button>
          )}
          {isSignedIn ? (
            <button
              type="button"
              onClick={onSignOut}
              className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-tactile whitespace-nowrap"
            >
              <LogOut className="w-4 h-4" />
              <span>{medium === 'hi' ? 'लॉगआउट' : 'Sign Out'}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onSignIn}
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-tactile whitespace-nowrap"
            >
              <LogIn className="w-4 h-4" />
              <span>{medium === 'hi' ? 'Google से लॉगिन करें' : 'Sign In with Google'}</span>
            </button>
          )}
        </div>
      </section>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-1">
          <div className="text-xs text-slate-500">{medium === 'hi' ? 'पूर्ण अध्याय' : 'Chapters Completed'}</div>
          <div className="text-2xl font-bold font-math text-blue-700 tabular-nums">
            {completedCount}/{totalChapters}
          </div>
          <div className="text-xs text-slate-500 tabular-nums">{overallPct}% {medium === 'hi' ? 'पाठ्यक्रम' : 'Syllabus'}</div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-1">
          <div className="text-xs text-slate-500">{medium === 'hi' ? 'पसंदीदा अध्याय' : 'Saved Favorites'}</div>
          <div className="text-2xl font-bold font-math text-orange-600 tabular-nums">
            {profile.favoriteChapters.length}
          </div>
          <div className="text-xs text-slate-500">{medium === 'hi' ? 'त्वरित पुनरावृत्ति' : 'Quick Revision'}</div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-1">
          <div className="text-xs text-slate-500">{medium === 'hi' ? 'दिए गए टेस्ट' : 'Tests Attempted'}</div>
          <div className="text-2xl font-bold font-math text-emerald-700 tabular-nums">{scorecards.length}</div>
          <div className="text-xs text-slate-500">{medium === 'hi' ? 'ऑनलाइन स्कोरकार्ड' : 'Recorded Results'}</div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-1">
          <div className="text-xs text-slate-500">{medium === 'hi' ? 'औसत टेस्ट स्कोर' : 'Average Test Score'}</div>
          <div className="text-2xl font-bold font-math text-violet-700 tabular-nums">{avgScore}%</div>
          <div className="text-xs text-slate-500">{medium === 'hi' ? 'बोर्ड तैयारी स्तर' : 'Exam Readiness'}</div>
        </div>
      </div>

      {/* Continue Studying Banner */}
      {lastVisitedChapter && (
        <section className="bg-blue-600 text-white rounded-2xl p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-blue-100">
              {medium === 'hi' ? 'अंतिम पढ़े गए अध्याय से जारी रखें' : 'Continue Where You Left Off'}
            </p>
            <h2 className="text-lg sm:text-xl font-bold">
              {medium === 'hi' ? `अध्याय ${lastVisitedChapter.chapterNumber}: ` : `Ch ${lastVisitedChapter.chapterNumber}: `}
              {lastVisitedChapter.title[medium]}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onOpenChapter(lastVisitedChapter)}
            className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-blue-700 text-sm font-bold hover:bg-blue-50 transition-tactile whitespace-nowrap"
          >
            <PlayCircle className="w-4 h-4" />
            <span>{medium === 'hi' ? 'पढ़ाई जारी रखें' : 'Resume Chapter'}</span>
          </button>
        </section>
      )}

      {/* Board, Medium & Subject Preferences */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
          <h2 className="text-lg font-bold text-slate-900">
            {medium === 'hi' ? 'बोर्ड, माध्यम एवं विषय चयन' : 'Board, Medium & Subject Setup'}
          </h2>

          <div className="space-y-2">
            <label htmlFor="dash-board-select" className="block text-xs font-semibold text-slate-600">
              {medium === 'hi' ? 'शिक्षा बोर्ड चुनें' : 'Education Board'}
            </label>
            <select
              id="dash-board-select"
              value={profile.board}
              onChange={(e) => onChangeBoard(e.target.value as BoardId)}
              className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-900"
            >
              {BOARDS.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name[medium]} ({b.academicYear})
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-semibold text-slate-600">
              {medium === 'hi' ? 'अध्ययन माध्यम' : 'Study Medium'}
            </span>
            <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl">
              <button
                type="button"
                onClick={() => onChangeMedium('en')}
                className={`min-h-[40px] rounded-lg text-sm font-semibold transition-tactile ${
                  medium === 'en' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                English Medium
              </button>
              <button
                type="button"
                onClick={() => onChangeMedium('hi')}
                className={`min-h-[40px] rounded-lg text-sm font-semibold transition-tactile ${
                  medium === 'hi' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                हिंदी माध्यम
              </button>
            </div>
          </div>

          <div className="space-y-2.5">
            <span className="block text-xs font-semibold text-slate-600">
              {medium === 'hi' ? 'अपने विषय चुनें' : 'Your Selected Subjects'}
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {subjects.map((sub) => {
                const selected = profile.selectedSubjects.includes(sub.id);
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => onToggleSelectedSubject(sub.id)}
                    className={`min-h-[42px] px-3 py-2 rounded-xl border text-left text-xs sm:text-sm font-medium flex items-center justify-between gap-2 transition-tactile ${
                      selected
                        ? 'bg-blue-50 border-blue-300 text-blue-900 font-semibold'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <span className="truncate">{sub.name[medium]}</span>
                    {selected && <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Subject-wise Progress Tracker */}
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
          <h2 className="text-lg font-bold text-slate-900">
            {medium === 'hi' ? 'विषय-वार पाठ्यक्रम प्रगति' : 'Subject-Wise Syllabus Progress'}
          </h2>
          <div className="space-y-4">
            {subjects.map((sub) => {
              const subChs = chapters.filter((c) => c.subjectId === sub.id);
              const done = subChs.filter((c) => profile.completedChapters.includes(c.id)).length;
              const pct = subChs.length > 0 ? Math.round((done / subChs.length) * 100) : 0;
              const ac = getAccentClasses(sub.accent);
              return (
                <div key={sub.id} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <span className="font-semibold text-slate-800">{sub.name[medium]}</span>
                    <span className="font-math text-slate-600 tabular-nums">
                      {done}/{subChs.length} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${ac.bar}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Favorites & Test History */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-orange-600" />
            <h2 className="text-lg font-bold text-slate-900">
              {medium === 'hi' ? 'सहेजे गए पसंदीदा अध्याय' : 'Saved Favorite Chapters'}
            </h2>
          </div>
          {favoriteChapterObjs.length === 0 ? (
            <p className="text-sm text-slate-500">
              {medium === 'hi'
                ? 'किसी भी अध्याय को खोलकर "पसंदीदा" बटन दबाएँ ताकि वह यहाँ दिखे।'
                : 'Bookmark any chapter while studying to keep it handy for quick revision.'}
            </p>
          ) : (
            <div className="divide-y divide-slate-100">
              {favoriteChapterObjs.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => onOpenChapter(ch)}
                  className="w-full min-h-[48px] py-3 text-left flex items-center justify-between gap-3 hover:bg-slate-50 px-2 rounded-lg transition-tactile"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-slate-900 truncate">{ch.title[medium]}</div>
                    <div className="text-xs text-slate-500">Ch {ch.chapterNumber}</div>
                  </div>
                  <BookOpen className="w-4 h-4 text-blue-600 shrink-0" />
                </button>
              ))}
            </div>
          )}
        </section>

        <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-emerald-600" />
            <h2 className="text-lg font-bold text-slate-900">
              {medium === 'hi' ? 'परीक्षा स्कोरकार्ड इतिहास' : 'Online Test Scorecards'}
            </h2>
          </div>
          {scorecards.length === 0 ? (
            <p className="text-sm text-slate-500">
              {medium === 'hi'
                ? 'अभी तक कोई ऑनलाइन टेस्ट नहीं दिया गया है।'
                : 'No online tests completed yet. Head to Online Tests to earn your first scorecard.'}
            </p>
          ) : (
            <div className="divide-y divide-slate-100">
              {scorecards.slice(0, 6).map((sc) => (
                <div key={sc.id} className="py-3 flex items-center justify-between gap-3 text-sm">
                  <div className="min-w-0">
                    <div className="font-semibold text-slate-900 truncate">{sc.testTitle}</div>
                    <div className="text-xs text-slate-500">{sc.board.toUpperCase()}</div>
                  </div>
                  <div className="font-math font-bold text-emerald-700 tabular-nums shrink-0">
                    {sc.score}/{sc.totalQuestions} ({sc.percentage}%)
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
