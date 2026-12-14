import { useState } from 'react';
import { Check, Gift, RotateCcw } from 'lucide-react';
import { useStore } from '../../contexts/StoreContext';

interface FillingOption {
  id: string;
  ar: string;
  en: string;
  swatch: string;
}

const FILLING_OPTIONS: FillingOption[] = [
  { id: 'royal-halwa', ar: 'الحلوى الملكية', en: 'Royal Halwa', swatch: '#7A1C2E' },
  { id: 'fig-halwa', ar: 'حلوى التين', en: 'Fig Halwa', swatch: '#8E283B' },
  { id: 'pistachio-rahash', ar: 'رهش بالفستق', en: 'Pistachio Rahash', swatch: '#8F7E4F' },
  { id: 'dates-rahash', ar: 'رهش بالتمر', en: 'Dates Rahash', swatch: '#6F4E37' },
  { id: 'nashab-roll', ar: 'رول النشاب', en: 'Nashab Roll', swatch: '#B38B4D' },
  { id: 'mattai-mix', ar: 'متاي مكس', en: 'Mattai Mix', swatch: '#9E3329' },
];

const DEFAULT_SLOTS = ['royal-halwa', 'pistachio-rahash', 'nashab-roll', 'mattai-mix'];

export function QuadBoxCurator() {
  const { lang, addCustomQuadBox } = useStore();
  const [slots, setSlots] = useState<string[]>(DEFAULT_SLOTS);
  const [activeSlot, setActiveSlot] = useState<number>(0);

  const handleSelectFilling = (fillingId: string) => {
    setSlots((prev) => {
      const next = [...prev];
      next[activeSlot] = fillingId;
      return next;
    });
    setActiveSlot((prev) => (prev + 1) % 4);
  };

  const handleAddCustomized = () => {
    const names = slots.map((id) => {
      const opt = FILLING_OPTIONS.find((o) => o.id === id) ?? FILLING_OPTIONS[0];
      return lang === 'ar' ? opt.ar : opt.en;
    });
    addCustomQuadBox(names);
  };

  return (
    <div className="bg-white border border-[#B38B4D]/45 rounded-2xl p-5 sm:p-6 shadow-[0_14px_34px_rgba(35,22,19,0.06)] space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-bold text-[#7A1C2E]">
          <Gift className="w-4 h-4 text-[#B38B4D]" aria-hidden="true" />
          <span>
            {lang === 'ar'
              ? 'منسّق الصندوق الرباعي الخاص (Quad Box Studio)'
              : 'Bespoke Quad Gift Box Curator'}
          </span>
        </div>
        <button
          type="button"
          onClick={() => {
            setSlots(DEFAULT_SLOTS);
            setActiveSlot(0);
          }}
          className="inline-flex items-center gap-1 text-xs font-medium text-[#5D4C46] hover:text-[#7A1C2E] cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{lang === 'ar' ? 'إعادة ضبط' : 'Reset'}</span>
        </button>
      </div>

      <p className="text-xs text-[#5D4C46] leading-relaxed">
        {lang === 'ar'
          ? 'اختر قسماً من الأقسام الأربعة ثم حدّد الصنف المرغوب ليُرفق مع ملاحظة طلبك عند الإرسال.'
          : 'Select any compartment below and pair your four fillings—your mix travels directly inside your order notes.'}
      </p>

      {/* 2x2 Architectural Box Visual */}
      <div className="grid grid-cols-2 gap-2.5 p-3 rounded-xl bg-[#FAF6F0] border border-[#33201B]/12">
        {slots.map((fillingId, idx) => {
          const option =
            FILLING_OPTIONS.find((o) => o.id === fillingId) ?? FILLING_OPTIONS[0];
          const isEditing = activeSlot === idx;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveSlot(idx)}
              aria-pressed={isEditing}
              className={`p-3 rounded-lg text-start transition-all cursor-pointer border ${
                isEditing
                  ? 'bg-white border-[#7A1C2E] ring-2 ring-[#7A1C2E]/20'
                  : 'bg-white/80 border-[#33201B]/10 hover:border-[#B38B4D]'
              }`}
            >
              <div className="flex items-center justify-between gap-1 mb-1">
                <span className="text-[11px] font-semibold text-[#5D4C46] tabular-nums">
                  {lang === 'ar' ? `القسم ${idx + 1}` : `Slot 0${idx + 1}`}
                </span>
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: option.swatch }}
                  aria-hidden="true"
                />
              </div>
              <span className="block text-xs sm:text-sm font-bold text-[#33201B] truncate">
                {lang === 'ar' ? option.ar : option.en}
              </span>
            </button>
          );
        })}
      </div>

      {/* Filling Picker */}
      <div className="flex flex-wrap gap-1.5">
        {FILLING_OPTIONS.map((opt) => {
          const usedInActive = slots[activeSlot] === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleSelectFilling(opt.id)}
              className={`min-h-8 px-3 py-1 rounded-md text-xs font-semibold inline-flex items-center gap-1.5 border transition-colors cursor-pointer ${
                usedInActive
                  ? 'bg-[#7A1C2E] text-white border-[#7A1C2E]'
                  : 'bg-[#FAF6F0] text-[#33201B] border-[#33201B]/12 hover:border-[#7A1C2E]'
              }`}
            >
              {usedInActive && <Check className="w-3 h-3" aria-hidden="true" />}
              <span>{lang === 'ar' ? opt.ar : opt.en}</span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={handleAddCustomized}
        className="w-full min-h-11 px-5 py-2.5 rounded-md bg-[#7A1C2E] hover:bg-[#58111F] text-white text-sm font-semibold transition-colors cursor-pointer"
      >
        {lang === 'ar'
          ? 'اعتماد التشكيلة وإضافة الصندوق (13.200 د.ب)'
          : 'Add Custom Quad Box (13.200 BHD)'}
      </button>
    </div>
  );
}
