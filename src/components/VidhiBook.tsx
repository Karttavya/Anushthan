import { Bell, BookOpen, ChevronLeft, ChevronRight, Download, Volume2 } from 'lucide-react';
import { useState } from 'react';
import { Language, PoojaRitual, SamagriItem } from '../../shared/types';
import { playTempleBell } from '../lib/audio';
import { RITUAL_NAMES, SHORT_ITEM_NAMES, UI_COPY } from '../lib/i18n';
import { downloadVidhiBookPdf } from '../lib/vidhiPdf';
import { PackagingVidhiDiagram, PoojaIllustration, SamagriIllustration } from './Illustrations';

interface VidhiBookProps {
  lang: Language;
  rituals: PoojaRitual[];
  activeRitualId: string;
  allItems: SamagriItem[];
  onSelectRitualId: (id: string) => void;
}

export function VidhiBook({
  lang,
  rituals,
  activeRitualId,
  allItems,
  onSelectRitualId,
}: VidhiBookProps) {
  const t = UI_COPY[lang];
  const ritual = rituals.find((r) => r.id === activeRitualId) ?? rituals[0];
  // Page 0 = Cover + Packaging-as-Vidhi Chowki, Pages 1..N = Vidhi steps
  const [pageIdx, setPageIdx] = useState(0);
  const [flipDir, setFlipDir] = useState<'next' | 'prev' | null>(null);

  if (!ritual) return null;

  const totalPages = 1 + ritual.vidhiSteps.length;
  const currentStep = pageIdx > 0 ? ritual.vidhiSteps[pageIdx - 1] : null;

  function turnPage(nextIdx: number, dir: 'next' | 'prev') {
    if (nextIdx < 0 || nextIdx >= totalPages) return;
    setFlipDir(dir);
    playTempleBell();
    setTimeout(() => {
      setPageIdx(nextIdx);
      setFlipDir(null);
    }, 260);
  }

  return (
    <div className="space-y-4">
      {/* Top Bar: Ritual Selector + PDF Download + Bell */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <select
          value={ritual.id}
          onChange={(e) => {
            onSelectRitualId(e.target.value);
            setPageIdx(0);
          }}
          className="rounded-full border border-[#E5DEC9] bg-white px-3.5 py-2 text-xs font-extrabold text-[#1A1510] focus:outline-none"
        >
          {rituals.map((r) => (
            <option key={r.id} value={r.id}>
              {RITUAL_NAMES[r.id]?.[lang] ?? r.name}
            </option>
          ))}
        </select>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => playTempleBell()}
            className="inline-flex items-center gap-1 rounded-full bg-[#FFF0B8] px-3 py-2 text-xs font-extrabold text-[#7D4E00] cursor-pointer"
          >
            <Bell className="h-3.5 w-3.5" />
            <span>{t.ringBell}</span>
          </button>

          <button
            type="button"
            onClick={() => downloadVidhiBookPdf(ritual, allItems)}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#1A1510] px-3.5 py-2 text-xs font-extrabold text-white hover:bg-[#F26430] cursor-pointer"
          >
            <Download className="h-3.5 w-3.5 text-[#BCE995]" />
            <span>{t.downloadPdf}</span>
          </button>
        </div>
      </div>

      {/* 3D Page-Turning Book Container */}
      <div className="relative" style={{ perspective: '1400px' }}>
        <div
          className={`relative overflow-hidden rounded-[28px] border-2 border-[#E5C995] bg-gradient-to-br from-[#FFFDF7] via-[#FAF4E4] to-[#F4EBD3] p-5 shadow-md transition-all duration-300 ${
            flipDir === 'next'
              ? 'book-flip-next'
              : flipDir === 'prev'
              ? 'book-flip-prev'
              : 'book-flip-idle'
          }`}
        >
          {/* Decorative Inner Border & Book Spine Accent */}
          <div className="pointer-events-none absolute inset-2.5 rounded-[20px] border border-[#E6D4AE]" />
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-3 bg-gradient-to-r from-[#DFC592]/45 to-transparent" />

          <div className="relative z-10 min-h-[370px] flex flex-col justify-between space-y-4 px-2 py-2">
            {/* Page Header */}
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE3D3] px-3 py-1 text-[11px] font-extrabold text-[#A82E15]">
                <BookOpen className="h-3.5 w-3.5" />
                {pageIdx + 1} / {totalPages}
              </span>
              <span className="text-[11px] font-extrabold text-[#7D6646]">{ritual.tithi}</span>
            </div>

            {pageIdx === 0 ? (
              /* COVER + PACKAGING-AS-VIDHI CHOWKI PAGE */
              <div className="space-y-4 text-center">
                <PoojaIllustration ritualId={ritual.id} className="mx-auto h-24 w-24" />
                <div>
                  <h2 className="text-xl font-extrabold text-[#1A1510]">
                    {RITUAL_NAMES[ritual.id]?.[lang] ?? ritual.name}
                  </h2>
                  <p className="mt-0.5 text-xs font-bold text-[#A82E15]">{ritual.hindiTitle}</p>
                </div>

                {/* Packaging-as-Vidhi Altar Diagram */}
                <div className="rounded-2xl border border-[#E5D2AA] bg-white/80 p-3 text-left">
                  <p className="mb-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#2E6F2B]">
                    {t.packagingTitle}
                  </p>
                  <PackagingVidhiDiagram className="w-full h-auto" />
                </div>
              </div>
            ) : currentStep ? (
              /* STEP-BY-STEP VIDHI PAGE */
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="text-lg font-extrabold leading-snug text-[#1A1510]">
                    {currentStep.stepNumber}. {currentStep.title}
                  </h2>
                  <button
                    type="button"
                    onClick={() => playTempleBell()}
                    className="shrink-0 rounded-full bg-white p-2 text-[#1A1510] shadow-2xs cursor-pointer"
                    aria-label="Chime"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>

                <p className="text-xs font-semibold leading-relaxed text-[#4C4338]">
                  {currentStep.instruction}
                </p>

                <div className="rounded-2xl border border-[#E5D2AA] bg-white p-4">
                  <p className="text-base font-bold leading-relaxed text-[#1A1510]">
                    {currentStep.mantra}
                  </p>
                  <p className="mt-2 text-[11px] font-medium italic text-[#6E6456]">
                    {currentStep.meaning}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {currentStep.itemIdsUsed.map((id) => (
                    <div
                      key={id}
                      className="flex items-center gap-1.5 rounded-full border border-[#E5DEC9] bg-white px-2.5 py-1 text-[11px] font-bold text-[#1A1510]"
                    >
                      <SamagriIllustration itemId={id} className="h-5 w-5" />
                      <span>{SHORT_ITEM_NAMES[id]?.[lang] ?? id}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {/* Page Turn Controls */}
            <div className="flex items-center justify-between border-t border-[#E6D4AE] pt-3">
              <button
                type="button"
                disabled={pageIdx === 0}
                onClick={() => turnPage(pageIdx - 1, 'prev')}
                className="inline-flex items-center gap-1 rounded-full bg-white px-4 py-2 text-xs font-extrabold text-[#1A1510] shadow-2xs disabled:opacity-35 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>{t.prevPage}</span>
              </button>

              <div className="flex gap-1">
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => turnPage(i, i > pageIdx ? 'next' : 'prev')}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      i === pageIdx ? 'w-5 bg-[#D9531E]' : 'w-2 bg-[#D9C7A3]'
                    }`}
                    aria-label={`Page ${i + 1}`}
                  />
                ))}
              </div>

              <button
                type="button"
                disabled={pageIdx === totalPages - 1}
                onClick={() => turnPage(pageIdx + 1, 'next')}
                className="inline-flex items-center gap-1 rounded-full bg-[#1A1510] px-4 py-2 text-xs font-extrabold text-white shadow-2xs disabled:opacity-35 cursor-pointer"
              >
                <span>{t.nextPage}</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
