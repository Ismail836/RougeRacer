import { useEffect, useState } from 'react';

const SECTION_IDS = ['downloads', 'controls', 'levels', 'ai-tech', 'garage', 'team'];

export function useActiveSection() {
  const [activeId, setActiveId] = useState('downloads');
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const updateActive = () => {
      const scrollY = window.scrollY;
      setShowBackToTop(scrollY > 480);

      const offset = scrollY + 140;
      let current = '';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= offset) {
          current = id;
        }
      }
      if (current) {
        setActiveId(current);
      } else if (scrollY < 320) {
        setActiveId('');
      }
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    return () => window.removeEventListener('scroll', updateActive);
  }, []);

  return { activeId, showBackToTop };
}
