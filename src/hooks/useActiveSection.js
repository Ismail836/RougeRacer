import { useEffect, useState } from 'react';

const SECTION_IDS = ['levels', 'garage', 'ai-tech', 'downloads', 'controls', 'team'];

export function useActiveSection() {
  const [activeId, setActiveId] = useState('');
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    function updateActive() {
      setShowBackToTop(window.scrollY > 480);
      const current = SECTION_IDS.findLast((id) => document.getElementById(id)?.getBoundingClientRect().top <= 145);
      setActiveId(current ?? '');
    }

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive);
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, []);

  return { activeId, showBackToTop };
}
