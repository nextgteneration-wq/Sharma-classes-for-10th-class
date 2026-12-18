import React, { useEffect, useState } from 'react';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {
  BookPlus,
  CheckCircle2,
  FilePlus2,
  HelpCircle,
  Plus,
  ShieldAlert,
  Trash2,
  Users,
  ClipboardList,
  Layers,
} from 'lucide-react';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import { AccentColor, BoardId, Chapter, Medium, Subject } from '../types';
import { BOARDS } from '../data/curriculumIndex';

interface AdminPanelViewProps {
  isAdmin: boolean;
  subjects: Subject[];
  chapters: Chapter[];
  medium: Medium;
  onRefreshCms: () => Promise<void>;
}

type AdminTab = 'subjects' | 'chapters' | 'questions' | 'tests' | 'syllabus' | 'students';

function makeSafeId(prefix: string, raw: string) {
  const slug = raw
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 32);
  return `${prefix}_${slug || 'item'}_${Date.now().toString(36)}`.slice(0, 60);
}

export const AdminPanelView: React.FC<AdminPanelViewProps> = ({
  isAdmin,
  subjects,
  chapters,
  medium,
  onRefreshCms,
}) => {
  const [tab, setTab] = useState<AdminTab>('chapters');
  const [statusMsg, setStatusMsg] = useState<string>('');
  const [saving, setSaving] = useState(false);

  // Subject form
  const [subNameEn, setSubNameEn] = useState('');
  const [subNameHi, setSubNameHi] = useState('');
  const [subDescEn, setSubDescEn] = useState('');
  const [subDescHi, setSubDescHi] = useState('');
  const [subAccent, setSubAccent] = useState<AccentColor>('blue');

  // Chapter form
  const [chSubjectId, setChSubjectId] = useState('math');
  const [chNumber, setChNumber] = useState(15);
  const [chTitleEn, setChTitleEn] = useState('');
  const [chTitleHi, setChTitleHi] = useState('');
  const [chSummaryEn, setChSummaryEn] = useState('');
  const [chSummaryHi, setChSummaryHi] = useState('');
  const [chNotesEn, setChNotesEn] = useState('');
  const [chNotesHi, setChNotesHi] = useState('');
  const [chPdfUrl, setChPdfUrl] = useState('');
  const [chDiagramUrl, setChDiagramUrl] = useState('');
  const [chDiagramCapEn, setChDiagramCapEn] = useState('');
  const [chDiagramCapHi, setChDiagramCapHi] = useState('');

  // Question form
  const [qChapterId, setQChapterId] = useState('math-ch1');
  const [qType, setQType] = useState<'mcq' | 'vsa' | 'sa' | 'la' | 'fill' | 'tf'>('mcq');
  const [qEn, setQEn] = useState('');
  const [qHi, setQHi] = useState('');
  const [aEn, setAEn] = useState('');
  const [aHi, setAHi] = useState('');
  const [opt1, setOpt1] = useState('');
  const [opt2, setOpt2] = useState('');
  const [opt3, setOpt3] = useState('');
  const [opt4, setOpt4] = useState('');
  const [correctIdx, setCorrectIdx] = useState(0);
  const [qMarks, setQMarks] = useState(1);

  // Test form
  const [testTitleEn, setTestTitleEn] = useState('');
  const [testTitleHi, setTestTitleHi] = useState('');
  const [testSubjectId, setTestSubjectId] = useState('math');
  const [testBoard, setTestBoard] = useState<BoardId | 'all'>('all');
  const [testType, setTestType] = useState<'chapter' | 'subject' | 'mock' | 'board_paper'>('chapter');
  const [testDuration, setTestDuration] = useState(15);
  const [testMarks, setTestMarks] = useState(20);

  // Syllabus form
  const [sylBoard, setSylBoard] = useState<BoardId>('cbse');
  const [sylYear, setSylYear] = useState('2026-27');
  const [sylPatternEn, setSylPatternEn] = useState('');
  const [sylPatternHi, setSylPatternHi] = useState('');

  // Students list
  const [studentRows, setStudentRows] = useState<
    { uid: string; displayName: string; email: string; board: string; medium: string; completedCount: number }[]
  >([]);
  const [loadingStudents, setLoadingStudents] = useState(false);

  useEffect(() => {
    if (!isAdmin || tab !== 'students') return;
    let active = true;
    const loadStudents = async () => {
      setLoadingStudents(true);
      try {
        const snap = await getDocs(query(collection(db, 'students'), limit(50)));
        if (!active) return;
        const rows = snap.docs.map((d) => {
          const data = d.data();
          return {
            uid: String(data.uid || d.id),
            displayName: String(data.displayName || 'Student'),
            email: String(data.email || ''),
            board: String(data.board || 'cbse'),
            medium: String(data.medium || 'en'),
            completedCount: Array.isArray(data.completedChapters) ? data.completedChapters.length : 0,
          };
        });
        setStudentRows(rows);
      } catch (err) {
        handleFirestoreError(err, OperationType.LIST, 'students');
      } finally {
        if (active) setLoadingStudents(false);
      }
    };
    void loadStudents();
    return () => {
      active = false;
    };
  }, [isAdmin, tab]);

  if (!isAdmin) {
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-3 max-w-lg mx-auto my-8">
        <ShieldAlert className="w-10 h-10 text-orange-600 mx-auto" />
        <h2 className="text-xl font-bold text-slate-900">
          {medium === 'hi' ? 'एडमिन अनुमति आवश्यक' : 'Administrator Access Required'}
        </h2>
        <p className="text-sm text-slate-600">
          {medium === 'hi'
            ? 'यह CMS पैनल केवल सत्यापित एडमिन खातों के लिए सुरक्षित है। कृपया अपने अधिकृत Google खाते से लॉगिन करें।'
            : 'This Content Management System is restricted to verified Admin accounts. Sign in with an authorized admin Google account to manage subjects, chapters, diagrams, tests, and students.'}
        </p>
      </div>
    );
  }

  const uid = auth.currentUser?.uid || '';

  const showToast = (msg: string) => {
    setStatusMsg(msg);
    window.setTimeout(() => setStatusMsg(''), 4000);
  };

  const handleSaveSubject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uid || !subNameEn.trim()) return;
    setSaving(true);
    const id = makeSafeId('sub', subNameEn);
    try {
      await setDoc(doc(db, 'cmsSubjects', id), {
        id,
        nameEn: subNameEn.trim().slice(0, 120),
        nameHi: (subNameHi.trim() || subNameEn.trim()).slice(0, 120),
        descriptionEn: subDescEn.trim().slice(0, 500),
        descriptionHi: (subDescHi.trim() || subDescEn.trim()).slice(0, 500),
        accentColor: subAccent,
        boards: ['cbse', 'up', 'bihar', 'mp', 'rbse', 'maharashtra'],
        isPublished: true,
        updatedBy: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setSubNameEn('');
      setSubNameHi('');
      setSubDescEn('');
      setSubDescHi('');
      await onRefreshCms();
      showToast('Subject published to Firestore.');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `cmsSubjects/${id}`);
    } finally {
      setSaving(false);
    }
  };

  const handleSaveChapter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uid || !chTitleEn.trim()) return;
    setSaving(true);
    const id = makeSafeId('ch', chTitleEn);
    try {
      await setDoc(doc(db, 'cmsChapters', id), {
        id,
        subjectId: chSubjectId,
        chapterNumber: Math.max(1, Math.min(50, Number(chNumber) || 1)),
        titleEn: chTitleEn.trim().slice(0, 180),
        titleHi: (chTitleHi.trim() || chTitleEn.trim()).slice(0, 180),
        summaryEn: chSummaryEn.trim().slice(0, 1000),
        summaryHi: (chSummaryHi.trim() || chSummaryEn.trim()).slice(0, 1000),
        notesEn: chNotesEn.trim().slice(0, 12000),
        notesHi: (chNotesHi.trim() || chNotesEn.trim()).slice(0, 12000),
        boards: ['cbse', 'up', 'bihar', 'mp', 'rbse', 'maharashtra'],
        pdfNoteUrl: chPdfUrl.trim().slice(0, 500),
        diagramUrl: chDiagramUrl.trim().slice(0, 500),
        diagramCaptionEn: chDiagramCapEn.trim().slice(0, 300),
        diagramCaptionHi: (chDiagramCapHi.trim() || chDiagramCapEn.trim()).slice(0, 300),
        isPublished: true,
        updatedBy: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setChTitleEn('');
      setChTitleHi('');
      setChSummaryEn('');
      setChSummaryHi('');
      setChNotesEn('');
      setChNotesHi('');
      setChPdfUrl('');
      setChDiagramUrl('');
      await onRefreshCms();
      showToast('Chapter, PDF note & diagram saved to Firestore.');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `cmsChapters/${id}`);
    } finally {
      setSaving(false);
    }
  };

  const handleSaveQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uid || !qEn.trim() || !aEn.trim()) return;
    setSaving(true);
    const id = makeSafeId('q', qEn);
    const targetChapter = chapters.find((c) => c.id === qChapterId);
    const optionsList = qType === 'mcq' ? [opt1, opt2, opt3, opt4].filter(Boolean).slice(0, 6) : [];
    try {
      await setDoc(doc(db, 'cmsQuestions', id), {
        id,
        chapterId: qChapterId,
        subjectId: targetChapter?.subjectId || 'math',
        qType,
        questionEn: qEn.trim().slice(0, 1500),
        questionHi: (qHi.trim() || qEn.trim()).slice(0, 1500),
        answerEn: aEn.trim().slice(0, 4000),
        answerHi: (aHi.trim() || aEn.trim()).slice(0, 4000),
        optionsEn: optionsList,
        optionsHi: optionsList,
        correctIndex: qType === 'mcq' ? correctIdx : -1,
        marks: Math.max(1, Math.min(20, Number(qMarks) || 1)),
        isImportant: true,
        isPublished: true,
        updatedBy: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setQEn('');
      setQHi('');
      setAEn('');
      setAHi('');
      setOpt1('');
      setOpt2('');
      setOpt3('');
      setOpt4('');
      await onRefreshCms();
      showToast('Question & solution added to chapter.');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `cmsQuestions/${id}`);
    } finally {
      setSaving(false);
    }
  };

  const handleSaveTest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uid || !testTitleEn.trim()) return;
    setSaving(true);
    const id = makeSafeId('test', testTitleEn);
    try {
      await setDoc(doc(db, 'cmsTests', id), {
        id,
        titleEn: testTitleEn.trim().slice(0, 180),
        titleHi: (testTitleHi.trim() || testTitleEn.trim()).slice(0, 180),
        subjectId: testSubjectId,
        board: testBoard,
        testType,
        durationMinutes: Math.max(5, Math.min(180, Number(testDuration) || 15)),
        totalMarks: Math.max(5, Math.min(100, Number(testMarks) || 20)),
        isPublished: true,
        updatedBy: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setTestTitleEn('');
      setTestTitleHi('');
      await onRefreshCms();
      showToast('Online test published.');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `cmsTests/${id}`);
    } finally {
      setSaving(false);
    }
  };

  const handleSaveSyllabus = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uid || !sylPatternEn.trim()) return;
    setSaving(true);
    const boardMeta = BOARDS.find((b) => b.id === sylBoard);
    const boardRef = doc(db, 'boardSyllabi', sylBoard);
    try {
      const existingSnap = await getDoc(boardRef);
      const commonPayload = {
        nameEn: (boardMeta?.name.en || sylBoard.toUpperCase()).slice(0, 150),
        nameHi: (boardMeta?.name.hi || sylBoard.toUpperCase()).slice(0, 150),
        academicYear: sylYear.trim().slice(0, 20),
        examPatternEn: sylPatternEn.trim().slice(0, 1000),
        examPatternHi: (sylPatternHi.trim() || sylPatternEn.trim()).slice(0, 1000),
        isPublished: true,
        updatedBy: uid,
        updatedAt: serverTimestamp(),
      };
      if (existingSnap.exists()) {
        await updateDoc(boardRef, commonPayload);
      } else {
        await setDoc(boardRef, {
          id: sylBoard,
          ...commonPayload,
          createdAt: serverTimestamp(),
        });
      }
      setSylPatternEn('');
      setSylPatternHi('');
      await onRefreshCms();
      showToast('Board syllabus blueprint updated.');
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `boardSyllabi/${sylBoard}`);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteCmsDoc = async (colName: string, docId: string) => {
    try {
      await deleteDoc(doc(db, colName, docId));
      await onRefreshCms();
      showToast('Item removed from Firestore.');
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `${colName}/${docId}`);
    }
  };

  const cmsChapters = chapters.filter((c) => c.isFromCms);
  const cmsSubjects = subjects.filter((s) => s.isFromCms);

  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {medium === 'hi' ? 'Sharma Classes — एडमिन CMS पैनल' : 'Sharma Classes — Admin CMS Panel'}
          </h1>
          <p className="text-sm text-slate-600">
            {medium === 'hi'
              ? 'विषय, अध्याय, PDF नोट्स, रंगीन चित्र, प्रश्नोत्तर, ऑनलाइन टेस्ट, बोर्ड सिलेबस एवं विद्यार्थियों का प्रबंधन करें।'
              : 'Manage subjects, chapters, PDF note links, educational diagrams, Q&As, online tests, board syllabi, and students.'}
          </p>
        </div>
        {statusMsg && (
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-semibold">
            <CheckCircle2 className="w-4 h-4" />
            <span>{statusMsg}</span>
          </div>
        )}
      </div>

      {/* Admin Tabs */}
      <div className="flex items-center gap-1.5 p-1.5 bg-slate-100 rounded-xl overflow-x-auto no-scrollbar">
        {(
          [
            { id: 'chapters', label: 'Chapters & Media', icon: FilePlus2 },
            { id: 'questions', label: 'Questions & Answers', icon: HelpCircle },
            { id: 'subjects', label: 'Subjects', icon: BookPlus },
            { id: 'tests', label: 'Online Tests', icon: ClipboardList },
            { id: 'syllabus', label: 'Board Syllabus', icon: Layers },
            { id: 'students', label: 'Students', icon: Users },
          ] as const
        ).map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-tactile ${
                tab === t.id ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB: CHAPTERS, PDF NOTES & DIAGRAMS */}
      {tab === 'chapters' && (
        <div className="space-y-6">
          <form onSubmit={handleSaveChapter} className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
            <h2 className="text-lg font-bold text-slate-900">Add New Chapter, PDF Notes & Diagram</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Subject</label>
                <select
                  value={chSubjectId}
                  onChange={(e) => setChSubjectId(e.target.value)}
                  className="w-full min-h-[42px] px-3 rounded-xl border border-slate-200 text-sm"
                >
                  {subjects.map((s) => (
                    <option key={s.id} value={s.id}>{s.name.en} ({s.name.hi})</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Chapter Number</label>
                <input
                  type="number"
                  min={1}
                  max={50}
                  value={chNumber}
                  onChange={(e) => setChNumber(Number(e.target.value))}
                  className="w-full min-h-[42px] px-3 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">PDF Notes URL (Optional)</label>
                <input
                  type="url"
                  placeholder="https://.../chapter-notes.pdf"
                  value={chPdfUrl}
                  onChange={(e) => setChPdfUrl(e.target.value)}
                  className="w-full min-h-[42px] px-3 rounded-xl border border-slate-200 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                required
                placeholder="Chapter Title (English)"
                value={chTitleEn}
                onChange={(e) => setChTitleEn(e.target.value)}
                className="w-full min-h-[42px] px-3 rounded-xl border border-slate-200 text-sm"
              />
              <input
                placeholder="अध्याय का नाम (हिंदी)"
                value={chTitleHi}
                onChange={(e) => setChTitleHi(e.target.value)}
                className="w-full min-h-[42px] px-3 rounded-xl border border-slate-200 text-sm"
              />
              <textarea
                rows={2}
                placeholder="Short Chapter Summary (English)"
                value={chSummaryEn}
                onChange={(e) => setChSummaryEn(e.target.value)}
                className="w-full p-3 rounded-xl border border-slate-200 text-sm"
              />
              <textarea
                rows={2}
                placeholder="संक्षिप्त सारांश (हिंदी)"
                value={chSummaryHi}
                onChange={(e) => setChSummaryHi(e.target.value)}
                className="w-full p-3 rounded-xl border border-slate-200 text-sm"
              />
              <textarea
                rows={4}
                placeholder="Detailed Study Notes (English)"
                value={chNotesEn}
                onChange={(e) => setChNotesEn(e.target.value)}
                className="w-full p-3 rounded-xl border border-slate-200 text-sm"
              />
              <textarea
                rows={4}
                placeholder="विस्तृत नोट्स (हिंदी)"
                value={chNotesHi}
                onChange={(e) => setChNotesHi(e.target.value)}
                className="w-full p-3 rounded-xl border border-slate-200 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="url"
                placeholder="Colorful Diagram Image URL (Optional)"
                value={chDiagramUrl}
                onChange={(e) => setChDiagramUrl(e.target.value)}
                className="w-full min-h-[42px] px-3 rounded-xl border border-slate-200 text-sm"
              />
              <input
                placeholder="Diagram Caption (English)"
                value={chDiagramCapEn}
                onChange={(e) => setChDiagramCapEn(e.target.value)}
                className="w-full min-h-[42px] px-3 rounded-xl border border-slate-200 text-sm"
              />
              <input
                placeholder="चित्र विवरण (हिंदी)"
                value={chDiagramCapHi}
                onChange={(e) => setChDiagramCapHi(e.target.value)}
                className="w-full min-h-[42px] px-3 rounded-xl border border-slate-200 text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 disabled:opacity-50"
            >
              <Plus className="w-4 h-4" />
              <span>{saving ? 'Publishing...' : 'Publish Chapter to App'}</span>
            </button>
          </form>

          {cmsChapters.length > 0 && (
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
              <h3 className="text-base font-bold text-slate-900">Published CMS Chapters ({cmsChapters.length})</h3>
              <div className="divide-y divide-slate-100">
                {cmsChapters.map((c) => (
                  <div key={c.id} className="py-3 flex items-center justify-between gap-3">
                    <div>
                      <div className="text-sm font-semibold text-slate-900">
                        Ch {c.chapterNumber}: {c.title.en} / {c.title.hi}
                      </div>
                      <div className="text-xs text-slate-500">{c.subjectId}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => void handleDeleteCmsDoc('cmsChapters', c.id)}
                      className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg text-red-600 hover:bg-red-50"
                      aria-label="Delete chapter"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB: QUESTIONS & ANSWERS */}
      {tab === 'questions' && (
        <form onSubmit={handleSaveQuestion} className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
          <h2 className="text-lg font-bold text-slate-900">Add Question & Step-by-Step Answer</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <select
              value={qChapterId}
              onChange={(e) => setQChapterId(e.target.value)}
              className="w-full min-h-[42px] px-3 rounded-xl border border-slate-200 text-sm"
            >
              {chapters.map((c) => (
                <option key={c.id} value={c.id}>
                  [{c.subjectId.toUpperCase()}] Ch {c.chapterNumber}: {c.title.en}
                </option>
              ))}
            </select>
            <select
              value={qType}
              onChange={(e) => setQType(e.target.value as typeof qType)}
              className="w-full min-h-[42px] px-3 rounded-xl border border-slate-200 text-sm"
            >
              <option value="mcq">MCQ (Multiple Choice)</option>
              <option value="vsa">Very Short Answer (1 Mark)</option>
              <option value="sa">Short Answer (2–3 Marks)</option>
              <option value="la">Long Answer (5 Marks)</option>
              <option value="fill">Fill in the Blanks</option>
              <option value="tf">True / False</option>
            </select>
            <input
              type="number"
              min={1}
              max={10}
              value={qMarks}
              onChange={(e) => setQMarks(Number(e.target.value))}
              placeholder="Marks"
              className="w-full min-h-[42px] px-3 rounded-xl border border-slate-200 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <textarea required rows={2} placeholder="Question (English)" value={qEn} onChange={(e) => setQEn(e.target.value)} className="w-full p-3 rounded-xl border border-slate-200 text-sm" />
            <textarea rows={2} placeholder="प्रश्न (हिंदी)" value={qHi} onChange={(e) => setQHi(e.target.value)} className="w-full p-3 rounded-xl border border-slate-200 text-sm" />
            <textarea required rows={3} placeholder="Complete Step-by-Step Answer (English)" value={aEn} onChange={(e) => setAEn(e.target.value)} className="w-full p-3 rounded-xl border border-slate-200 text-sm" />
            <textarea rows={3} placeholder="संपूर्ण उत्तर (हिंदी)" value={aHi} onChange={(e) => setAHi(e.target.value)} className="w-full p-3 rounded-xl border border-slate-200 text-sm" />
          </div>

          {qType === 'mcq' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <input placeholder="Option A" value={opt1} onChange={(e) => setOpt1(e.target.value)} className="min-h-[40px] px-3 rounded-xl border border-slate-200 text-sm" />
              <input placeholder="Option B" value={opt2} onChange={(e) => setOpt2(e.target.value)} className="min-h-[40px] px-3 rounded-xl border border-slate-200 text-sm" />
              <input placeholder="Option C" value={opt3} onChange={(e) => setOpt3(e.target.value)} className="min-h-[40px] px-3 rounded-xl border border-slate-200 text-sm" />
              <input placeholder="Option D" value={opt4} onChange={(e) => setOpt4(e.target.value)} className="min-h-[40px] px-3 rounded-xl border border-slate-200 text-sm" />
              <select value={correctIdx} onChange={(e) => setCorrectIdx(Number(e.target.value))} className="min-h-[40px] px-3 rounded-xl border border-slate-200 text-sm">
                <option value={0}>Correct: A</option>
                <option value={1}>Correct: B</option>
                <option value={2}>Correct: C</option>
                <option value={3}>Correct: D</option>
              </select>
            </div>
          )}

          <button type="submit" disabled={saving} className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 disabled:opacity-50">
            <Plus className="w-4 h-4" />
            <span>{saving ? 'Saving...' : 'Add Question to Chapter'}</span>
          </button>
        </form>
      )}

      {/* TAB: SUBJECTS */}
      {tab === 'subjects' && (
        <div className="space-y-6">
          <form onSubmit={handleSaveSubject} className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
            <h2 className="text-lg font-bold text-slate-900">Add Custom / State-Board Subject</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input required placeholder="Subject Name (English)" value={subNameEn} onChange={(e) => setSubNameEn(e.target.value)} className="min-h-[42px] px-3 rounded-xl border border-slate-200 text-sm" />
              <input placeholder="विषय का नाम (हिंदी)" value={subNameHi} onChange={(e) => setSubNameHi(e.target.value)} className="min-h-[42px] px-3 rounded-xl border border-slate-200 text-sm" />
              <select value={subAccent} onChange={(e) => setSubAccent(e.target.value as AccentColor)} className="min-h-[42px] px-3 rounded-xl border border-slate-200 text-sm">
                <option value="blue">Blue Accent</option>
                <option value="green">Green Accent</option>
                <option value="orange">Orange Accent</option>
                <option value="purple">Purple Accent</option>
              </select>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <textarea rows={2} placeholder="Short Description (English)" value={subDescEn} onChange={(e) => setSubDescEn(e.target.value)} className="p-3 rounded-xl border border-slate-200 text-sm" />
              <textarea rows={2} placeholder="संक्षिप्त विवरण (हिंदी)" value={subDescHi} onChange={(e) => setSubDescHi(e.target.value)} className="p-3 rounded-xl border border-slate-200 text-sm" />
            </div>
            <button type="submit" disabled={saving} className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700">
              <Plus className="w-4 h-4" />
              <span>Publish Subject</span>
            </button>
          </form>

          {cmsSubjects.length > 0 && (
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
              <h3 className="text-base font-bold text-slate-900">Custom Published Subjects</h3>
              <div className="divide-y divide-slate-100">
                {cmsSubjects.map((s) => (
                  <div key={s.id} className="py-2.5 flex items-center justify-between">
                    <span className="text-sm font-semibold text-slate-900">{s.name.en} ({s.name.hi})</span>
                    <button
                      type="button"
                      onClick={() => void handleDeleteCmsDoc('cmsSubjects', s.id)}
                      className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center rounded-lg text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB: TESTS */}
      {tab === 'tests' && (
        <form onSubmit={handleSaveTest} className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
          <h2 className="text-lg font-bold text-slate-900">Create Online Exam / Board Practice Paper</h2>
          <p className="text-xs text-slate-500">
            Tests automatically pull published MCQs from the selected subject so students can take timed exams immediately.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input required placeholder="Test Title (English)" value={testTitleEn} onChange={(e) => setTestTitleEn(e.target.value)} className="min-h-[42px] px-3 rounded-xl border border-slate-200 text-sm" />
            <input placeholder="टेस्ट का शीर्षक (हिंदी)" value={testTitleHi} onChange={(e) => setTestTitleHi(e.target.value)} className="min-h-[42px] px-3 rounded-xl border border-slate-200 text-sm" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <select value={testSubjectId} onChange={(e) => setTestSubjectId(e.target.value)} className="min-h-[42px] px-3 rounded-xl border border-slate-200 text-sm">
              {subjects.map((s) => (
                <option key={s.id} value={s.id}>{s.name.en}</option>
              ))}
            </select>
            <select value={testBoard} onChange={(e) => setTestBoard(e.target.value as BoardId | 'all')} className="min-h-[42px] px-3 rounded-xl border border-slate-200 text-sm">
              <option value="all">All Boards</option>
              {BOARDS.map((b) => (
                <option key={b.id} value={b.id}>{b.code}</option>
              ))}
            </select>
            <select value={testType} onChange={(e) => setTestType(e.target.value as typeof testType)} className="min-h-[42px] px-3 rounded-xl border border-slate-200 text-sm">
              <option value="chapter">Chapter Test</option>
              <option value="subject">Subject Test</option>
              <option value="mock">Full Mock</option>
              <option value="board_paper">Board Paper</option>
            </select>
            <input type="number" min={5} max={180} value={testDuration} onChange={(e) => setTestDuration(Number(e.target.value))} placeholder="Minutes" className="min-h-[42px] px-3 rounded-xl border border-slate-200 text-sm" />
            <input type="number" min={5} max={100} value={testMarks} onChange={(e) => setTestMarks(Number(e.target.value))} placeholder="Marks" className="min-h-[42px] px-3 rounded-xl border border-slate-200 text-sm" />
          </div>
          <button type="submit" disabled={saving} className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700">
            <Plus className="w-4 h-4" />
            <span>Create Online Test</span>
          </button>
        </form>
      )}

      {/* TAB: BOARD SYLLABUS */}
      {tab === 'syllabus' && (
        <form onSubmit={handleSaveSyllabus} className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
          <h2 className="text-lg font-bold text-slate-900">Update Board Syllabus & Exam Blueprint</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <select value={sylBoard} onChange={(e) => setSylBoard(e.target.value as BoardId)} className="min-h-[42px] px-3 rounded-xl border border-slate-200 text-sm">
              {BOARDS.map((b) => (
                <option key={b.id} value={b.id}>{b.name.en}</option>
              ))}
            </select>
            <input value={sylYear} onChange={(e) => setSylYear(e.target.value)} placeholder="Academic Year (e.g. 2026-27)" className="min-h-[42px] px-3 rounded-xl border border-slate-200 text-sm" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <textarea required rows={3} placeholder="Updated Exam Pattern & Syllabus Notice (English)" value={sylPatternEn} onChange={(e) => setSylPatternEn(e.target.value)} className="p-3 rounded-xl border border-slate-200 text-sm" />
            <textarea rows={3} placeholder="अद्यतन परीक्षा पैटर्न एवं पाठ्यक्रम सूचना (हिंदी)" value={sylPatternHi} onChange={(e) => setSylPatternHi(e.target.value)} className="p-3 rounded-xl border border-slate-200 text-sm" />
          </div>
          <button type="submit" disabled={saving} className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700">
            <Plus className="w-4 h-4" />
            <span>Update Board Syllabus</span>
          </button>
        </form>
      )}

      {/* TAB: REGISTERED STUDENTS */}
      {tab === 'students' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
          <h2 className="text-lg font-bold text-slate-900">Registered Students ({studentRows.length})</h2>
          {loadingStudents ? (
            <p className="text-sm text-slate-500">Loading students...</p>
          ) : studentRows.length === 0 ? (
            <p className="text-sm text-slate-500">No student profiles registered in Firestore yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs text-slate-500">
                    <th className="py-2.5 pr-4">Student</th>
                    <th className="py-2.5 pr-4">Board</th>
                    <th className="py-2.5 pr-4">Medium</th>
                    <th className="py-2.5 text-right">Completed Chapters</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {studentRows.map((st) => (
                    <tr key={st.uid}>
                      <td className="py-3 pr-4">
                        <div className="font-semibold text-slate-900">{st.displayName}</div>
                        <div className="text-xs text-slate-500">{st.email}</div>
                      </td>
                      <td className="py-3 pr-4 uppercase font-math text-xs">{st.board}</td>
                      <td className="py-3 pr-4 text-xs">{st.medium === 'hi' ? 'Hindi' : 'English'}</td>
                      <td className="py-3 text-right font-math font-bold tabular-nums">{st.completedCount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
