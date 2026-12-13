import { useState } from 'react';
import {
  Download,
  Monitor,
  ShieldCheck,
  CheckCircle2,
  Clock,
  FolderArchive,
  Keyboard,
  PlayCircle,
} from 'lucide-react';
import { CONTROLS, SYSTEM_SPECS } from '../data/gameData';
import Reveal from './Reveal';

export default function DownloadsSection({ releaseConfig, downloadReady }) {
  const [downloadStarted, setDownloadStarted] = useState(false);

  const isAvailable = Boolean(downloadReady || releaseConfig?.available);
  const fileName = releaseConfig?.fileName || 'Rouge.Racer.rar';
  const exeName = releaseConfig?.exeName || 'ROGUE-RACERS.exe';
  const archiveExt = fileName.toLowerCase().endsWith('.rar') ? 'RAR' : 'ZIP';
  const fileSize = releaseConfig?.fileSize && releaseConfig.fileSize !== 'TBD' ? releaseConfig.fileSize : null;
  const version = releaseConfig?.version || '1.0.0';
  const releaseDate = releaseConfig?.releaseDate || '2026-12-13';
  const downloadUrl = releaseConfig?.downloadUrl || './downloads/RogueRacers_Win64_v1.0.zip';
  const isExternalUrl = /^https?:\/\//i.test(downloadUrl);
  const notes = releaseConfig?.releaseNotes || [
    'All 4 playable campaign levels (Time Race, Car Race, Car Combat, Final Race)',
    'Genetic Algorithm racing AI & Behavior Tree combat opponents',
    'Offline single-player progression & garage upgrade system',
  ];

  const handleDownloadFeedback = () => {
    setDownloadStarted(true);
    window.setTimeout(() => setDownloadStarted(false), 5000);
  };

  return (
    <section id="downloads" className="bg-carbon border-b border-slate-800/80 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-[var(--font-mono)] text-xs font-semibold tracking-widest text-cyan-400 uppercase">
              <Download className="h-4 w-4" />
              Free Offline PC Distribution
            </div>
            <h2 className="mt-2 font-[var(--font-display)] text-3xl font-extrabold tracking-tight text-white uppercase sm:text-4xl">
              Download <span className="text-cyan-400">Rogue Racers</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
              Download the free standalone Windows build as a compressed <code className="text-slate-200">.{archiveExt.toLowerCase()}</code> archive, extract it on your PC, and play offline — no launcher, account, or internet connection required.
            </p>
          </div>
        </Reveal>

        {/* Main Release Download Card + Quick Install Guide */}
        <div className="grid gap-6 lg:grid-cols-12">
          <Reveal delay={60} className="lg:col-span-7">
            <div className="card-3d flex h-full flex-col justify-between rounded-lg border border-cyan-500/35 bg-[#0b1019]/95 p-6 shadow-[0_0_40px_rgba(34,211,238,0.08)] sm:p-8">
              <div>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 items-center justify-center rounded border border-cyan-500/40 bg-cyan-500/10 text-cyan-300">
                      <Monitor className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-[var(--font-display)] text-xl font-bold text-white uppercase sm:text-2xl">
                        Windows 10 / 11 PC Build
                      </h3>
                      <p className="font-[var(--font-mono)] text-xs text-slate-400">
                        Portable .{archiveExt} Archive • 64-bit • v{version}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 rounded border px-3 py-1 font-[var(--font-mono)] text-xs ${
                      isAvailable
                        ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                        : 'border-amber-500/40 bg-amber-500/10 text-amber-300'
                    }`}
                  >
                    {isAvailable ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Clock className="h-3.5 w-3.5" />}
                    {isAvailable ? 'Ready to Download' : 'Build Coming Soon'}
                  </span>
                </div>

                <div className="mt-6 rounded border border-slate-800 bg-slate-950/70 p-4">
                  <div className="font-[var(--font-mono)] text-[11px] uppercase tracking-wider text-cyan-300">
                    Included in Release v{version}
                  </div>
                  <ul className="mt-3 space-y-2 text-xs text-slate-300">
                    {notes.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 border-t border-slate-800 pt-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="font-[var(--font-mono)] text-xs text-slate-400">
                    <div className="text-slate-200">{fileName}</div>
                    <div className="mt-0.5">
                      {fileSize ? `${fileSize} • ` : ''}Released {releaseDate} • Freeware
                    </div>
                  </div>

                  {isAvailable ? (
                    <a
                      href={downloadUrl}
                      download={isExternalUrl ? undefined : fileName}
                      target={isExternalUrl ? '_blank' : undefined}
                      rel={isExternalUrl ? 'noopener noreferrer' : undefined}
                      onClick={handleDownloadFeedback}
                      className="hud-chamfer btn-tactile btn-sheen inline-flex min-h-[48px] items-center gap-2.5 bg-cyan-400 px-7 py-3 font-[var(--font-hud)] text-sm font-extrabold tracking-wider text-slate-950 uppercase shadow-[0_0_25px_rgba(34,211,238,0.3)] hover:bg-cyan-300"
                    >
                      <Download className="h-4 w-4" />
                      Download Free (.{archiveExt})
                    </a>
                  ) : (
                    <span className="inline-flex min-h-[48px] items-center gap-2 rounded border border-slate-700 bg-slate-900 px-5 py-3 font-[var(--font-hud)] text-xs font-bold tracking-wider text-slate-400 uppercase">
                      Download Link Uploading Soon
                    </span>
                  )}
                </div>

                {downloadStarted && (
                  <div className="animate-toast-pop mt-4 flex items-center gap-2 rounded border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-300">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>Download started! Once finished, extract the .{archiveExt.toLowerCase()} archive and run {exeName}.</span>
                  </div>
                )}
              </div>
            </div>
          </Reveal>

          {/* 3-Step Local Install Guide */}
          <Reveal delay={120} className="lg:col-span-5">
            <div className="card-3d flex h-full flex-col justify-between rounded-lg border border-slate-800 bg-[#0b1019]/95 p-6 sm:p-7">
              <div>
                <div className="flex items-center gap-2 font-[var(--font-hud)] text-base font-bold tracking-wider text-amber-300 uppercase">
                  <FolderArchive className="h-4 w-4" />
                  How to Install &amp; Play Locally
                </div>
                <ol className="mt-5 space-y-4 text-xs leading-relaxed text-slate-300">
                  <li className="flex gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded border border-cyan-500/40 bg-cyan-500/10 font-[var(--font-mono)] text-xs font-bold text-cyan-300">
                      1
                    </span>
                    <div>
                      <div className="font-bold text-white">Download the Free .{archiveExt} Build</div>
                      <p className="mt-0.5 text-slate-400">
                        Click the download button to save <span className="font-[var(--font-mono)] text-slate-200">{fileName}</span> to your PC.
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded border border-cyan-500/40 bg-cyan-500/10 font-[var(--font-mono)] text-xs font-bold text-cyan-300">
                      2
                    </span>
                    <div>
                      <div className="font-bold text-white">Extract All Files</div>
                      <p className="mt-0.5 text-slate-400">
                        {archiveExt === 'RAR' ? (
                          <>
                            Extract <code className="text-slate-200">.rar</code> using <span className="text-slate-200">WinRAR, 7-Zip, or Windows 11 Extract All</span> into a folder.
                          </>
                        ) : (
                          <>
                            Right-click the <code className="text-slate-200">.zip</code> archive → <span className="text-slate-200">Extract All...</span> into any folder on your drive.
                          </>
                        )}
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded border border-cyan-500/40 bg-cyan-500/10 font-[var(--font-mono)] text-xs font-bold text-cyan-300">
                      3
                    </span>
                    <div>
                      <div className="font-bold text-white">Launch &amp; Play Offline</div>
                      <p className="mt-0.5 text-slate-400">
                        Run <span className="font-[var(--font-mono)] text-cyan-300">{exeName}</span>. If Windows SmartScreen appears, click{' '}
                        <span className="text-slate-200">More info → Run anyway</span>.
                      </p>
                    </div>
                  </li>
                </ol>
              </div>

              <div className="mt-6 flex items-center gap-2.5 rounded border border-slate-800 bg-slate-950/70 p-3.5 text-xs text-slate-300">
                <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>Standalone offline build — no DRM, no microtransactions, no internet needed.</span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* System Requirements */}
        <Reveal delay={160}>
          <div className="card-3d mt-6 grid gap-6 rounded-lg border border-slate-800 bg-[#0b1019]/95 p-6 sm:grid-cols-2">
            <div>
              <h4 className="font-[var(--font-hud)] text-sm font-bold tracking-wider text-slate-200 uppercase">
                Minimum PC Requirements
              </h4>
              <ul className="mt-3 space-y-2 text-xs text-slate-400">
                {SYSTEM_SPECS.minimum.map((line) => (
                  <li key={line} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-slate-500" />
                    {line}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-[var(--font-hud)] text-sm font-bold tracking-wider text-cyan-300 uppercase">
                Recommended PC Requirements
              </h4>
              <ul className="mt-3 space-y-2 text-xs text-slate-300">
                {SYSTEM_SPECS.recommended.map((line) => (
                  <li key={line} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        {/* Controls Reference Strip */}
        <Reveal delay={200}>
          <div id="controls" className="mt-6 rounded-lg border border-slate-800 bg-[#0b0f17]/90 p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-[var(--font-hud)] text-sm font-bold tracking-wider text-cyan-300 uppercase">
                <Keyboard className="h-4 w-4" />
                PC Vehicle &amp; Combat Controls
              </div>
              <div className="flex items-center gap-1.5 font-[var(--font-mono)] text-[11px] text-slate-400">
                <PlayCircle className="h-3.5 w-3.5 text-amber-400" />
                Keyboard + Mouse Required
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
              {CONTROLS.map((ctrl) => (
                <div
                  key={ctrl.key}
                  className="group rounded border border-slate-800 bg-slate-950/70 p-3.5 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-cyan-500/40"
                >
                  <div className="inline-block rounded border border-cyan-500/40 bg-cyan-500/10 px-2.5 py-0.5 font-[var(--font-mono)] text-[11px] font-semibold text-cyan-300 transition-transform duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-0.5 group-hover:scale-105">
                    {ctrl.key}
                  </div>
                  <div className="mt-2 font-[var(--font-hud)] text-sm font-bold text-white">{ctrl.action}</div>
                  <div className="mt-0.5 text-[11px] leading-snug text-slate-400">{ctrl.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
