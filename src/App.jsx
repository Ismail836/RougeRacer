import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import DownloadsSection from './components/DownloadsSection';
import LevelsSection from './components/LevelsSection';
import AISection from './components/AISection';
import GarageGallery from './components/GarageGallery';
import TeamFooter from './components/TeamFooter';

export default function App() {
  const [releaseConfig, setReleaseConfig] = useState(null);
  const [downloadReady, setDownloadReady] = useState(false);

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
      <Navbar downloadReady={downloadReady} />
      <main>
        <Hero />
        <DownloadsSection releaseConfig={releaseConfig} downloadReady={downloadReady} />
        <LevelsSection />
        <AISection />
        <GarageGallery />
      </main>
      <TeamFooter />
    </div>
  );
}
