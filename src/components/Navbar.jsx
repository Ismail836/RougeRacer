import { Download, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const NAV_LINKS = [
  { id: 'downloads', href: '#downloads', label: 'Download' },
  { id: 'controls', href: '#controls', label: 'Controls' },
  { id: 'levels', href: '#levels', label: 'Campaign' },
  { id: 'ai-tech', href: '#ai-tech', label: 'AI Core' },
  { id: 'garage', href: '#garage', label: 'Armory' },
  { id: 'team', href: '#team', label: 'FYP Team' },
];

export default function Navbar({ downloadReady, activeId }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#07090d]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex min-h-[44px] items-center gap-3 rounded pr-2 transition-transform duration-200 active:scale-[0.98]"
        >
          <div className="relative h-10 w-16 overflow-hidden rounded border border-cyan-500/30 bg-black">
            <img
              src="./assets/rr-logo.jpg"
              alt="Rogue Racers Logo"
              className="h-full w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-105"
            />
          </div>
          <div>
            <div className="font-[var(--font-display)] text-base font-extrabold tracking-wider text-white sm:text-lg">
              ROGUE <span className="text-cyan-400">RACERS</span>
            </div>
            <div className="font-[var(--font-mono)] text-[10px] tracking-widest text-slate-400 uppercase">
              {downloadReady ? 'Free Windows PC Build' : '3D AI Combat Racing'}
            </div>
          </div>
        </a>

        <nav className="hidden items-center gap-1.5 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative flex min-h-[44px] items-center px-3 font-[var(--font-hud)] text-sm font-semibold tracking-wider uppercase transition-colors duration-200 ${
                  isActive ? 'text-cyan-400' : 'text-slate-300 hover:text-cyan-300'
                }`}
              >
                {item.label}
                <span
                  className={`absolute right-3 bottom-1.5 left-3 h-0.5 rounded-full bg-cyan-400 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#downloads"
            className="hud-chamfer-sm btn-tactile btn-sheen inline-flex min-h-[44px] items-center gap-2 bg-cyan-400 px-5 py-2.5 font-[var(--font-hud)] text-xs font-extrabold tracking-wider text-slate-950 uppercase shadow-[0_0_20px_rgba(34,211,238,0.25)] hover:bg-cyan-300"
          >
            <Download className="h-4 w-4" />
            Free Download
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="btn-tactile inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded border border-slate-800 p-2 text-slate-300 hover:border-slate-600 md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="animate-panel-enter border-t border-slate-800 bg-[#090c12] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`flex min-h-[44px] items-center rounded px-3 font-[var(--font-hud)] text-base font-semibold tracking-wider uppercase transition-colors ${
                    isActive ? 'bg-cyan-500/10 text-cyan-300' : 'text-slate-200 hover:bg-slate-900'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="#downloads"
              onClick={() => setOpen(false)}
              className="btn-tactile mt-2 inline-flex min-h-[48px] items-center justify-center gap-2 bg-cyan-400 px-4 py-3 font-[var(--font-hud)] text-sm font-extrabold tracking-wider text-slate-950 uppercase"
            >
              <Download className="h-4 w-4" />
              Download Free (.ZIP)
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
