import { Cpu, GitBranch, Dna, Layers, CheckCircle2 } from 'lucide-react';
import { COMBAT_FSM_STATES, ONION_LAYERS } from '../data/gameData';
import Reveal from './Reveal';

const TONE_BADGE = {
  rose: 'border-rose-500/40 bg-rose-500/15 text-rose-300',
  cyan: 'border-cyan-500/40 bg-cyan-500/15 text-cyan-300',
  emerald: 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300',
};

export default function AISection() {
  return (
    <section id="ai-tech" className="site-secondary bg-carbon border-b border-slate-800/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 font-[var(--font-mono)] text-xs font-semibold tracking-widest text-cyan-400 uppercase">
                <Cpu className="h-4 w-4" />
                Thesis Architecture &amp; AI
              </div>
              <h2 className="mt-2 font-[var(--font-display)] text-3xl font-extrabold tracking-tight text-white uppercase sm:text-4xl">
                Opponent <span className="text-cyan-400">AI &amp; Design</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
                Built on a 4-layer Onion Architecture in Unity 6, pairing a Genetic Algorithm neural driver with a 3-state Combat Finite State Machine.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 self-start rounded border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-2 font-[var(--font-mono)] text-xs text-emerald-300">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              58 / 58 System, Functional &amp; Automated Tests Passed
            </div>
          </div>
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Genetic Algorithm Neural Driving Card */}
          <Reveal delay={60}>
            <div className="card-3d h-full rounded-lg border border-slate-800 bg-[#0b1019]/95 p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded border border-cyan-500/40 bg-cyan-500/10 text-cyan-300">
                  <Dna className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-[var(--font-display)] text-xl font-bold text-white uppercase">
                    Genetic Algorithm Driving
                  </h3>
                  <p className="font-[var(--font-mono)] text-xs text-slate-400">
                    Waypoint Navigation &amp; Neural Weights
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                Opponents steer along track waypoints using a neural controller whose weights and biases evolve across generations via selection, crossover, and mutation.
              </p>

              <div className="mt-5 space-y-2.5 rounded border border-slate-800 bg-slate-950/90 p-4 font-[var(--font-mono)] text-xs">
                <div>
                  <span className="text-cyan-400">Genome</span> = Serialized Neural Weights &amp; Biases (JSON)
                </div>
                <div className="border-t border-slate-800 pt-2.5 text-slate-300">
                  <span className="text-amber-300">Fitness</span> = Track Progress + Waypoint Speed − Collision Penalties
                </div>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                <div className="rounded border border-slate-800 bg-slate-950/70 p-3 transition-colors hover:border-cyan-500/35">
                  <div className="font-[var(--font-hud)] text-sm font-bold text-white">1. Evaluate</div>
                  <div className="mt-1 text-[11px] text-slate-400">Score progress &amp; speed</div>
                </div>
                <div className="rounded border border-slate-800 bg-slate-950/70 p-3 transition-colors hover:border-cyan-500/35">
                  <div className="font-[var(--font-hud)] text-sm font-bold text-white">2. Select</div>
                  <div className="mt-1 text-[11px] text-slate-400">Keep top-fitness drivers</div>
                </div>
                <div className="rounded border border-slate-800 bg-slate-950/70 p-3 transition-colors hover:border-cyan-500/35">
                  <div className="font-[var(--font-hud)] text-sm font-bold text-white">3. Evolve</div>
                  <div className="mt-1 text-[11px] text-slate-400">Crossover &amp; mutate weights</div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* 3-State Combat FSM Card */}
          <Reveal delay={120}>
            <div className="card-3d h-full rounded-lg border border-slate-800 bg-[#0b1019]/95 p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded border border-amber-500/40 bg-amber-500/10 text-amber-300">
                  <GitBranch className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-[var(--font-display)] text-xl font-bold text-white uppercase">
                    Combat Finite State Machine
                  </h3>
                  <p className="font-[var(--font-mono)] text-xs text-slate-400">
                    Deterministic Runtime Combat Transitions
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                {COMBAT_FSM_STATES.map((item) => (
                  <div
                    key={item.code}
                    className="flex flex-col gap-2 rounded border border-slate-800 bg-slate-950/80 p-3.5 transition-all duration-200 hover:translate-x-1 hover:border-slate-600 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className={`rounded border px-1.5 py-0.5 font-[var(--font-mono)] text-[10px] font-bold ${TONE_BADGE[item.tone]}`}>
                          {item.code}
                        </span>
                        <span className="font-[var(--font-hud)] text-base font-bold text-white">{item.state}</span>
                      </div>
                      <p className="mt-1 font-[var(--font-mono)] text-[11px] text-slate-400">
                        {item.trigger}
                      </p>
                    </div>
                    <div className="text-xs text-slate-200 sm:max-w-[48%] sm:text-right">
                      {item.action}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Compact 4-Layer Onion Architecture Strip */}
        <Reveal delay={160}>
          <div className="card-3d mt-6 rounded-lg border border-slate-800 bg-[#0b1019]/95 p-5">
            <div className="mb-3 flex items-center gap-2 font-[var(--font-hud)] text-sm font-bold tracking-wider text-cyan-300 uppercase">
              <Layers className="h-4 w-4" />
              4-Layer Onion Architecture (Unity 6000.0.70f1 • C#)
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {ONION_LAYERS.map((item) => (
                <div key={item.layer} className="rounded border border-slate-800 bg-slate-950/70 p-3">
                  <div className="font-[var(--font-hud)] text-sm font-bold text-white uppercase">{item.layer} Layer</div>
                  <div className="mt-1 text-xs leading-snug text-slate-400">{item.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
