import { useState } from 'react';
import { Flag, Lock, Unlock, Crosshair, CloudRain, Mountain, Trees, Flame } from 'lucide-react';
import { LEVELS } from '../data/gameData';

const LEVEL_ICONS = {
  1: Mountain,
  2: Trees,
  3: Flame,
  4: CloudRain,
};

const ACCENT_CLASSES = {
  cyan: 'border-cyan-500/50 bg-cyan-500/10 text-cyan-300',
  emerald: 'border-emerald-500/50 bg-emerald-500/10 text-emerald-300',
  amber: 'border-amber-500/50 bg-amber-500/10 text-amber-300',
  rose: 'border-rose-500/50 bg-rose-500/10 text-rose-300',
};

export default function LevelsSection() {
  const [selectedId, setSelectedId] = useState(1);
  const active = LEVELS.find((lvl) => lvl.id === selectedId) || LEVELS[0];
  const ActiveIcon = LEVEL_ICONS[active.id] || Flag;

  return (
    <section id="levels" className="bg-tactical-grid relative border-b border-slate-800/80 bg-[#07090d] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 font-[var(--font-mono)] text-xs font-semibold tracking-widest text-cyan-400 uppercase">
            <Flag className="h-4 w-4" />
            4-Stage Progression Campaign
          </div>
          <h2 className="mt-2 font-[var(--font-display)] text-3xl font-extrabold tracking-tight text-white uppercase sm:text-4xl">
            Campaign <span className="text-cyan-400">Levels</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            Progress linearly from mountain demolition runs to night-ops highway combat. Each stage escalates terrain hazards, weather conditions, and AI aggression.
          </p>
        </div>

        {/* Level Selector Tabs */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {LEVELS.map((lvl) => {
            const Icon = LEVEL_ICONS[lvl.id] || Flag;
            const isSelected = lvl.id === selectedId;
            return (
              <button
                key={lvl.id}
                type="button"
                onClick={() => setSelectedId(lvl.id)}
                className={`hud-chamfer cursor-pointer border p-5 text-left transition ${
                  isSelected
                    ? 'border-cyan-400 bg-[#0e1522] shadow-[0_0_25px_rgba(34,211,238,0.15)]'
                    : 'border-slate-800 bg-[#0b0f17]/90 hover:border-slate-600'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`rounded border px-2 py-0.5 font-[var(--font-mono)] text-[11px] font-semibold ${ACCENT_CLASSES[lvl.accent]}`}>
                    {lvl.code}
                  </span>
                  {lvl.id === 1 ? (
                    <Unlock className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Lock className="h-4 w-4 text-slate-500" />
                  )}
                </div>
                <div className="mt-4 flex items-center gap-2.5">
                  <Icon className="h-5 w-5 text-cyan-400" />
                  <h3 className="font-[var(--font-display)] text-lg font-bold text-white uppercase">{lvl.name}</h3>
                </div>
                <p className="mt-2 font-[var(--font-mono)] text-xs text-slate-400">
                  {lvl.terrain} • {lvl.weather}
                </p>
                <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-slate-300">{lvl.objective}</p>
              </button>
            );
          })}
        </div>

        {/* Active Level Tactical Briefing */}
        <div className="mt-6 rounded-lg border border-slate-800 bg-[#0b1019]/95 p-6 sm:p-8">
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <div className="flex flex-wrap items-center gap-3">
                <ActiveIcon className="h-6 w-6 text-cyan-400" />
                <h3 className="font-[var(--font-display)] text-2xl font-extrabold text-white uppercase">
                  {active.code}: {active.name}
                </h3>
                <span className="rounded border border-slate-700 bg-slate-900 px-2.5 py-0.5 font-[var(--font-mono)] text-xs text-slate-300">
                  Difficulty: {active.difficulty}
                </span>
              </div>
              <p className="mt-3 text-base text-slate-200">{active.objective}</p>

              <ul className="mt-5 space-y-2.5">
                {active.details.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between gap-4 rounded border border-slate-800 bg-slate-950/70 p-5">
              <div>
                <div className="font-[var(--font-mono)] text-[11px] uppercase tracking-wider text-slate-400">
                  Primary Weapon Loadout
                </div>
                <div className="mt-1 flex items-center gap-2 font-[var(--font-hud)] text-base font-bold text-amber-300">
                  <Crosshair className="h-4 w-4 shrink-0" />
                  {active.weaponFocus}
                </div>
              </div>

              <div className="border-t border-slate-800 pt-4">
                <div className="font-[var(--font-mono)] text-[11px] uppercase tracking-wider text-slate-400">
                  Stage Gate Requirement
                </div>
                <div className="mt-1 font-[var(--font-hud)] text-sm font-semibold text-slate-200">
                  {active.unlockRule}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
