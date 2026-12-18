import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  ArrowLeft,
  ArrowRight,
  Atom,
  Award,
  BookMarked,
  BookOpen,
  Bookmark,
  Building2,
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  FileText,
  FlaskConical,
  Globe2,
  Home,
  Languages,
  Laptop,
  LogIn,
  Palette,
  PlayCircle,
  Search,
  ShieldCheck,
  User as UserIcon,
} from 'lucide-react';
import {
  auth,
  BOOTSTRAPPED_ADMIN_EMAIL,
  db,
  handleFirestoreError,
  OperationType,
  signInWithGoogle,
  signOutStudent,
} from './firebase';
import {
  AppView,
  BoardId,
  Chapter,
  Medium,
  OnlineTest,
  SchoolSelection,
  StudentProfile,
  Subject,
  TestScorecard,
  Textbook,
} from './types';
import { HERO_STUDY_IMAGE } from './data/boardsAndSubjects';
import {
  BOARDS,
  BUILTIN_CHAPTERS,
  BUILTIN_SAMPLE_PAPERS,
  BUILTIN_SUBJECTS,
  BUILTIN_TESTS,
  CLASS10_TEXTBOOKS,
  getAccentClasses,
  getSamplePapersBySubject,
  mergeTestsWithCms,
} from './data/curriculumIndex';
import { BrandLogo } from './components/BrandLogo';
import { BooksLibraryView } from './components/BooksLibraryView';
import { SchoolSelectorModal } from './components/SchoolSelectorModal';
import { ChapterStudyView } from './components/ChapterStudyView';
import { OnlineTestsView } from './components/OnlineTestsView';
import { SamplePapersView } from './components/SamplePapersView';
import { StudentDashboardView } from './components/StudentDashboardView';
import { AdminPanelView } from './components/AdminPanelView';
import { SmartSearchView } from './components/SmartSearchView';
import { OfflineIndicator, PWAInstallButton } from './components/PWAInstallBanner';

const LOCAL_PROFILE_KEY = 'sharma_classes_10_profile_v1';
const LOCAL_SCORES_KEY = 'sharma_classes_10_scores_v1';
const LOCAL_SCHOOL_KEY = 'sharma_classes_10_school_v1';

const DEFAULT_PROFILE: StudentProfile = {
  uid: 'guest',
  displayName: 'Student',
  email: '',
  board: 'cbse',
  medium: 'en',
  selectedSubjects: ['math', 'science', 'sst', 'english', 'hindi', 'sanskrit', 'it', 'electives', 'board_special'],
  completedChapters: [],
  favoriteChapters: [],
  lastVisitedChapterId: 'math-ch1',
  lastVisitedSubjectId: 'math',
  role: 'student',
};

