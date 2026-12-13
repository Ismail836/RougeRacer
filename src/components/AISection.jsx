import { Cpu, GitBranch, Dna, Activity } from 'lucide-react';
import { BEHAVIOR_TREE_STATES } from '../data/gameData';
import Reveal from './Reveal';

const TONE_BADGE = {
  amber: 'border-amber-500/40 bg-amber-500/15 text-amber-300',
  rose: 'border-rose-500/40 bg-rose-500/15 text-rose-300',
  cyan: 'border-cyan-500/40 bg-cyan-500/15 text-cyan-300',
  emerald: 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300',
};

export default function AISection() {
  return (
    <section id="ai-tech" className="bg-carbon border-b border-slate-800/80 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-[var(--font-mono)] text-xs font-semibold tracking-widest text-cyan-400 uppercase">
              <Cpu className="h-4 w-4" />
              Dual-Layer AI Architecture
            </div>
            <h2 className="mt-2 font-[var(--font-display)] text-3xl font-extrabold tracking-tight text-white uppercase sm:text-4xl">
              Adaptive <span className="text-cyan-400">AI Core</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
              Unlike static scripted racers, Rogue Racers pairs an evolutionary driving optimizer with a real-time tactical decision tree.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Genetic Algorithm Card */}
          <Reveal delay={60}>
            <div className="card-3d h-full rounded-lg border border-slate-800 bg-[#0b1019]/95 p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded border border-cyan-500/40 bg-cyan-500/10 text-cyan-300">
                  <Dna className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-[var(--font-display)] text-xl font-bold text-white uppercase">
                    Genetic Algorithm (Driving)
                  </h3>
                  <p className="font-[var(--font-mono)] text-xs text-slate-400">
                    Iterative Pathing &amp; Speed Optimization
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                AI racers evolve across generations by encoding waypoint steering vectors, braking thresholds, and target cornering velocities into each driver chromosome.
              </p>

              {/* Chromosome & Fitness Block */}
              <div className="mt-5 space-y-3 rounded border border-slate-800 bg-slate-950/90 p-4 font-[var(--font-mono)] text-xs">
                <div>
                  <span className="text-cyan-400">Chromosome</span> = [steerAngles[], brakeThresholds[], speedTargets[]]
                </div>
                <div className="border-t border-slate-800 pt-3 text-slate-300">
                  <span className="text-amber-300">Fitness(i)</span> = w₁·Distance + w₂·Checkpoints + w₃·AvgSpeed − w₄·Collisions
                </div>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                <div className="rounded border border-slate-800 bg-slate-950/70 p-3 transition-colors hover:border-cyan-500/35">
                  <div className="font-[var(--font-hud)] text-sm font-bold text-white">1. Evaluate</div>
                  <div className="mt-1 text-[11px] text-slate-400">Score checkpoints &amp; clean laps</div>
                </div>
                <div className="rounded border border-slate-800 bg-slate-950/70 p-3 transition-colors hover:border-cyan-500/35">
                  <div className="font-[var(--font-hud)] text-sm font-bold text-white">2. Select</div>
                  <div className="mt-1 text-[11px] text-slate-400">Retain top-performing drivers</div>
                </div>
                <div className="rounded border border-slate-800 bg-slate-950/70 p-3 transition-colors hover:border-cyan-500/35">
                  <div className="font-[var(--font-hud)] text-sm font-bold text-white">3. Mutate</div>
                  <div className="mt-1 text-[11px] text-slate-400">Crossover &amp; refine next gen</div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Behavior Tree Card */}
          <Reveal delay={120}>
            <div className="card-3d h-full rounded-lg border border-slate-800 bg-[#0b1019]/95 p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded border border-amber-500/40 bg-amber-500/10 text-amber-300">
                  <GitBranch className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-[var(--font-display)] text-xl font-bold text-white uppercase">
                    Behavior Tree (Combat)
                  </h3>
                  <p className="font-[var(--font-mono)] text-xs text-slate-400">
                    Per-Frame Priority Selector Evaluation
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                {BEHAVIOR_TREE_STATES.map((item) => (
                  <div
                    key={item.priority}
                    className="group flex flex-col gap-2 rounded border border-slate-800 bg-slate-950/80 p-3.5 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:translate-x-1 hover:border-slate-600 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className={`rounded border px-1.5 py-0.5 font-[var(--font-mono)] text-[10px] font-bold ${TONE_BADGE[item.tone]}`}>
                          {item.priority}
                        </span>
                        <span className="font-[var(--font-hud)] text-base font-bold text-white">{item.node}</span>
                      </div>
                      <p className="mt-1 font-[var(--font-mono)] text-[11px] text-slate-400">
                        IF {item.condition}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-slate-200 sm:max-w-[46%] sm:text-right">
                      <Activity className="h-3.5 w-3.5 shrink-0 text-cyan-400 sm:hidden" />
                      <span>{item.action}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
