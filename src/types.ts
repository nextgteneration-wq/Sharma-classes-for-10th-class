export type BoardId = 'cbse' | 'up' | 'bihar' | 'mp' | 'rbse' | 'maharashtra';
export type Medium = 'en' | 'hi';
export type AccentColor = 'blue' | 'green' | 'orange' | 'purple';

export interface BilingualText {
  en: string;
  hi: string;
}

export interface BoardInfo {
  id: BoardId;
  code: string;
  name: BilingualText;
  shortName: BilingualText;
  academicYear: string;
  examPattern: BilingualText;
  syllabusNote: BilingualText;
  highlights: BilingualText[];
}

export interface FormulaItem {
  label: BilingualText;
  expression: string;
  note?: BilingualText;
}

export interface DefinitionItem {
  term: BilingualText;
  meaning: BilingualText;
}

export interface StepSolution {
  exerciseRef: string;
  problem: BilingualText;
  steps: BilingualText[];
  finalAnswer: BilingualText;
}

export interface TimelineEvent {
  year: string;
  title: BilingualText;
  detail: BilingualText;
}

export interface StudyQuestion {
  id: string;
  qType: 'mcq' | 'vsa' | 'sa' | 'la' | 'fill' | 'tf';
  question: BilingualText;
  answer: BilingualText;
  explanation?: BilingualText;
  options?: { en: string[]; hi: string[] };
  correctIndex?: number;
  marks: number;
  boardTag?: string;
  isImportant?: boolean;
  isPYQ?: boolean;
}

export interface MindMapBranch {
  heading: BilingualText;
  points: BilingualText[];
  color: AccentColor;
}

export interface VisualAsset {
  kind: 'image' | 'interactive_trig' | 'interactive_ohms' | 'interactive_optics' | 'interactive_map' | 'interactive_reactions' | 'interactive_geometry';
  imageUrl?: string;
  title: BilingualText;
  caption: BilingualText;
  callouts?: BilingualText[];
}

export interface Chapter {
  id: string;
  subjectId: string;
  bookId?: string;
  branch?: BilingualText; // e.g., Physics, Chemistry, Biology, History, Geography, Civics, Economics, Prose, Poetry, Grammar
  chapterNumber: number;
  title: BilingualText;
  boards: BoardId[];
  boardSpecificNote?: BilingualText;
  estimatedMinutes: number;
  summary: BilingualText;
  shortNotes?: BilingualText[];
  detailedNotes: {
    heading: BilingualText;
    body: BilingualText;
    keyPoints: BilingualText[];
  }[];
  mindMap: MindMapBranch[];
  definitions: DefinitionItem[];
  formulas?: FormulaItem[];
  exercises?: StepSolution[];
  timeline?: TimelineEvent[];
  practicalActivity?: {
    title: BilingualText;
    aim: BilingualText;
    procedure: BilingualText[];
    observation: BilingualText;
  };
  visual?: VisualAsset;
  pdfNoteUrl?: string;
  questions: StudyQuestion[];
  isFromCms?: boolean;
}

export interface Subject {
  id: string;
  name: BilingualText;
  shortDesc: BilingualText;
  accent: AccentColor;
  boards: BoardId[];
  branches: BilingualText[];
  examWeightage: BilingualText;
  isFromCms?: boolean;
}

export interface OnlineTest {
  id: string;
  title: BilingualText;
  subjectId: string;
  board: BoardId | 'all';
  testType: 'chapter' | 'subject' | 'mock' | 'board_paper';
  durationMinutes: number;
  totalMarks: number;
  description: BilingualText;
  questions: {
    id: string;
    question: BilingualText;
    options: { en: string[]; hi: string[] };
    correctIndex: number;
    explanation: BilingualText;
    chapterRef: BilingualText;
  }[];
  isFromCms?: boolean;
}

export interface StudentProfile {
  uid: string;
  displayName: string;
  email: string;
  board: BoardId;
  medium: Medium;
  selectedSubjects: string[];
  completedChapters: string[];
  favoriteChapters: string[];
  lastVisitedChapterId: string;
  lastVisitedSubjectId: string;
  role: 'student' | 'admin';
}

export interface TestScorecard {
  id: string;
  studentId: string;
  testId: string;
  testTitle: string;
  subjectId: string;
  board: BoardId;
  medium: Medium;
  score: number;
  totalQuestions: number;
  percentage: number;
  timeTakenSec: number;
  status: 'completed';
  createdAtMs: number;
}

export interface SamplePaperQuestion {
  qNo: string;
  qType: 'mcq' | 'vsa' | 'sa' | 'la' | 'case';
  marks: number;
  question: BilingualText;
  options?: { en: string[]; hi: string[] };
  correctOptionIndex?: number;
  solutionSteps: BilingualText[];
  finalAnswer: BilingualText;
  chapterRef: BilingualText;
}

export interface SamplePaperSection {
  id: string;
  title: BilingualText;
  instruction: BilingualText;
  questions: SamplePaperQuestion[];
}

export interface SamplePaper {
  id: string;
  subjectId: string;
  paperNumber: 1 | 2;
  title: BilingualText;
  subtitle: BilingualText;
  difficulty: 'Board Level' | 'Standard' | 'High Scoring';
  durationMinutes: number;
  maxMarks: number;
  generalInstructions: BilingualText[];
  sections: SamplePaperSection[];
}

export interface Textbook {
  id: string;
  subjectId: string;
  title: BilingualText;
  publisher: BilingualText;
  category: 'ncert' | 'state_board' | 'reference';
  boards: BoardId[];
  branchFilter?: string;
  description: BilingualText;
  totalChapters: number;
}

export interface SchoolPreset {
  id: string;
  name: BilingualText;
  city: BilingualText;
  board: BoardId;
  medium: Medium;
  schoolType: BilingualText;
  prescribedBookIds: string[];
}

export interface SchoolSelection {
  schoolId: string;
  schoolName: string;
  city: string;
  board: BoardId;
  prescribedBookIds: string[];
  isCustom?: boolean;
}

export type AppView =
  | 'home'
  | 'subjects'
  | 'books'
  | 'subject_detail'
  | 'chapter_study'
  | 'sample_papers'
  | 'tests'
  | 'search'
  | 'dashboard'
  | 'admin';