function loadLocalProfile(): StudentProfile {
  try {
    const raw = localStorage.getItem(LOCAL_PROFILE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    return { ...DEFAULT_PROFILE, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_PROFILE;
  }
}

function loadLocalScores(): TestScorecard[] {
  try {
    const raw = localStorage.getItem(LOCAL_SCORES_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function loadLocalSchool(): SchoolSelection | null {
  try {
    const raw = localStorage.getItem(LOCAL_SCHOOL_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as SchoolSelection;
  } catch {
    return null;
  }
}

function SubjectGlyph({ id, className }: { id: string; className?: string }) {
  switch (id) {
    case 'math':
      return <Calculator className={className} />;
    case 'science':
      return <Atom className={className} />;
    case 'sst':
      return <Globe2 className={className} />;
    case 'english':
      return <BookOpen className={className} />;
    case 'hindi':
      return <Languages className={className} />;
    case 'sanskrit':
      return <BookMarked className={className} />;
    case 'it':
      return <Laptop className={className} />;
    case 'electives':
      return <Palette className={className} />;
    case 'board_special':
      return <FlaskConical className={className} />;
    default:
      return <Compass className={className} />;
  }
}

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  const [profile, setProfile] = useState<StudentProfile>(loadLocalProfile);
  const [scorecards, setScorecards] = useState<TestScorecard[]>(loadLocalScores);
  const [school, setSchool] = useState<SchoolSelection | null>(loadLocalSchool);
  const [schoolModalOpen, setSchoolModalOpen] = useState(false);

  // Live CMS state from Firestore merged with built-in curriculum
  const [cmsSubjects, setCmsSubjects] = useState<Subject[]>([]);
  const [cmsChapters, setCmsChapters] = useState<Chapter[]>([]);
  const [cmsQuestionsByChapter, setCmsQuestionsByChapter] = useState<Record<string, Chapter['questions']>>({});
  const [cmsTests, setCmsTests] = useState<OnlineTest[]>([]);
  const [boardOverrides, setBoardOverrides] = useState<Record<string, { examPatternEn: string; examPatternHi: string; academicYear: string }>>({});

  // Navigation State
  const [view, setView] = useState<AppView>('home');
  const [activeSubjectId, setActiveSubjectId] = useState<string>('math');
  const [activeBranchFilter, setActiveBranchFilter] = useState<string>('all');
  const [activeChapterId, setActiveChapterId] = useState<string>('math-ch1');
  const [testSubjectFilter, setTestSubjectFilter] = useState<string>('all');
  const [samplePaperSubjectFilter, setSamplePaperSubjectFilter] = useState<string>('all');
  const [activeSamplePaperId, setActiveSamplePaperId] = useState<string | null>(null);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [authNotice, setAuthNotice] = useState('');

  const medium: Medium = profile.medium;
  const board: BoardId = profile.board;

  // Merge built-in + Firestore CMS curriculum cleanly
  const allSubjects = useMemo<Subject[]>(() => {
    const map = new Map<string, Subject>();
    for (const s of BUILTIN_SUBJECTS) map.set(s.id, s);
    for (const s of cmsSubjects) map.set(s.id, s);
    return Array.from(map.values());
  }, [cmsSubjects]);

  const allChapters = useMemo<Chapter[]>(() => {
    const base = [...BUILTIN_CHAPTERS, ...cmsChapters];
    return base.map((ch) => {
      const extraQs = cmsQuestionsByChapter[ch.id] || [];
      if (extraQs.length === 0) return ch;
      return {
        ...ch,
        questions: [...ch.questions, ...extraQs],
      };
    });
  }, [cmsChapters, cmsQuestionsByChapter]);

  const allTests = useMemo<OnlineTest[]>(() => {
    const builtCmsTests: OnlineTest[] = cmsTests.map((t) => {
      if (t.questions.length > 0) return t;
      // Dynamically gather MCQs from selected subject so Admin-created tests run immediately
      const pool = allChapters
        .filter((c) => t.subjectId === 'all' || c.subjectId === t.subjectId)
        .flatMap((c) =>
          c.questions
            .filter((q) => q.qType === 'mcq' && q.options && q.correctIndex !== undefined)
            .map((q) => ({
              id: q.id,
              question: q.question,
              options: q.options!,
              correctIndex: q.correctIndex!,
              explanation: q.explanation || q.answer,
              chapterRef: c.title,
            }))
        )
        .slice(0, 10);
      return { ...t, questions: pool };
    });
    return mergeTestsWithCms(BUILTIN_TESTS, builtCmsTests);
  }, [cmsTests, allChapters]);

  const currentBoardInfo = useMemo(() => {
    const found = BOARDS.find((b) => b.id === board) || BOARDS[0];
    const override = boardOverrides[board];
    if (!override) return found;
    return {
      ...found,
      academicYear: override.academicYear || found.academicYear,
      examPattern: {
        en: override.examPatternEn || found.examPattern.en,
        hi: override.examPatternHi || found.examPattern.hi,
      },
    };
  }, [board, boardOverrides]);

  // Fetch published CMS content from Firestore
  const loadCmsContent = useCallback(async () => {
    try {
      const [subSnap, chSnap, qSnap, tSnap, bSnap] = await Promise.all([
        getDocs(query(collection(db, 'cmsSubjects'), where('isPublished', '==', true), limit(30))),
        getDocs(query(collection(db, 'cmsChapters'), where('isPublished', '==', true), limit(60))),
        getDocs(query(collection(db, 'cmsQuestions'), where('isPublished', '==', true), limit(100))),
        getDocs(query(collection(db, 'cmsTests'), where('isPublished', '==', true), limit(30))),
        getDocs(query(collection(db, 'boardSyllabi'), where('isPublished', '==', true), limit(10))),
      ]);

      setCmsSubjects(
        subSnap.docs.map((d) => {
          const v = d.data();
          return {
            id: String(v.id || d.id),
            name: { en: String(v.nameEn || ''), hi: String(v.nameHi || v.nameEn || '') },
            shortDesc: { en: String(v.descriptionEn || ''), hi: String(v.descriptionHi || v.descriptionEn || '') },
            accent: (v.accentColor as Subject['accent']) || 'blue',
            boards: Array.isArray(v.boards) ? (v.boards as BoardId[]) : ['cbse'],
            branches: [{ en: 'Core Syllabus', hi: 'मुख्य पाठ्यक्रम' }],
            examWeightage: { en: 'Board Syllabus', hi: 'बोर्ड पाठ्यक्रम' },
            isFromCms: true,
          };
        })
      );

      setCmsChapters(
        chSnap.docs.map((d) => {
          const v = d.data();
          return {
            id: String(v.id || d.id),
            subjectId: String(v.subjectId || 'math'),
            chapterNumber: Number(v.chapterNumber || 1),
            title: { en: String(v.titleEn || ''), hi: String(v.titleHi || v.titleEn || '') },
            boards: Array.isArray(v.boards) ? (v.boards as BoardId[]) : ['cbse'],
            estimatedMinutes: 30,
            summary: { en: String(v.summaryEn || ''), hi: String(v.summaryHi || v.summaryEn || '') },
            detailedNotes: [
              {
                heading: { en: 'Chapter Study Notes', hi: 'अध्याय अध्ययन नोट्स' },
                body: { en: String(v.notesEn || ''), hi: String(v.notesHi || v.notesEn || '') },
                keyPoints: [],
              },
            ],
            mindMap: [
              {
                heading: { en: 'Key Overview', hi: 'मुख्य सारांश' },
                color: 'blue',
                points: [{ en: String(v.summaryEn || ''), hi: String(v.summaryHi || v.summaryEn || '') }],
              },
            ],
            definitions: [],
            pdfNoteUrl: v.pdfNoteUrl ? String(v.pdfNoteUrl) : undefined,
            visual: v.diagramUrl
              ? {
                  kind: 'image',
                  imageUrl: String(v.diagramUrl),
                  title: { en: String(v.titleEn || 'Diagram'), hi: String(v.titleHi || 'चित्र') },
                  caption: { en: String(v.diagramCaptionEn || ''), hi: String(v.diagramCaptionHi || '') },
                }
              : undefined,
            questions: [],
            isFromCms: true,
          };
        })
      );

      const qMap: Record<string, Chapter['questions']> = {};
      for (const d of qSnap.docs) {
        const v = d.data();
        const cid = String(v.chapterId || '');
        if (!cid) continue;
        if (!qMap[cid]) qMap[cid] = [];
        qMap[cid].push({
          id: String(v.id || d.id),
          qType: (v.qType as Chapter['questions'][number]['qType']) || 'sa',
          question: { en: String(v.questionEn || ''), hi: String(v.questionHi || v.questionEn || '') },
          answer: { en: String(v.answerEn || ''), hi: String(v.answerHi || v.answerEn || '') },
          options:
            Array.isArray(v.optionsEn) && v.optionsEn.length > 0
              ? { en: v.optionsEn.map(String), hi: (v.optionsHi || v.optionsEn).map(String) }
              : undefined,
          correctIndex: typeof v.correctIndex === 'number' ? v.correctIndex : undefined,
          marks: Number(v.marks || 1),
          isImportant: Boolean(v.isImportant),
        });
      }
      setCmsQuestionsByChapter(qMap);

      setCmsTests(
        tSnap.docs.map((d) => {
          const v = d.data();
          return {
            id: String(v.id || d.id),
            title: { en: String(v.titleEn || ''), hi: String(v.titleHi || v.titleEn || '') },
            subjectId: String(v.subjectId || 'math'),
            board: (v.board as BoardId | 'all') || 'all',
            testType: (v.testType as OnlineTest['testType']) || 'chapter',
            durationMinutes: Number(v.durationMinutes || 15),
            totalMarks: Number(v.totalMarks || 20),
            description: {
              en: 'Admin-published Class 10 examination practice test.',
              hi: 'एडमिन द्वारा प्रकाशित कक्षा 10 परीक्षा अभ्यास टेस्ट।',
            },
            questions: [],
            isFromCms: true,
          };
        })
      );

      const bMap: Record<string, { examPatternEn: string; examPatternHi: string; academicYear: string }> = {};
      for (const d of bSnap.docs) {
        const v = d.data();
        bMap[String(v.id || d.id)] = {
          examPatternEn: String(v.examPatternEn || ''),
          examPatternHi: String(v.examPatternHi || ''),
          academicYear: String(v.academicYear || '2026-27'),
        };
      }
      setBoardOverrides(bMap);
    } catch (err) {
      console.warn('CMS fetch skipped or offline:', err);
    }
  }, []);

  useEffect(() => {
    void loadCmsContent();
  }, [loadCmsContent]);

  // Auth listener + Student Firestore Profile & Scorecards Sync
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (!firebaseUser) {
        setIsAdmin(false);
        setAuthReady(true);
        return;
      }

      const emailLower = (firebaseUser.email || '').toLowerCase();
      let adminFlag = Boolean(firebaseUser.emailVerified && emailLower === BOOTSTRAPPED_ADMIN_EMAIL);

      try {
        if (!adminFlag) {
          const adminDoc = await getDoc(doc(db, 'admins', firebaseUser.uid));
          if (adminDoc.exists()) adminFlag = true;
        }
      } catch {
        // Non-admin or offline
      }
      setIsAdmin(adminFlag);

      // Load or create /students/{uid}
      const studentRef = doc(db, 'students', firebaseUser.uid);
      try {
        const snap = await getDoc(studentRef);
        if (snap.exists()) {
          const d = snap.data();
          const synced: StudentProfile = {
            uid: firebaseUser.uid,
            displayName: String(d.displayName || firebaseUser.displayName || 'Student'),
            email: String(d.email || firebaseUser.email || ''),
            board: (d.board as BoardId) || 'cbse',
            medium: (d.medium as Medium) || 'en',
            selectedSubjects: Array.isArray(d.selectedSubjects) ? d.selectedSubjects.map(String) : DEFAULT_PROFILE.selectedSubjects,
            completedChapters: Array.isArray(d.completedChapters) ? d.completedChapters.map(String) : [],
            favoriteChapters: Array.isArray(d.favoriteChapters) ? d.favoriteChapters.map(String) : [],
            lastVisitedChapterId: String(d.lastVisitedChapterId || 'math-ch1'),
            lastVisitedSubjectId: String(d.lastVisitedSubjectId || 'math'),
            role: d.role === 'admin' ? 'admin' : 'student',
          };
          setProfile(synced);
          localStorage.setItem(LOCAL_PROFILE_KEY, JSON.stringify(synced));
        } else if (firebaseUser.emailVerified) {
          const local = loadLocalProfile();
          const fresh: StudentProfile = {
            ...local,
            uid: firebaseUser.uid,
            displayName: (firebaseUser.displayName || 'Class 10 Student').slice(0, 100),
            email: (firebaseUser.email || 'student@example.com').slice(0, 200),
            role: 'student',
          };
          await setDoc(studentRef, {
            uid: fresh.uid,
            displayName: fresh.displayName,
            email: fresh.email,
            board: fresh.board,
            medium: fresh.medium,
            selectedSubjects: fresh.selectedSubjects.slice(0, 12),
            completedChapters: fresh.completedChapters.slice(0, 200),
            favoriteChapters: fresh.favoriteChapters.slice(0, 200),
            lastVisitedChapterId: fresh.lastVisitedChapterId.slice(0, 128),
            lastVisitedSubjectId: fresh.lastVisitedSubjectId.slice(0, 128),
            role: 'student',
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          setProfile(fresh);
          localStorage.setItem(LOCAL_PROFILE_KEY, JSON.stringify(fresh));
        }

        // Load student's own test scorecards
        const resSnap = await getDocs(
          query(collection(db, 'testResults'), where('studentId', '==', firebaseUser.uid), limit(50))
        );
        const remoteScores: TestScorecard[] = resSnap.docs
          .map((d) => {
            const v = d.data();
            return {
              id: String(v.id || d.id),
              studentId: String(v.studentId || firebaseUser.uid),
              testId: String(v.testId || ''),
              testTitle: String(v.testTitle || 'Online Test'),
              subjectId: String(v.subjectId || 'all'),
              board: (v.board as BoardId) || 'cbse',
              medium: (v.medium as Medium) || 'en',
              score: Number(v.score || 0),
              totalQuestions: Number(v.totalQuestions || 1),
              percentage: Number(v.percentage || 0),
              timeTakenSec: Number(v.timeTakenSec || 0),
              status: 'completed' as const,
              createdAtMs: v.createdAt?.toMillis ? v.createdAt.toMillis() : Date.now(),
            };
          })
          .sort((a, b) => b.createdAtMs - a.createdAtMs);
        setScorecards(remoteScores);
        localStorage.setItem(LOCAL_SCORES_KEY, JSON.stringify(remoteScores));
      } catch (err) {
        console.error('Student sync error:', err);
      } finally {
        setAuthReady(true);
      }
    });

    return () => unsub();
  }, []);

  // Persist profile updates safely (localStorage + Firestore when authenticated)
  const updateStudentProfile = useCallback(
    async (updater: (prev: StudentProfile) => StudentProfile) => {
      let nextProfile: StudentProfile = profile;
      setProfile((prev) => {
        nextProfile = updater(prev);
        localStorage.setItem(LOCAL_PROFILE_KEY, JSON.stringify(nextProfile));
        return nextProfile;
      });

      if (user && user.emailVerified) {
        try {
          await updateDoc(doc(db, 'students', user.uid), {
            displayName: nextProfile.displayName.slice(0, 100),
            board: nextProfile.board,
            medium: nextProfile.medium,
            selectedSubjects: nextProfile.selectedSubjects.slice(0, 12),
            completedChapters: nextProfile.completedChapters.slice(0, 200),
            favoriteChapters: nextProfile.favoriteChapters.slice(0, 200),
            lastVisitedChapterId: nextProfile.lastVisitedChapterId.slice(0, 128),
            lastVisitedSubjectId: nextProfile.lastVisitedSubjectId.slice(0, 128),
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, `students/${user.uid}`);
        }
      }
    },
    [profile, user]
  );

  const handleSaveScorecard = async (
    result: Omit<TestScorecard, 'id' | 'studentId' | 'createdAtMs'>
  ) => {
    const id = `res_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
    const localCard: TestScorecard = {
      ...result,
      id,
      studentId: user?.uid || 'guest',
      createdAtMs: Date.now(),
    };
    setScorecards((prev) => {
      const next = [localCard, ...prev].slice(0, 50);
      localStorage.setItem(LOCAL_SCORES_KEY, JSON.stringify(next));
      return next;
    });

    if (user && user.emailVerified) {
      try {
        await setDoc(doc(db, 'testResults', id), {
          id,
          studentId: user.uid,
          testId: result.testId.slice(0, 128),
          testTitle: result.testTitle.slice(0, 200),
          subjectId: result.subjectId.slice(0, 64),
          board: result.board,
          medium: result.medium,
          score: result.score,
          totalQuestions: result.totalQuestions,
          percentage: result.percentage,
          timeTakenSec: result.timeTakenSec,
          status: 'completed',
          createdAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `testResults/${id}`);
      }
    }
  };

  const handleSignIn = async () => {
    setAuthNotice('');
    try {
      await signInWithGoogle();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Sign-in cancelled.';
      setAuthNotice(msg);
    }
  };

  const handleSignOut = async () => {
    await signOutStudent();
    setProfile(loadLocalProfile());
    setView('home');
  };

  const openSubject = (subjectId: string) => {
    setActiveSubjectId(subjectId);
    setActiveBranchFilter('all');
    setView('subject_detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openChapter = (chapter: Chapter) => {
    setActiveSubjectId(chapter.subjectId);
    setActiveChapterId(chapter.id);
    setView('chapter_study');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    void updateStudentProfile((prev) => ({
      ...prev,
      lastVisitedChapterId: chapter.id,
      lastVisitedSubjectId: chapter.subjectId,
    }));
  };

  const handleSelectSchool = (nextSchool: SchoolSelection) => {
    setSchool(nextSchool);
    try {
      localStorage.setItem(LOCAL_SCHOOL_KEY, JSON.stringify(nextSchool));
    } catch {
      // Ignore storage quota errors
    }
    void updateStudentProfile((prev) => ({
      ...prev,
      board: nextSchool.board,
    }));
  };

  const handleClearSchool = () => {
    setSchool(null);
    try {
      localStorage.removeItem(LOCAL_SCHOOL_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const handleOpenBookChapters = (book: Textbook) => {
    setActiveSubjectId(book.subjectId);
    setActiveBranchFilter(book.branchFilter || 'all');
    setView('subject_detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openSamplePaper = (paperId: string, subjectId = 'all') => {
    setSamplePaperSubjectFilter(subjectId);
    setActiveSamplePaperId(paperId);
    setView('sample_papers');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeSubject = allSubjects.find((s) => s.id === activeSubjectId) || allSubjects[0];
  const activeSubjectPapers = useMemo(
    () => getSamplePapersBySubject(activeSubject.id),
    [activeSubject.id]
  );
  const activeSubjectBooks = useMemo(
    () => CLASS10_TEXTBOOKS.filter((b) => b.subjectId === activeSubject.id),
    [activeSubject.id]
  );
  const subjectChapters = useMemo(
    () =>
      allChapters
        .filter((c) => c.subjectId === activeSubject.id)
        .sort((a, b) => a.chapterNumber - b.chapterNumber),
    [allChapters, activeSubject.id]
  );

  const visibleSubjectChapters = useMemo(() => {
    if (activeBranchFilter === 'all') return subjectChapters;
    return subjectChapters.filter((c) => c.branch?.en === activeBranchFilter);
  }, [subjectChapters, activeBranchFilter]);

  const activeChapter = allChapters.find((c) => c.id === activeChapterId) || subjectChapters[0] || allChapters[0];
  const lastVisitedChapter = allChapters.find((c) => c.id === profile.lastVisitedChapterId) || allChapters[0];

  const navItems: { id: AppView; label: { en: string; hi: string } }[] = [
    { id: 'home', label: { en: 'Home', hi: 'होम' } },
    { id: 'books', label: { en: 'Books', hi: 'पुस्तकें' } },
    { id: 'subjects', label: { en: 'Subjects', hi: 'विषय' } },
    { id: 'sample_papers', label: { en: 'Papers & PYQ', hi: 'पेपर व PYQ' } },
    { id: 'tests', label: { en: 'Tests', hi: 'टेस्ट' } },
    { id: 'dashboard', label: { en: 'Dashboard', hi: 'डैशबोर्ड' } },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* TOP BAR CONTRACT: 1-row, 3-zone header with Sharma Classes 100% FREE Emblem Logo */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 md:h-[72px] flex items-center justify-between gap-3 md:gap-6">
          {/* Zone 1: Custom Brand Logo — Sharma Classes for 10th Class 100% FREE */}
          <button
            type="button"
            onClick={() => setView('home')}
            className="text-left hover:opacity-95 transition-opacity shrink-0 focus:outline-none"
            aria-label="Sharma Classes for 10th Class 100% Free — Home"
          >
            <BrandLogo medium={medium} />
          </button>

          {/* Zone 2: Concise Single-Line Text Navigation Links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-5 text-sm font-medium text-slate-600" aria-label="Primary">
            {navItems.map((item) => {
              const isActive =
                view === item.id ||
                (item.id === 'subjects' && (view === 'subject_detail' || view === 'chapter_study'));
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (item.id === 'sample_papers') {
                      setSamplePaperSubjectFilter('all');
                      setActiveSamplePaperId(null);
                    }
                    setView(item.id);
                  }}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                    isActive
                      ? 'text-blue-700 border-blue-600 font-semibold'
                      : 'border-transparent hover:text-slate-900'
                  }`}
                >
                  {item.label[medium]}
                </button>
              );
            })}
            {isAdmin && (
              <button
                type="button"
                onClick={() => setView('admin')}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                  view === 'admin'
                    ? 'text-violet-700 border-violet-600 font-semibold'
                    : 'border-transparent hover:text-slate-900'
                }`}
              >
                {medium === 'hi' ? 'एडमिन' : 'Admin'}
              </button>
            )}
          </nav>

          {/* Zone 3: 1 Primary CTA Button */}
          <div className="shrink-0">
            {user ? (
              <button
                type="button"
                onClick={() => setView('dashboard')}
                className="min-h-[40px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-blue-600 text-white text-xs sm:text-sm font-semibold hover:bg-blue-700 transition-tactile whitespace-nowrap shrink-0"
              >
                <UserIcon className="w-4 h-4" />
                <span className="max-w-[95px] truncate">{profile.displayName.split(' ')[0]}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void handleSignIn()}
                disabled={!authReady}
                className="min-h-[40px] inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl bg-blue-600 text-white text-xs sm:text-sm font-semibold hover:bg-blue-700 transition-tactile whitespace-nowrap shrink-0"
              >
                <LogIn className="w-4 h-4" />
                <span>{medium === 'hi' ? 'लॉगिन' : 'Sign In'}</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* WORKSPACE UTILITY STRIP (Board Selector, School Selector, Bilingual Switch, Search & PWA Install) */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <label htmlFor="global-board-select" className="sr-only">
              Select Board
            </label>
            <select
              id="global-board-select"
              value={board}
              onChange={(e) => void updateStudentProfile((p) => ({ ...p, board: e.target.value as BoardId }))}
              className="min-h-[38px] px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs sm:text-sm font-semibold text-slate-800 focus:border-blue-600 focus:outline-none"
            >
              {BOARDS.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.shortName[medium]} ({b.academicYear})
                </option>
              ))}
            </select>

            {/* School Selection Button (School सुविधा) */}
            <button
              type="button"
              onClick={() => setSchoolModalOpen(true)}
              className={`min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs sm:text-sm font-semibold transition-tactile whitespace-nowrap max-w-[230px] sm:max-w-[280px] ${
                school
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800 hover:bg-emerald-100'
                  : 'bg-blue-50 border-blue-200 text-blue-800 hover:bg-blue-100'
              }`}
            >
              <Building2 className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">
                {school
                  ? school.schoolName
                  : medium === 'hi'
                  ? 'अपना स्कूल चुनें'
                  : 'Select Your School'}
              </span>
            </button>

            {/* Instant Bilingual Language Switch */}
            <div className="inline-flex items-center p-0.5 bg-slate-100 rounded-xl" role="group" aria-label="Study Medium">
              <button
                type="button"
                onClick={() => void updateStudentProfile((p) => ({ ...p, medium: 'en' }))}
                className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-semibold transition-tactile whitespace-nowrap ${
                  medium === 'en' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => void updateStudentProfile((p) => ({ ...p, medium: 'hi' }))}
                className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-semibold transition-tactile whitespace-nowrap ${
                  medium === 'hi' ? 'bg-white text-orange-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                हिंदी
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setView('search')}
              className={`min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-tactile whitespace-nowrap ${
                view === 'search'
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{medium === 'hi' ? 'खोजें' : 'Smart Search'}</span>
            </button>
            <button
              type="button"
              onClick={() => setView('books')}
              className="lg:hidden min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 text-xs font-semibold whitespace-nowrap"
            >
              <BookMarked className="w-3.5 h-3.5 text-blue-600" />
              <span>{medium === 'hi' ? 'पुस्तकें' : 'Books'}</span>
            </button>
            {isAdmin && (
              <button
                type="button"
                onClick={() => setView('admin')}
                className="lg:hidden min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-violet-50 text-violet-700 text-xs font-semibold border border-violet-200 whitespace-nowrap"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Admin</span>
              </button>
            )}
            <PWAInstallButton medium={medium} />
          </div>
        </div>
      </div>

      {authNotice && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 w-full">
          <div className="p-3 rounded-xl bg-orange-50 border border-orange-200 text-xs sm:text-sm text-orange-900 flex items-center justify-between gap-2">
            <span>{authNotice}</span>
            <button type="button" onClick={() => setAuthNotice('')} className="font-bold text-orange-700 px-2">
              ×
            </button>
          </div>
        </div>
      )}

      {/* MAIN CONTENT CONTAINER */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-6 pb-24 md:pb-12">
        {/* ================= HOME VIEW ================= */}
        {view === 'home' && (
          <div className="space-y-10">
            {/* Hero 2-Column Split (Balanced items-stretch) */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500">
                    <span className="font-semibold text-blue-700">{currentBoardInfo.code}</span>
                    <span aria-hidden="true">·</span>
                    <span>{currentBoardInfo.academicYear}</span>
                    <span aria-hidden="true">·</span>
                    <span>{medium === 'hi' ? 'हिंदी एवं अंग्रेज़ी माध्यम' : 'English & Hindi Medium'}</span>
                  </div>

                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight leading-[1.12]">
                    {medium === 'hi'
                      ? 'शर्मा क्लासेस — कक्षा 10 की संपूर्ण स्मार्ट पढ़ाई'
                      : 'Master Class 10 Board Exams with Complete Clarity'}
                  </h1>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                    {currentBoardInfo.syllabusNote[medium]}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => openChapter(lastVisitedChapter)}
                      className="min-h-[48px] inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-tactile whitespace-nowrap"
                    >
                      <PlayCircle className="w-4 h-4" />
                      <span>
                        {profile.completedChapters.length > 0
                          ? medium === 'hi'
                            ? 'पढ़ाई जारी रखें'
                            : 'Continue Studying'
                          : medium === 'hi'
                          ? 'अध्ययन शुरू करें'
                          : 'Start Studying Now'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setView('books')}
                      className="min-h-[48px] inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition-tactile whitespace-nowrap"
                    >
                      <BookMarked className="w-4 h-4" />
                      <span>{medium === 'hi' ? `पुस्तकें (${CLASS10_TEXTBOOKS.length})` : `Textbooks (${CLASS10_TEXTBOOKS.length})`}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setSamplePaperSubjectFilter('all');
                        setActiveSamplePaperId(null);
                        setView('sample_papers');
                      }}
                      className="min-h-[48px] inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white border border-slate-300 text-slate-800 text-sm font-semibold hover:bg-slate-50 transition-tactile whitespace-nowrap"
                    >
                      <FileText className="w-4 h-4 text-orange-600" />
                      <span>{medium === 'hi' ? 'सैंपल पेपर व PYQ' : 'Sample Papers & PYQ'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSchoolModalOpen(true)}
                      className="min-h-[48px] inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-100 text-slate-800 text-sm font-semibold hover:bg-slate-200 transition-tactile whitespace-nowrap"
                    >
                      <Building2 className="w-4 h-4 text-blue-600" />
                      <span>
                        {school
                          ? medium === 'hi'
                            ? 'स्कूल बदलें'
                            : 'Change School'
                          : medium === 'hi'
                          ? 'स्कूल चुनें'
                          : 'Choose School'}
                      </span>
                    </button>
                  </div>

                  {school && (
                    <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900">
                      <Building2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                      <span className="font-bold">{school.schoolName}</span>
                      <span className="text-emerald-700">
                        ({school.prescribedBookIds.length} {medium === 'hi' ? 'निर्धारित पुस्तकें सक्रिय' : 'prescribed books active'})
                      </span>
                    </div>
                  )}

                  <p className="text-xs text-slate-500">
                    {medium === 'hi'
                      ? `परीक्षा पैटर्न (${currentBoardInfo.shortName.hi}): ${currentBoardInfo.examPattern.hi}`
                      : `Exam Blueprint (${currentBoardInfo.shortName.en}): ${currentBoardInfo.examPattern.en}`}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-3xl overflow-hidden border border-slate-200 bg-white min-h-[240px]">
                {!heroImgFailed ? (
                  <img
                    src={HERO_STUDY_IMAGE}
                    alt="Sharma Classes for 10th Class colorful study workspace with optical prism, geometry compass, globe, and subject textbooks"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-blue-600 via-emerald-600 to-orange-500 p-8 flex flex-col justify-end text-white">
                    <p className="text-2xl font-display font-bold">Sharma Classes for 10th Class</p>
                    <p className="text-sm text-blue-100 mt-1">CBSE · NCERT · State Boards</p>
                  </div>
                )}
              </div>
            </section>

            {/* Full-Width 4-Column Quick Progress & Board Strip */}
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5">
                <div className="text-xs text-slate-500">{medium === 'hi' ? 'कुल विषय' : 'Subjects Covered'}</div>
                <div className="text-2xl font-bold font-math text-blue-700 tabular-nums mt-1">
                  {allSubjects.length}
                </div>
                <div className="text-xs text-slate-500 mt-0.5">
                  {medium === 'hi' ? 'गणित से आईटी तक' : 'Maths to IT & Practicals'}
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5">
                <div className="text-xs text-slate-500">{medium === 'hi' ? 'संपूर्ण अध्याय' : 'Complete Chapters'}</div>
                <div className="text-2xl font-bold font-math text-emerald-700 tabular-nums mt-1">
                  {allChapters.length}
                </div>
                <div className="text-xs text-slate-500 mt-0.5">
                  {medium === 'hi' ? 'नोट्स, चित्र व हल' : 'Notes, Visuals & Solutions'}
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5">
                <div className="text-xs text-slate-500">{medium === 'hi' ? 'आपकी पूर्ण प्रगति' : 'Your Completion'}</div>
                <div className="text-2xl font-bold font-math text-orange-600 tabular-nums mt-1">
                  {profile.completedChapters.length}/{allChapters.length}
                </div>
                <div className="text-xs text-slate-500 mt-0.5">
                  {medium === 'hi' ? 'अध्याय पूर्ण' : 'Chapters Completed'}
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSamplePaperSubjectFilter('all');
                  setActiveSamplePaperId(null);
                  setView('sample_papers');
                }}
                className="text-left bg-white border border-slate-200 hover:border-violet-400 rounded-2xl p-4 sm:p-5 transition-tactile"
              >
                <div className="text-xs text-slate-500">
                  {medium === 'hi' ? 'हल सहित सैंपल पेपर' : 'Solved Sample Papers'}
                </div>
                <div className="text-2xl font-bold font-math text-violet-700 tabular-nums mt-1">
                  {BUILTIN_SAMPLE_PAPERS.length}
                </div>
                <div className="text-xs text-slate-500 mt-0.5">
                  {medium === 'hi' ? 'प्रत्येक विषय के 2-2 पेपर' : '2 Papers per Subject'}
                </div>
              </button>
            </section>

            {/* Colorful Subject Cards Section */}
            <section className="space-y-5">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                    {medium === 'hi' ? 'कक्षा 10 के सभी विषय चुनें' : 'Explore All Class 10 Subjects'}
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    {medium === 'hi'
                      ? 'प्रत्येक विषय का अपना डैशबोर्ड, अध्याय नोट्स, रंगीन चित्र, सूत्र और बोर्ड प्रश्नोत्तर उपलब्ध हैं।'
                      : 'Each subject includes its own dashboard, bilingual notes, step-by-step solutions, interactive diagrams, and tests.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setView('subjects')}
                  className="text-sm font-semibold text-blue-700 hover:underline whitespace-nowrap"
                >
                  {medium === 'hi' ? 'सभी विषय देखें →' : 'View All Subjects →'}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {allSubjects.map((sub) => {
                  const ac = getAccentClasses(sub.accent);
                  const subChs = allChapters.filter((c) => c.subjectId === sub.id);
                  const doneCount = subChs.filter((c) => profile.completedChapters.includes(c.id)).length;
                  const pct = subChs.length > 0 ? Math.round((doneCount / subChs.length) * 100) : 0;

                  return (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => openSubject(sub.id)}
                      className="text-left bg-white border border-slate-200 hover:border-slate-400 rounded-2xl p-5 flex flex-col justify-between gap-4 transition-tactile group"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className={`w-11 h-11 rounded-xl ${ac.bgSoft} ${ac.text} flex items-center justify-center`}>
                            <SubjectGlyph id={sub.id} className="w-5 h-5" />
                          </div>
                          <span className="text-xs font-math text-slate-500 tabular-nums">
                            {subChs.length} {medium === 'hi' ? 'अध्याय' : 'Ch'} · 2 {medium === 'hi' ? 'पेपर' : 'Papers'}
                          </span>
                        </div>

                        <div>
                          <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                            {sub.name[medium]}
                          </h3>
                          <p className="text-xs text-slate-500 mt-0.5">{sub.examWeightage[medium]}</p>
                        </div>

                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                          {sub.shortDesc[medium]}
                        </p>
                      </div>

                      <div className="space-y-2 pt-2 border-t border-slate-100 w-full">
                        <div className="flex items-center justify-between text-xs text-slate-500">
                          <span>{medium === 'hi' ? 'प्रगति' : 'Progress'}</span>
                          <span className="font-math font-semibold text-slate-700 tabular-nums">{pct}%</span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                          <div className={`h-full rounded-full ${ac.bar}`} style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Board Syllabus Highlights Row */}
            <section className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                    {currentBoardInfo.name[medium]}
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">{currentBoardInfo.examPattern[medium]}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setView('dashboard')}
                  className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                >
                  {medium === 'hi' ? 'बोर्ड बदलें' : 'Switch Board'}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-slate-100">
                {currentBoardInfo.highlights.map((hl, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                    <span>{hl[medium]}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* ================= BOOKS & TEXTBOOKS LIBRARY VIEW ================= */}
        {view === 'books' && (
          <BooksLibraryView
            subjects={allSubjects}
            chapters={allChapters}
            board={board}
            medium={medium}
            school={school}
            onOpenSchoolModal={() => setSchoolModalOpen(true)}
            onOpenBookChapters={handleOpenBookChapters}
          />
        )}

        {/* ================= ALL SUBJECTS DIRECTORY ================= */}
        {view === 'subjects' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
                {medium === 'hi' ? 'कक्षा 10 संपूर्ण विषय सूची' : 'Class 10 Complete Subject Directory'}
              </h1>
              <p className="text-sm sm:text-base text-slate-600 mt-1">
                {medium === 'hi'
                  ? `${currentBoardInfo.name.hi} के नवीनतम पाठ्यक्रम के अनुसार व्यवस्थित।`
                  : `Organized according to the latest ${currentBoardInfo.name.en} curriculum.`}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {allSubjects.map((sub) => {
                const ac = getAccentClasses(sub.accent);
                const subChs = allChapters.filter((c) => c.subjectId === sub.id);
                const doneCount = subChs.filter((c) => profile.completedChapters.includes(c.id)).length;
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => openSubject(sub.id)}
                    className="text-left bg-white border border-slate-200 hover:border-blue-400 rounded-2xl p-5 sm:p-6 flex items-start gap-4 transition-tactile"
                  >
                    <div className={`w-12 h-12 rounded-2xl ${ac.bgSoft} ${ac.text} flex items-center justify-center shrink-0`}>
                      <SubjectGlyph id={sub.id} className="w-6 h-6" />
                    </div>
                    <div className="flex-1 min-w-0 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <h2 className="text-lg font-bold text-slate-900 truncate">{sub.name[medium]}</h2>
                        <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed">{sub.shortDesc[medium]}</p>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 pt-1">
                        <span className="font-semibold text-slate-700 tabular-nums">
                          {subChs.length} {medium === 'hi' ? 'अध्याय' : 'Chapters'}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          {doneCount} {medium === 'hi' ? 'पूर्ण' : 'Completed'}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{sub.examWeightage[medium]}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ================= SEPARATE SUBJECT DASHBOARD ================= */}
        {view === 'subject_detail' && activeSubject && (
          <div className="space-y-6">
            <button
              type="button"
              onClick={() => setView('subjects')}
              className="min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{medium === 'hi' ? 'सभी विषय' : 'All Subjects'}</span>
            </button>

            <section className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-7 flex flex-wrap items-start justify-between gap-5">
              <div className="space-y-3 max-w-2xl">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-12 h-12 rounded-2xl ${getAccentClasses(activeSubject.accent).bgSoft} ${
                      getAccentClasses(activeSubject.accent).text
                    } flex items-center justify-center`}
                  >
                    <SubjectGlyph id={activeSubject.id} className="w-6 h-6" />
                  </div>
                  <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{activeSubject.name[medium]}</h1>
                    <p className="text-xs sm:text-sm text-slate-500">
                      {currentBoardInfo.shortName[medium]} · {activeSubject.examWeightage[medium]}
                    </p>
                  </div>
                </div>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {activeSubject.shortDesc[medium]}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {activeSubjectPapers.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setSamplePaperSubjectFilter(activeSubject.id);
                      setActiveSamplePaperId(null);
                      setView('sample_papers');
                    }}
                    className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 text-sm font-semibold hover:bg-slate-50 transition-tactile whitespace-nowrap"
                  >
                    <FileText className="w-4 h-4 text-orange-600" />
                    <span>
                      {medium === 'hi'
                        ? `2 सैंपल पेपर (हल सहित)`
                        : `2 Solved Sample Papers`}
                    </span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setTestSubjectFilter(activeSubject.id);
                    setView('tests');
                  }}
                  className={`min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-tactile whitespace-nowrap ${
                    getAccentClasses(activeSubject.accent).solid
                  }`}
                >
                  <Award className="w-4 h-4" />
                  <span>{medium === 'hi' ? 'विषय ऑनलाइन टेस्ट दें' : 'Take Subject Test'}</span>
                </button>
              </div>
            </section>

            {/* Prescribed Textbooks Strip for Active Subject */}
            {activeSubjectBooks.length > 0 && (
              <section className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-sm sm:text-base font-bold text-slate-900">
                    {medium === 'hi'
                      ? `${activeSubject.name.hi} — प्रमुख बोर्ड व स्कूल पुस्तकें`
                      : `${activeSubject.name.en} — Prescribed & Reference Textbooks`}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setView('books')}
                    className="text-xs font-semibold text-blue-700 hover:underline"
                  >
                    {medium === 'hi' ? 'सभी 20 पुस्तकें देखें →' : 'View All 20 Books →'}
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {activeSubjectBooks.map((bk) => {
                    const isSchoolBook = school?.prescribedBookIds.includes(bk.id);
                    return (
                      <div
                        key={bk.id}
                        className="bg-white border border-slate-200 rounded-2xl p-3.5 flex items-start justify-between gap-2.5"
                      >
                        <div className="min-w-0 space-y-0.5">
                          <div className="flex items-center gap-1.5 text-[11px] font-semibold">
                            <span className="text-blue-700">{bk.publisher[medium]}</span>
                            {isSchoolBook && (
                              <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">
                                {medium === 'hi' ? 'स्कूल बुक' : 'School Book'}
                              </span>
                            )}
                          </div>
                          <div className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                            {bk.title[medium]}
                          </div>
                          <div className="text-[11px] text-slate-500 line-clamp-1">{bk.description[medium]}</div>
                        </div>
                        <BookMarked className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* 2 Solved Sample Papers Strip for Active Subject */}
            {activeSubjectPapers.length > 0 && (
              <section className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-base sm:text-lg font-bold text-slate-900">
                    {medium === 'hi'
                      ? `${activeSubject.name.hi} — बोर्ड सैंपल पेपर (संपूर्ण हल सहित)`
                      : `${activeSubject.name.en} — 2 Board Sample Papers with Solutions`}
                  </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {activeSubjectPapers.map((sp) => {
                    const ac = getAccentClasses(activeSubject.accent);
                    return (
                      <button
                        key={sp.id}
                        type="button"
                        onClick={() => openSamplePaper(sp.id, activeSubject.id)}
                        className="text-left bg-white border border-slate-200 hover:border-blue-400 rounded-2xl p-4 sm:p-5 flex items-start justify-between gap-3 transition-tactile"
                      >
                        <div className="space-y-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            <span className={`font-bold ${ac.text}`}>
                              {medium === 'hi' ? `सैंपल पेपर ${sp.paperNumber}` : `Sample Paper ${sp.paperNumber}`}
                            </span>
                            <span aria-hidden="true" className="text-slate-300">·</span>
                            <span className="font-semibold text-emerald-700">
                              {medium === 'hi' ? 'संपूर्ण हल सहित' : 'Complete Solutions'}
                            </span>
                            <span aria-hidden="true" className="text-slate-300">·</span>
                            <span className="text-slate-500 tabular-nums">
                              {sp.maxMarks} {medium === 'hi' ? 'अंक' : 'Marks'}
                            </span>
                          </div>
                          <h3 className="text-sm sm:text-base font-bold text-slate-900">{sp.title[medium]}</h3>
                          <p className="text-xs text-slate-600 line-clamp-1">{sp.subtitle[medium]}</p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                      </button>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Branch Filter Tabs (e.g., Physics/Chemistry/Biology or History/Geography/Civics/Economics) */}
            {activeSubject.branches.length > 1 && (
              <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl overflow-x-auto no-scrollbar">
                <button
                  type="button"
                  onClick={() => setActiveBranchFilter('all')}
                  className={`min-h-[38px] px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-tactile ${
                    activeBranchFilter === 'all' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  {medium === 'hi' ? 'सभी अध्याय' : 'All Chapters'} ({subjectChapters.length})
                </button>
                {activeSubject.branches.map((br) => (
                  <button
                    key={br.en}
                    type="button"
                    onClick={() => setActiveBranchFilter(br.en)}
                    className={`min-h-[38px] px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-tactile ${
                      activeBranchFilter === br.en ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                    }`}
                  >
                    {br[medium]}
                  </button>
                ))}
              </div>
            )}

            {/* Complete Chapter List */}
            <div className="space-y-3">
              {visibleSubjectChapters.map((ch) => {
                const done = profile.completedChapters.includes(ch.id);
                const fav = profile.favoriteChapters.includes(ch.id);
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => openChapter(ch)}
                    className="w-full text-left bg-white border border-slate-200 hover:border-blue-400 rounded-2xl p-4 sm:p-5 flex items-start justify-between gap-4 transition-tactile"
                  >
                    <div className="flex items-start gap-3.5 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-xl font-math font-bold text-sm flex items-center justify-center shrink-0 tabular-nums ${
                          done
                            ? 'bg-emerald-600 text-white'
                            : `${getAccentClasses(activeSubject.accent).bgSoft} ${getAccentClasses(activeSubject.accent).text}`
                        }`}
                      >
                        {done ? <CheckCircle2 className="w-5 h-5" /> : ch.chapterNumber}
                      </div>
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                          {ch.branch && <span className="font-semibold text-slate-700">{ch.branch[medium]}</span>}
                          {ch.branch && <span aria-hidden="true">·</span>}
                          <span className="tabular-nums">{ch.estimatedMinutes} min</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{ch.questions.length} Q&A</span>
                          {ch.visual && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-blue-700 font-medium">
                                {medium === 'hi' ? 'रंगीन चित्र/सिमुलेटर' : 'Interactive Visual'}
                              </span>
                            </>
                          )}
                        </div>
                        <h3 className="text-base sm:text-lg font-bold text-slate-900">{ch.title[medium]}</h3>
                        <p className="text-xs sm:text-sm text-slate-600 line-clamp-2">{ch.summary[medium]}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 mt-1">
                      {fav && <Bookmark className="w-4 h-4 text-orange-600 fill-orange-500" />}
                      <ArrowRight className="w-4 h-4 text-slate-400" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ================= CHAPTER STUDY VIEW ================= */}
        {view === 'chapter_study' && activeChapter && activeSubject && (
          <ChapterStudyView
            subject={activeSubject}
            chapter={activeChapter}
            allSubjectChapters={subjectChapters}
            medium={medium}
            isCompleted={profile.completedChapters.includes(activeChapter.id)}
            isFavorite={profile.favoriteChapters.includes(activeChapter.id)}
            onToggleComplete={(cid) => {
              void updateStudentProfile((prev) => ({
                ...prev,
                completedChapters: prev.completedChapters.includes(cid)
                  ? prev.completedChapters.filter((id) => id !== cid)
                  : [...prev.completedChapters, cid],
              }));
            }}
            onToggleFavorite={(cid) => {
              void updateStudentProfile((prev) => ({
                ...prev,
                favoriteChapters: prev.favoriteChapters.includes(cid)
                  ? prev.favoriteChapters.filter((id) => id !== cid)
                  : [...prev.favoriteChapters, cid],
              }));
            }}
            onBackToSubject={() => setView('subject_detail')}
            onSelectChapter={(ch) => openChapter(ch)}
            onStartSubjectTest={(sid) => {
              setTestSubjectFilter(sid);
              setView('tests');
            }}
            onSaveChapterQuizScore={(payload) => {
              const safeTestId = `quiz_${payload.chapterId.replace(/[^a-zA-Z0-9_-]/g, '_')}`;
              void handleSaveScorecard({
                testId: safeTestId,
                testTitle: `${medium === 'hi' ? 'अध्याय क्विज़:' : 'Chapter Quiz:'} ${payload.chapterTitle}`,
                subjectId: payload.subjectId,
                board,
                medium,
                score: payload.score,
                totalQuestions: payload.totalQuestions,
                percentage: Math.round((payload.score / Math.max(1, payload.totalQuestions)) * 100),
                timeTakenSec: 60,
                status: 'completed',
              });
            }}
          />
        )}

        {/* ================= SAMPLE PAPERS WITH SOLUTIONS ================= */}
        {view === 'sample_papers' && (
          <SamplePapersView
            papers={BUILTIN_SAMPLE_PAPERS}
            subjects={allSubjects}
            boardInfo={currentBoardInfo}
            medium={medium}
            initialSubjectFilter={samplePaperSubjectFilter}
            initialPaperId={activeSamplePaperId}
            onClearInitialPaper={() => setActiveSamplePaperId(null)}
          />
        )}

        {/* ================= ONLINE TESTS ================= */}
        {view === 'tests' && (
          <OnlineTestsView
            tests={allTests}
            subjects={allSubjects}
            scorecards={scorecards}
            board={board}
            medium={medium}
            initialSubjectFilter={testSubjectFilter}
            onSaveScorecard={handleSaveScorecard}
          />
        )}

        {/* ================= SMART SEARCH ================= */}
        {view === 'search' && (
          <SmartSearchView
            medium={medium}
            subjects={allSubjects}
            chapters={allChapters}
            onSelectSubject={(sid) => openSubject(sid)}
            onSelectChapter={(ch) => openChapter(ch)}
            onSelectBoard={(bid) => {
              void updateStudentProfile((p) => ({ ...p, board: bid }));
              setView('home');
            }}
            onSelectSamplePaper={(pid) => openSamplePaper(pid, 'all')}
          />
        )}

        {/* ================= STUDENT DASHBOARD ================= */}
        {view === 'dashboard' && (
          <StudentDashboardView
            profile={profile}
            isSignedIn={Boolean(user)}
            isAdmin={isAdmin}
            subjects={allSubjects}
            chapters={allChapters}
            scorecards={scorecards}
            medium={medium}
            onSignIn={() => void handleSignIn()}
            onSignOut={() => void handleSignOut()}
            onChangeBoard={(b) => void updateStudentProfile((p) => ({ ...p, board: b }))}
            onChangeMedium={(m) => void updateStudentProfile((p) => ({ ...p, medium: m }))}
            onToggleSelectedSubject={(sid) =>
              void updateStudentProfile((p) => ({
                ...p,
                selectedSubjects: p.selectedSubjects.includes(sid)
                  ? p.selectedSubjects.filter((x) => x !== sid)
                  : [...p.selectedSubjects, sid],
              }))
            }
            onOpenChapter={(ch) => openChapter(ch)}
            onOpenAdmin={() => setView('admin')}
          />
        )}

        {/* ================= ADMIN CMS PANEL ================= */}
        {view === 'admin' && (
          <AdminPanelView
            isAdmin={isAdmin}
            subjects={allSubjects}
            chapters={allChapters}
            medium={medium}
            onRefreshCms={loadCmsContent}
          />
        )}
      </main>

      {/* Quiet Desktop Footer */}
      <footer className="hidden md:block border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between text-xs text-slate-500">
          <span>© 2026 Sharma Classes for 10th Class (100% Free) · CBSE, NCERT, UP & State Boards</span>
          <div className="flex items-center gap-5">
            <button type="button" onClick={() => setView('books')} className="hover:text-slate-900">
              {medium === 'hi' ? 'पुस्तकें' : 'Textbooks'}
            </button>
            <button type="button" onClick={() => setView('subjects')} className="hover:text-slate-900">
              {medium === 'hi' ? 'विषय' : 'Subjects'}
            </button>
            <button
              type="button"
              onClick={() => {
                setSamplePaperSubjectFilter('all');
                setActiveSamplePaperId(null);
                setView('sample_papers');
              }}
              className="hover:text-slate-900"
            >
              {medium === 'hi' ? 'सैंपल पेपर व PYQ' : 'Sample Papers & PYQ'}
            </button>
            <button type="button" onClick={() => setView('tests')} className="hover:text-slate-900">
              {medium === 'hi' ? 'ऑनलाइन टेस्ट' : 'Online Tests'}
            </button>
            <button type="button" onClick={() => setView('dashboard')} className="hover:text-slate-900">
              {medium === 'hi' ? 'विद्यार्थी डैशबोर्ड' : 'Student Dashboard'}
            </button>
          </div>
        </div>
      </footer>

      {/* ANDROID / MOBILE FIXED BOTTOM TAB BAR (Thumb Zone Ergonomics, <= 15% sticky height) */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 pb-safe"
        aria-label="Mobile Navigation"
      >
        <div className="grid grid-cols-5 items-center h-14">
          {(
            [
              { id: 'home', icon: Home, label: { en: 'Home', hi: 'होम' } },
              { id: 'books', icon: BookMarked, label: { en: 'Books', hi: 'पुस्तकें' } },
              { id: 'subjects', icon: BookOpen, label: { en: 'Subjects', hi: 'विषय' } },
              { id: 'sample_papers', icon: FileText, label: { en: 'Papers', hi: 'पेपर' } },
              { id: 'tests', icon: ClipboardCheck, label: { en: 'Tests', hi: 'टेस्ट' } },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active =
              view === tab.id ||
              (tab.id === 'subjects' && (view === 'subject_detail' || view === 'chapter_study'));
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  if (tab.id === 'sample_papers') {
                    setSamplePaperSubjectFilter('all');
                    setActiveSamplePaperId(null);
                  }
                  setView(tab.id);
                }}
                className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 transition-colors ${
                  active ? 'text-blue-600' : 'text-slate-500'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[10px] font-semibold tracking-tight">{tab.label[medium]}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* School Selection Modal */}
      <SchoolSelectorModal
        open={schoolModalOpen}
        medium={medium}
        currentSchool={school}
        currentBoard={board}
        onSelectSchool={handleSelectSchool}
        onClearSchool={handleClearSchool}
        onClose={() => setSchoolModalOpen(false)}
      />

      <OfflineIndicator medium={medium} />
    </div>
  );
}
