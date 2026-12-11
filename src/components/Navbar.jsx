import { Download, Menu, X } from 'lucide-react';
import { useState } from 'react';

const NAV_LINKS = [
  { href: '#downloads', label: 'Download' },
  { href: '#controls', label: 'Controls' },
  { href: '#levels', label: 'Campaign' },
  { href: '#ai-tech', label: 'AI Core' },
  { href: '#garage', label: 'Armory' },
  { href: '#team', label: 'FYP Team' },
];

export default function Navbar({ downloadReady }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#07090d]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#top" className="group flex items-center gap-3">
          <div className="relative h-10 w-16 overflow-hidden rounded border border-cyan-500/30 bg-black">
            <img
              src="./assets/rr-logo.jpg"
              alt="Rogue Racers Logo"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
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

        <nav className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-[var(--font-hud)] text-sm font-semibold tracking-wider text-slate-300 uppercase transition-colors hover:text-cyan-400"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#downloads"
            className="hud-chamfer-sm inline-flex items-center gap-2 bg-cyan-400 px-4 py-2 font-[var(--font-hud)] text-xs font-extrabold tracking-wider text-slate-950 uppercase transition hover:bg-cyan-300"
          >
            <Download className="h-3.5 w-3.5" />
            Free Download
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded border border-slate-800 p-2 text-slate-300 md:hidden"
          aria-label="Toggle navigation"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-800 bg-[#090c12] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="font-[var(--font-hud)] text-base font-semibold tracking-wider text-slate-200 uppercase"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#downloads"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 bg-cyan-400 px-4 py-2.5 font-[var(--font-hud)] text-sm font-extrabold tracking-wider text-slate-950 uppercase"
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
