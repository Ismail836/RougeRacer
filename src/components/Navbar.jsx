import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const NAV_LINKS = [
  { id: 'levels', label: 'Campaign' },
  { id: 'garage', label: 'Garage' },
  { id: 'ai-tech', label: 'AI Systems' },
  { id: 'controls', label: 'Controls' },
  { id: 'team', label: 'Team' },
];

export default function Navbar({ activeId }) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  return (
    <header className="site-header">
      <div className="site-wrap header-inner">
        <a className="wordmark" href="#top" onClick={() => setOpen(false)} aria-label="Rogue Racers home">
          <span className="race-mark" aria-hidden="true"><i /><i /><i /></span>
          <span>Rogue <em>Racers</em></span>
        </a>
        <nav id="primary-navigation" className={`site-nav ${open ? 'is-open' : ''}`} aria-label="Primary navigation">
          {NAV_LINKS.map(({ id, label }) => (
            <a key={id} href={`#${id}`} aria-current={activeId === id ? 'location' : undefined} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a href="#downloads" className="race-button mobile-download" onClick={() => setOpen(false)}>
            Get the game <ArrowUpRight size={17} />
          </a>
        </nav>
        <a href="#downloads" className="race-button header-download">Get the game <ArrowUpRight size={17} /></a>
        <button
          ref={toggleRef}
          type="button"
          className="icon-button menu-button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          aria-controls="primary-navigation"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
