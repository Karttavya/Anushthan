import { Bell, CheckCircle2, ChevronLeft, ChevronRight, Volume2 } from 'lucide-react';
import { useState } from 'react';
import { PoojaRitual, SamagriItem } from '../../shared/types';
import { playTempleBell } from '../lib/audio';

interface VidhiGuideProps {
  rituals: PoojaRitual[];
  allItems: SamagriItem[];
  activeRitualId: string;
  onSelectRitualId: (id: string) => void;
  onOrderThisKit: (ritualId: string) => void;
}

export function VidhiGuide({
  rituals,
  allItems,
  activeRitualId,
  onSelectRitualId,
  onOrderThisKit,
}: VidhiGuideProps) {
  const ritual = rituals.find((r) => r.id === activeRitualId) ?? rituals[0];
  const [stepIdx, setStepIdx] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({});

  if (!ritual) return null;

  const currentStep = ritual.vidhiSteps[stepIdx] ?? ritual.vidhiSteps[0];
  const itemMap = new Map(allItems.map((i) => [i.id, i]));
  const stepKey = `${ritual.id}-${currentStep.stepNumber}`;

  function handleRitualSwitch(nextId: string) {
    onSelectRitualId(nextId);
    setStepIdx(0);
  }

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-[#E6D9C3] bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F1E7D5] pb-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#A82E15]">
              Post-Delivery Retention Moat • Interactive Ritual Guide
            </p>
            <h1 className="font-display text-3xl text-[#1E1610]">
              Guided Vidhi, Mantras &amp; Box Item Prompts
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => playTempleBell()}
              className="inline-flex items-center gap-2 rounded-full border border-[#C9973A] bg-[#FDF5E4] px-4 py-2 text-xs font-bold text-[#8A5A10] hover:bg-[#F9E9C2] cursor-pointer"
            >
              <Bell className="h-3.5 w-3.5" />
              <span>Ring Ghanti (Bell)</span>
            </button>
            <button
              type="button"
              onClick={() => onOrderThisKit(ritual.id)}
              className="rounded-full bg-[#D9531E] px-4 py-2 text-xs font-bold text-white hover:bg-[#B84112] cursor-pointer"
            >
              Order Items for This Pooja
            </button>
          </div>
        </div>

        {/* Ritual Switcher Tabs */}
        <div className="mt-4 flex flex-wrap gap-2">
          {rituals.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => handleRitualSwitch(r.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                r.id === ritual.id
                  ? 'bg-[#1E1610] text-white'
                  : 'bg-[#F3EAD9] text-[#5A493A] hover:bg-[#E7D8BF]'
              }`}
            >
              {r.name}
            </button>
          ))}
        </div>

        {/* Stepper + Mantra Card */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Left Steps List */}
          <div className="space-y-2 lg:col-span-4">
            {ritual.vidhiSteps.map((step, idx) => {
              const isCurrent = idx === stepIdx;
              const isDone = Boolean(completedSteps[`${ritual.id}-${step.stepNumber}`]);
              return (
                <button
                  key={step.stepNumber}
                  type="button"
                  onClick={() => setStepIdx(idx)}
                  className={`flex w-full items-center justify-between rounded-2xl border p-3.5 text-left transition cursor-pointer ${
                    isCurrent
                      ? 'border-[#D9531E] bg-[#FFF5EF]'
                      : 'border-[#E6D9C3] bg-[#FBF7F0] hover:bg-[#F3EAD9]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                        isDone
                          ? 'bg-emerald-600 text-white'
                          : isCurrent
                          ? 'bg-[#D9531E] text-white'
                          : 'bg-[#E6D9C3] text-[#5A493A]'
                      }`}
                    >
                      {isDone ? <CheckCircle2 className="h-4 w-4" /> : step.stepNumber}
                    </span>
                    <span className="text-xs font-bold text-[#1E1610]">{step.title}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Active Step Panel */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#E6D9C3] bg-gradient-to-br from-[#FBF7F0] to-[#F5ECDC] p-6 lg:col-span-8">
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#D9531E] px-3 py-1 text-xs font-bold text-white">
                  Step {currentStep.stepNumber} of {ritual.vidhiSteps.length}
                </span>
                <span className="text-xs font-semibold text-[#705D4B]">
                  ~{Math.round(currentStep.durationSec / 60)} mins
                </span>
              </div>

              <div>
                <h2 className="font-display text-3xl text-[#1E1610]">{currentStep.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#4C3D30]">{currentStep.instruction}</p>
              </div>

              {/* Mantra Block */}
              <div className="rounded-2xl border border-[#DEC9A4] bg-white p-5 shadow-xs">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#A82E15]">
                    Sacred Mantra
                  </span>
                  <button
                    type="button"
                    onClick={() => playTempleBell()}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#8A5A10] hover:underline cursor-pointer"
                  >
                    <Volume2 className="h-3.5 w-3.5" /> Chime Start
                  </button>
                </div>
                <p className="text-base font-bold leading-relaxed text-[#1E1610] sm:text-lg">
                  {currentStep.mantra}
                </p>
                <p className="mt-2 text-xs italic text-[#6E5B49]">Meaning: {currentStep.meaning}</p>
              </div>

              {/* Box Items Needed For This Step */}
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#705D4B]">
                  Pick These Items From Your Anushthan Box:
                </p>
                <div className="flex flex-wrap gap-2">
                  {currentStep.itemIdsUsed.map((id) => {
                    const item = itemMap.get(id);
                    if (!item) return null;
                    return (
                      <span
                        key={id}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#DFD0B8] bg-white px-3 py-1 text-xs font-semibold text-[#1E1610]"
                      >
                        <span className="h-2 w-2 rounded-full bg-[#D9531E]" />
                        {item.name}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E6D9C3] pt-4">
              <button
                type="button"
                disabled={stepIdx === 0}
                onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1 rounded-full border border-[#DFD0B8] bg-white px-4 py-2 text-xs font-bold text-[#5A493A] disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" /> Previous
              </button>

              <button
                type="button"
                onClick={() => {
                  setCompletedSteps((prev) => ({ ...prev, [stepKey]: true }));
                  playTempleBell();
                  if (stepIdx < ritual.vidhiSteps.length - 1) {
                    setStepIdx((i) => i + 1);
                  }
                }}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#1E1610] px-5 py-2 text-xs font-bold text-white hover:bg-[#D9531E] cursor-pointer"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>
                  {stepIdx < ritual.vidhiSteps.length - 1 ? 'Mark Complete & Next' : 'Complete Vidhi'}
                </span>
                {stepIdx < ritual.vidhiSteps.length - 1 && <ChevronRight className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
