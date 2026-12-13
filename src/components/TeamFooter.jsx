import { GraduationCap, Users } from 'lucide-react';
import { TEAM_MEMBERS } from '../data/gameData';
import Reveal from './Reveal';

export default function TeamFooter() {
  return (
    <footer id="team" className="site-secondary team-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="inline-flex items-center gap-2 font-[var(--font-mono)] text-xs font-semibold tracking-widest text-cyan-400 uppercase">
                <Users className="h-4 w-4" />
                Final Year Project (2023–2027)
              </div>
              <h2 className="mt-2 font-[var(--font-display)] text-2xl font-extrabold tracking-tight text-white uppercase sm:text-3xl">
                Development <span className="text-cyan-400">Team</span>
              </h2>
            </div>

            <div className="card-3d flex items-center gap-3 rounded border border-slate-800 bg-[#0b1019] px-4 py-2.5">
              <GraduationCap className="h-5 w-5 text-amber-400" />
              <div>
                <div className="font-[var(--font-mono)] text-[10px] uppercase tracking-wider text-slate-400">
                  Project Supervisor
                </div>
                <div className="font-[var(--font-hud)] text-sm font-bold text-white">
                  Dr. Muhammad Ibtisam Gul
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-3">
          {TEAM_MEMBERS.map((member, idx) => (
            <Reveal key={member.reg} delay={idx * 60}>
              <div className="card-3d h-full rounded-lg border border-slate-800 bg-[#0b1019]/90 p-5 hover:border-cyan-500/40">
                <div className="font-[var(--font-mono)] text-[11px] text-cyan-400">{member.reg}</div>
                <h3 className="mt-1 font-[var(--font-display)] text-lg font-bold text-white">{member.name}</h3>
                <div className="mt-0.5 font-[var(--font-hud)] text-sm font-semibold text-amber-300 uppercase">
                  {member.role}
                </div>
                <ul className="mt-4 space-y-1.5 border-t border-slate-800 pt-3 text-xs text-slate-400">
                  {member.modules.map((mod) => (
                    <li key={mod}>• {mod}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-8 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-3">
            <img
              src="./assets/rr-logo.jpg"
              alt="Rogue Racers"
              className="h-8 w-14 rounded border border-slate-800 object-cover"
            />
            <span className="font-[var(--font-mono)] text-xs text-slate-400">
              COMSATS University Islamabad, Abbottabad Campus — BS Software Engineering
            </span>
          </div>
          <span className="font-[var(--font-mono)] text-xs text-slate-500">
            Rogue Racers PC Edition • Unity 3D
          </span>
        </div>
      </div>
    </footer>
  );
}
