import React, { useMemo, useState } from 'react';
import { Building2, CheckCircle2, PlusCircle, Search, X } from 'lucide-react';
import { BoardId, Medium, SchoolSelection } from '../types';
import { BOARDS } from '../data/boardsAndSubjects';
import { CLASS10_TEXTBOOKS, INDIAN_SCHOOL_PRESETS } from '../data/booksAndSchools';

interface SchoolSelectorModalProps {
  open: boolean;
  medium: Medium;
  currentSchool: SchoolSelection | null;
  currentBoard: BoardId;
  onSelectSchool: (school: SchoolSelection) => void;
  onClearSchool: () => void;
  onClose: () => void;
}

export const SchoolSelectorModal: React.FC<SchoolSelectorModalProps> = ({
  open,
  medium,
  currentSchool,
  currentBoard,
  onSelectSchool,
  onClearSchool,
  onClose,
}) => {
  const [tab, setTab] = useState<'presets' | 'custom'>('presets');
  const [searchTerm, setSearchTerm] = useState('');
  const [customName, setCustomName] = useState(currentSchool?.isCustom ? currentSchool.schoolName : '');
  const [customCity, setCustomCity] = useState(currentSchool?.isCustom ? currentSchool.city : '');
  const [customBoard, setCustomBoard] = useState<BoardId>(currentSchool?.board || currentBoard);
  const [selectedBooks, setSelectedBooks] = useState<string[]>(
    currentSchool?.prescribedBookIds || CLASS10_TEXTBOOKS.filter((b) => b.category === 'ncert').map((b) => b.id)
  );

  const filteredPresets = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return INDIAN_SCHOOL_PRESETS;
    return INDIAN_SCHOOL_PRESETS.filter((s) =>
      `${s.name.en} ${s.name.hi} ${s.city.en} ${s.city.hi} ${s.board} ${s.schoolType.en} ${s.schoolType.hi}`
        .toLowerCase()
        .includes(q)
    );
  }, [searchTerm]);

  if (!open) return null;

  const toggleBook = (bookId: string) => {
    setSelectedBooks((prev) =>
      prev.includes(bookId) ? prev.filter((id) => id !== bookId) : [...prev, bookId]
    );
  };

  const handleSaveCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim()) return;
    onSelectSchool({
      schoolId: `custom_${Date.now().toString(36)}`,
      schoolName: customName.trim().slice(0, 120),
      city: customCity.trim().slice(0, 80) || (medium === 'hi' ? 'भारत' : 'India'),
      board: customBoard,
      prescribedBookIds:
        selectedBooks.length > 0
          ? selectedBooks
          : CLASS10_TEXTBOOKS.filter((b) => b.category === 'ncert').map((b) => b.id),
      isCustom: true,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Select Your School"
    >
      <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-2xl max-h-[88vh] flex flex-col overflow-hidden shadow-xl">
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                {medium === 'hi' ? 'अपना स्कूल व पुस्तकें चुनें' : 'Select Your School & Prescribed Books'}
              </h2>
              <p className="text-xs text-slate-500">
                {medium === 'hi'
                  ? 'अपने विद्यालय के पाठ्यक्रम और निर्धारित पुस्तकों के अनुसार पढ़ाई करें।'
                  : 'Personalize textbooks and chapters according to your school’s Class 10 curriculum.'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Switch */}
        <div className="px-5 sm:px-6 pt-4">
          <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl">
            <button
              type="button"
              onClick={() => setTab('presets')}
              className={`flex-1 min-h-[38px] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-tactile ${
                tab === 'presets' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              {medium === 'hi' ? 'प्रमुख स्कूल सूची चुनें' : 'Choose School Directory'}
            </button>
            <button
              type="button"
              onClick={() => setTab('custom')}
              className={`flex-1 min-h-[38px] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-tactile ${
                tab === 'custom' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              {medium === 'hi' ? '+ अपना स्कूल नाम जोड़ें' : '+ Add Your Own School'}
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-4 space-y-4">
          {tab === 'presets' ? (
            <>
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder={
                    medium === 'hi'
                      ? 'स्कूल या बोर्ड खोजें (KVS, JNV, UP GIC, Saraswati Vidya Mandir, DPS...)'
                      : 'Search school or board (KVS, JNV, UP GIC, Vidya Mandir, DPS...)'
                  }
                  className="w-full min-h-[42px] pl-10 pr-4 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-600"
                />
              </div>

              <div className="space-y-2.5">
                {filteredPresets.map((sp) => {
                  const isSelected = currentSchool?.schoolId === sp.id;
                  return (
                    <button
                      key={sp.id}
                      type="button"
                      onClick={() => {
                        onSelectSchool({
                          schoolId: sp.id,
                          schoolName: sp.name[medium],
                          city: sp.city[medium],
                          board: sp.board,
                          prescribedBookIds: sp.prescribedBookIds,
                          isCustom: false,
                        });
                        onClose();
                      }}
                      className={`w-full text-left p-4 rounded-2xl border transition-tactile flex items-start justify-between gap-3 ${
                        isSelected
                          ? 'bg-blue-50 border-blue-500'
                          : 'bg-white border-slate-200 hover:border-blue-300'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="text-sm sm:text-base font-bold text-slate-900">
                          {sp.name[medium]}
                        </div>
                        <div className="text-xs text-slate-600">{sp.schoolType[medium]}</div>
                        <div className="text-[11px] text-slate-500">
                          {sp.city[medium]} · {sp.prescribedBookIds.length}{' '}
                          {medium === 'hi' ? 'निर्धारित पुस्तकें' : 'Prescribed Books'}
                        </div>
                      </div>
                      {isSelected && <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />}
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            <form onSubmit={handleSaveCustom} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    {medium === 'hi' ? 'अपने स्कूल का पूरा नाम *' : 'Your School Name *'}
                  </label>
                  <input
                    required
                    value={customName}
                    onChange={(e) => setCustomName(e.target.value)}
                    placeholder={medium === 'hi' ? 'जैसे: आर.जे.पी. इंटर कॉलेज, बिजनौर' : 'e.g., R.J.P. Inter College, Bijnor'}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    {medium === 'hi' ? 'शहर / जनपद' : 'City / District'}
                  </label>
                  <input
                    value={customCity}
                    onChange={(e) => setCustomCity(e.target.value)}
                    placeholder={medium === 'hi' ? 'जैसे: बिजनौर, उत्तर प्रदेश' : 'e.g., Bijnor, UP'}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  {medium === 'hi' ? 'स्कूल का शिक्षा बोर्ड' : 'School Education Board'}
                </label>
                <select
                  value={customBoard}
                  onChange={(e) => setCustomBoard(e.target.value as BoardId)}
                  className="w-full min-h-[42px] px-3 rounded-xl border border-slate-200 text-sm"
                >
                  {BOARDS.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name[medium]}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-600">
                  {medium === 'hi'
                    ? `स्कूल में चलने वाली पुस्तकें चुनें (${selectedBooks.length} चयनित)`
                    : `Select Textbooks Prescribed by Your School (${selectedBooks.length} selected)`}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-56 overflow-y-auto pr-1">
                  {CLASS10_TEXTBOOKS.map((book) => {
                    const checked = selectedBooks.includes(book.id);
                    return (
                      <button
                        key={book.id}
                        type="button"
                        onClick={() => toggleBook(book.id)}
                        className={`text-left p-2.5 rounded-xl border text-xs flex items-start gap-2 transition-tactile ${
                          checked
                            ? 'bg-emerald-50 border-emerald-400 text-emerald-950 font-semibold'
                            : 'bg-white border-slate-200 text-slate-700'
                        }`}
                      >
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${checked ? 'text-emerald-600' : 'text-slate-300'}`}
                        />
                        <span className="line-clamp-2">{book.title[medium]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="submit"
                className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-tactile"
              >
                <PlusCircle className="w-4 h-4" />
                <span>
                  {medium === 'hi' ? 'स्कूल और पुस्तकें सहेजें' : 'Save My School & Curriculum'}
                </span>
              </button>
            </form>
          )}
        </div>

        {/* Footer */}
        {currentSchool && (
          <div className="px-5 sm:px-6 py-3 border-t border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
            <span className="text-xs text-slate-600 truncate">
              {medium === 'hi' ? 'चयनित स्कूल: ' : 'Active School: '}
              <strong className="text-slate-900">{currentSchool.schoolName}</strong>
            </span>
            <button
              type="button"
              onClick={() => {
                onClearSchool();
                onClose();
              }}
              className="text-xs font-semibold text-red-600 hover:underline whitespace-nowrap"
            >
              {medium === 'hi' ? 'स्कूल हटाएँ' : 'Clear School'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
