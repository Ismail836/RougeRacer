import { useState } from 'react';
import { ArrowUpRight, GraduationCap, Users } from 'lucide-react';
import { TEAM_MEMBERS } from '../data/gameData';
import Reveal from './Reveal';

function TeamMemberCard({ member }) {
  const [imgError, setImgError] = useState(false);
  const hasPortfolio = Boolean(member.portfolioUrl && member.portfolioUrl.trim());
  const Wrapper = hasPortfolio ? 'a' : 'div';
  const wrapperProps = hasPortfolio
    ? {
        href: member.portfolioUrl,
        target: '_blank',
        rel: 'noopener noreferrer',
        'aria-label': `Visit ${member.name}'s portfolio website`,
      }
    : {};

  return (
    <Wrapper
      {...wrapperProps}
      className={`card-3d group relative flex h-full flex-col overflow-hidden rounded-lg border border-slate-800 bg-[#0b1019]/95 p-6 hover:border-cyan-500/45 ${
        hasPortfolio ? 'btn-tactile cursor-pointer' : ''
      }`}
    >
      {/* Subtle top accent highlight */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-cyan-400/70 via-cyan-500/20 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100" />

      {/* Structured Portrait + Identity Header */}
      <div className="flex items-center gap-4">
        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-cyan-500/35 bg-slate-950 ring-2 ring-cyan-500/15 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-cyan-400 group-hover:ring-cyan-400/35">
          {!imgError && member.avatar ? (
            <img
              src={member.avatar}
              alt={member.name}
              loading="lazy"
              onError={() => setImgError(true)}
              className={`h-full w-full object-cover ${member.avatarPosition || 'object-top'} transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105`}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-800 to-slate-950 font-[var(--font-display)] text-lg font-bold text-cyan-300">
              {member.initials}
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="inline-block rounded border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 font-[var(--font-mono)] text-[10px] font-medium text-cyan-300">
            {member.reg}
          </div>
          <h3 className="mt-1.5 font-[var(--font-display)] text-base leading-snug font-bold text-white sm:text-lg">
            {member.name}
          </h3>
          <div className="mt-0.5 font-[var(--font-hud)] text-xs font-bold tracking-wider text-amber-300 uppercase sm:text-sm">
            {member.role}
          </div>
        </div>
      </div>

      {/* Contributions List */}
      <ul className="mt-5 flex-1 space-y-2 border-t border-slate-800/90 pt-4 text-xs leading-relaxed text-slate-300">
        {member.modules.map((mod) => (
          <li key={mod} className="flex items-start gap-2">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/80" />
            <span>{mod}</span>
          </li>
        ))}
      </ul>

      {hasPortfolio && (
        <div className="mt-4 flex items-center justify-end border-t border-slate-800/70 pt-3 font-[var(--font-mono)] text-[11px] font-semibold text-cyan-300">
          <span className="inline-flex items-center gap-1 transition-colors group-hover:text-cyan-200">
            View Portfolio
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      )}
    </Wrapper>
  );
}

export default function TeamFooter() {
  return (
    <footer id="team" className="bg-[#06080c] py-16">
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
              <TeamMemberCard member={member} />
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
              COMSATS University Islamabad, Abbottabad Campus — BS Computer Science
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
