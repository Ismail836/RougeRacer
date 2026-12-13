import { useEffect, useState } from 'react';
import { Shield, Wrench, Image as ImageIcon, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { VEHICLE_STATS, OUTCOME_SCREENS } from '../data/gameData';
import Reveal from './Reveal';

export default function GarageGallery() {
  const [upgradedView, setUpgradedView] = useState(true);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const lightbox = lightboxIndex !== null ? OUTCOME_SCREENS[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null) return;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % OUTCOME_SCREENS.length);
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + OUTCOME_SCREENS.length) % OUTCOME_SCREENS.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex]);

  return (
    <section id="garage" className="bg-tactical-grid border-b border-slate-800/80 bg-[#07090d] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-[var(--font-mono)] text-xs font-semibold tracking-widest text-cyan-400 uppercase">
              <Wrench className="h-4 w-4" />
              Vehicle Specs &amp; Interface Art
            </div>
            <h2 className="mt-2 font-[var(--font-display)] text-3xl font-extrabold tracking-tight text-white uppercase sm:text-4xl">
              Garage <span className="text-cyan-400">&amp; Armory</span>
            </h2>
          </div>
        </Reveal>

        {/* Vehicle Blueprint + Stats */}
        <Reveal delay={60}>
          <div className="card-3d grid gap-8 rounded-lg border border-slate-800 bg-[#0b1019]/95 p-6 lg:grid-cols-12 lg:p-8">
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded border border-slate-700/80 bg-black">
                <img
                  src="./assets/vehicle-blueprint.jpg"
                  alt="Rogue Racers 3D Combat Vehicle Turnaround"
                  className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.02]"
                />
              </div>
              <div className="mt-3 flex items-center justify-between font-[var(--font-mono)] text-xs text-slate-400">
                <span>CHASSIS: COMBAT INTERCEPTOR // DUAL ROOF TURRET</span>
                <span>SCRIPTABLEOBJECT DATA</span>
              </div>
            </div>

            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-[var(--font-display)] text-xl font-bold text-white uppercase">
                    Performance Matrix
                  </h3>
                  <button
                    type="button"
                    onClick={() => setUpgradedView((v) => !v)}
                    className="btn-tactile inline-flex min-h-[40px] cursor-pointer items-center rounded border border-cyan-500/40 bg-cyan-500/10 px-4 py-1.5 font-[var(--font-mono)] text-xs font-semibold text-cyan-300 hover:border-cyan-400 hover:bg-cyan-500/20"
                  >
                    {upgradedView ? 'Showing: Max Upgrades' : 'Showing: Stock Spec'}
                  </button>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  Earn race rewards to permanently upgrade speed, acceleration, hull durability, and weapon firepower in the Garage.
                </p>

                <div className="mt-6 space-y-4">
                  {VEHICLE_STATS.map((stat) => {
                    const val = upgradedView ? stat.upgraded : stat.base;
                    return (
                      <div key={stat.label}>
                        <div className="mb-1.5 flex items-center justify-between text-xs">
                          <span className="font-[var(--font-hud)] font-bold tracking-wider text-slate-200 uppercase">
                            {stat.label}
                          </span>
                          <span className="font-[var(--font-mono)] text-cyan-300">
                            {val}/100 ({stat.unit})
                          </span>
                        </div>
                        <div className="h-2.5 w-full overflow-hidden rounded bg-slate-900">
                          <div
                            className={`bar-spring h-full rounded ${
                              upgradedView
                                ? 'bg-gradient-to-r from-cyan-500 to-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.45)]'
                                : 'bg-gradient-to-r from-slate-500 to-slate-400'
                            }`}
                            style={{ width: `${val}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 rounded border border-slate-800 bg-slate-950/70 p-4">
                <div className="flex items-center gap-2 font-[var(--font-hud)] text-sm font-bold text-amber-300 uppercase">
                  <Shield className="h-4 w-4" />
                  Mounted Arsenal
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  360° mouse-tracked dual-barrel roof turret (<span className="font-[var(--font-mono)] text-cyan-300">CombatCarMouseGun</span>), demolition cannon for Level 1 barriers, and lock-on bumper rockets for vehicle takedowns.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Race Outcome Gallery */}
        <div className="mt-12">
          <Reveal>
            <div className="mb-5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-[var(--font-hud)] text-lg font-bold tracking-wider text-white uppercase">
                <ImageIcon className="h-5 w-5 text-cyan-400" />
                In-Game Outcome Screens
              </div>
              <span className="font-[var(--font-mono)] text-[11px] text-slate-400">
                Click any card to preview
              </span>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {OUTCOME_SCREENS.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 50}>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="btn-tactile card-3d group h-full w-full cursor-pointer overflow-hidden rounded-lg border border-slate-800 bg-[#0b1019] text-left hover:border-cyan-400/60"
                >
                  <div className="relative aspect-video overflow-hidden bg-black">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <span className={`inline-block rounded border px-2 py-0.5 font-[var(--font-mono)] text-[10px] font-semibold ${item.badgeColor}`}>
                      {item.badge}
                    </span>
                    <h4 className="mt-2 font-[var(--font-display)] text-base font-bold text-white uppercase">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">{item.description}</p>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal (Postel's Law: Esc + Arrow keys + Backdrop click; Fitts's Law: 44x44 controls) */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${lightbox.title} preview`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="animate-modal-enter relative w-full max-w-4xl overflow-hidden rounded-lg border border-slate-700 bg-[#0b1019] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3">
              <div>
                <h4 className="font-[var(--font-display)] text-lg font-bold text-white uppercase">{lightbox.title}</h4>
                <p className="font-[var(--font-mono)] text-xs text-slate-400">
                  {lightbox.subtitle} • {lightboxIndex + 1} / {OUTCOME_SCREENS.length} (Use ← / → or Esc)
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((prev) => (prev - 1 + OUTCOME_SCREENS.length) % OUTCOME_SCREENS.length)
                  }
                  className="btn-tactile inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded border border-slate-700 text-slate-300 hover:border-cyan-400/50 hover:bg-slate-800 hover:text-white"
                  aria-label="Previous screen"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIndex((prev) => (prev + 1) % OUTCOME_SCREENS.length)}
                  className="btn-tactile inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded border border-slate-700 text-slate-300 hover:border-cyan-400/50 hover:bg-slate-800 hover:text-white"
                  aria-label="Next screen"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  className="btn-tactile inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded border border-slate-700 text-slate-300 hover:border-rose-400/50 hover:bg-slate-800 hover:text-white"
                  aria-label="Close preview"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
            <img src={lightbox.image} alt={lightbox.title} className="w-full object-contain" />
          </div>
        </div>
      )}
    </section>
  );
}
