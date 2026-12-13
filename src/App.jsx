import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import DownloadsSection from './components/DownloadsSection';
import LevelsSection from './components/LevelsSection';
import AISection from './components/AISection';
import GarageGallery from './components/GarageGallery';
import TeamFooter from './components/TeamFooter';
import { useActiveSection } from './hooks/useActiveSection';

export default function App() {
  const [releaseConfig, setReleaseConfig] = useState(null);
  const [downloadReady, setDownloadReady] = useState(false);
  const { activeId, showBackToTop } = useActiveSection();

  useEffect(() => {
    let active = true;

    async function inspectRelease() {
      try {
        const res = await fetch('./release-config.json', { cache: 'no-store' });
        if (!res.ok) return;
        const cfg = await res.json();
        if (!active) return;
        setReleaseConfig(cfg);

        if (cfg?.available && cfg?.downloadUrl) {
          setDownloadReady(true);
        } else if (cfg?.downloadUrl && cfg.downloadUrl.startsWith('./')) {
          const dlRes = await fetch(cfg.downloadUrl, { method: 'HEAD', cache: 'no-store' });
          const dlType = dlRes.headers.get('content-type') || '';
          if (active && dlRes.ok && !dlType.includes('text/html')) {
            setDownloadReady(true);
          }
        }
      } catch {
        if (active) setDownloadReady(false);
      }
    }

    inspectRelease();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#07090d] text-slate-100">
      <Navbar downloadReady={downloadReady} activeId={activeId} />
      <main>
        <Hero />
        <DownloadsSection releaseConfig={releaseConfig} downloadReady={downloadReady} />
        <LevelsSection />
        <AISection />
        <GarageGallery />
      </main>
      <TeamFooter />

      {showBackToTop && (
        <a
          href="#top"
          aria-label="Back to top"
          className="btn-tactile animate-toast-pop fixed right-5 bottom-5 z-40 inline-flex min-h-[46px] min-w-[46px] items-center justify-center rounded-full border border-cyan-400/50 bg-[#0b1019]/90 text-cyan-300 shadow-[0_10px_30px_rgba(0,0,0,0.7)] backdrop-blur-md hover:border-cyan-300 hover:bg-cyan-400 hover:text-slate-950"
        >
          <ArrowUp className="h-5 w-5" />
        </a>
      )}
    </div>
  );
}
