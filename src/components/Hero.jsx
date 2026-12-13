import { Download, Flag, Cpu, Crosshair, ShieldAlert, HardDrive } from 'lucide-react';

export default function Hero() {
  return (
    <section id="top" className="relative min-h-[78vh] overflow-hidden border-b border-slate-800/80">
      {/* Key Art Backdrop */}
      <img
        src="./assets/hero-car.jpg"
        alt="Rogue Racers SAT-1 Combat Vehicle"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-75"
      />
      {/* Tactical Gradients for contrast */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#07090d] via-[#07090d]/85 to-[#07090d]/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#07090d] via-transparent to-[#07090d]/60" />

      <div className="relative mx-auto flex max-w-7xl flex-col justify-center px-4 py-20 sm:px-6 lg:min-h-[78vh] lg:px-8">
        <div className="animate-panel-enter max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-500/35 bg-cyan-950/50 px-3.5 py-1.5 backdrop-blur-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
            <span className="font-[var(--font-mono)] text-xs font-medium tracking-wider text-cyan-300 uppercase">
              Free Windows PC Release • Offline Single-Player
            </span>
          </div>

          <h1 className="font-[var(--font-display)] text-4xl leading-tight font-black tracking-tight text-white uppercase sm:text-5xl lg:text-6xl">
            High-Speed <span className="text-cyan-400">Combat Racing</span> Against Evolving AI
          </h1>

          <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
            Pilot four armored <span className="font-semibold text-white">SAT-1 through SAT-4</span> combat vehicles across treacherous terrains.
            Outdrive opponents trained via <span className="text-cyan-300">Genetic Algorithms</span>, outthink real-time{' '}
            <span className="text-amber-300">Behavior Tree</span> combat AI, and obliterate roadblocks locally on your Windows PC — completely free.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#downloads"
              className="hud-chamfer btn-tactile btn-sheen inline-flex min-h-[52px] items-center gap-2.5 bg-cyan-400 px-8 py-3.5 font-[var(--font-hud)] text-base font-extrabold tracking-wider text-slate-950 uppercase shadow-[0_0_28px_rgba(34,211,238,0.38)] hover:bg-cyan-300"
            >
              <Download className="h-5 w-5" />
              Download Free Build
            </a>
            <a
              href="#levels"
              className="hud-chamfer btn-tactile inline-flex min-h-[52px] items-center gap-2.5 border border-slate-600 bg-slate-900/80 px-6 py-3.5 font-[var(--font-hud)] text-base font-bold tracking-wider text-white uppercase backdrop-blur-sm hover:border-cyan-400/70 hover:text-cyan-300"
            >
              <Flag className="h-5 w-5 text-amber-400" />
              Explore 4 Levels
            </a>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <SpecChip icon={HardDrive} label="Price" value="100% Free" />
            <SpecChip icon={Cpu} label="AI Engine" value="GA + BT" />
            <SpecChip icon={Crosshair} label="Combat" value="Turret & Rockets" />
            <SpecChip icon={ShieldAlert} label="Platform" value="Win 10 / 11" />
          </div>
        </div>
      </div>
    </section>
  );
}

function SpecChip({ icon: Icon, label, value }) {
  return (
    <div className="card-3d group rounded border border-slate-800/90 bg-[#0b0f17]/85 px-3.5 py-2.5 backdrop-blur-sm hover:border-cyan-500/40">
      <div className="flex items-center gap-1.5 text-slate-400">
        <Icon className="h-3.5 w-3.5 text-cyan-400 transition-transform duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110" />
        <span className="font-[var(--font-mono)] text-[10px] uppercase tracking-wider">{label}</span>
      </div>
      <div className="mt-1 font-[var(--font-hud)] text-base font-bold text-white">{value}</div>
    </div>
  );
}
