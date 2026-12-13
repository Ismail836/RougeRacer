import { useState } from 'react';
import { ArrowUpRight, ChevronRight, CloudRain, Crosshair, Flag, Flame, Lock, Mountain, Trees } from 'lucide-react';
import { LEVELS } from '../data/gameData';
import Reveal from './Reveal';

const LEVEL_ICONS = [Mountain, Trees, Flame, CloudRain];

export default function LevelsSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const active = LEVELS[selectedIndex];
  const ActiveIcon = LEVEL_ICONS[selectedIndex];

  function handleTabKey(event, index) {
    const last = LEVELS.length - 1;
    const destinations = {
      ArrowLeft: (index + last) % LEVELS.length,
      ArrowUp: (index + last) % LEVELS.length,
      ArrowRight: (index + 1) % LEVELS.length,
      ArrowDown: (index + 1) % LEVELS.length,
      Home: 0,
      End: last,
    };
    const next = destinations[event.key];
    if (typeof next !== 'number') return;
    event.preventDefault();
    setSelectedIndex(next);
    document.getElementById(`stage-tab-${LEVELS[next].id}`)?.focus();
  }

  return (
    <section id="levels" className="race-section campaign">
      <div className="site-wrap">
        <Reveal className="section-heading">
          <p className="eyebrow"><Flag size={15} /> Campaign</p>
          <h2>Four campaign <em>stages</em></h2>
          <p>From timed demolition runs to high-speed combat, clear each stage to unlock the next.</p>
        </Reveal>

        <Reveal delay={80} className="campaign-layout">
          <div className="stage-list" role="tablist" aria-label="Campaign stages">
            {LEVELS.map((level, index) => (
              <button
                key={level.id}
                id={`stage-tab-${level.id}`}
                type="button"
                role="tab"
                aria-selected={index === selectedIndex}
                aria-controls="stage-panel"
                tabIndex={index === selectedIndex ? 0 : -1}
                onClick={() => setSelectedIndex(index)}
                onKeyDown={(event) => handleTabKey(event, index)}
              >
                <span className="stage-number">{String(level.id).padStart(2, '0')}</span>
                <span><strong>{level.name}</strong><small>{level.terrain}</small></span>
                <ChevronRight size={20} className="stage-chevron" />
              </button>
            ))}
          </div>

          <div id="stage-panel" role="tabpanel" aria-labelledby={`stage-tab-${active.id}`} className="stage-panel" tabIndex={0}>
            <div key={active.id} className="stage-detail animate-panel-enter">
              <ActiveIcon className="stage-art" aria-hidden="true" strokeWidth={0.85} />
              <div className="stage-meta"><span>{active.weather}</span><span>{active.difficulty}</span></div>
              <h3>{active.name}</h3>
              <p>{active.objective}</p>
              <ul>
                {active.details.map((detail) => <li key={detail}><ArrowUpRight size={15} />{detail}</li>)}
              </ul>
              <div className="stage-facts">
                <span><Crosshair size={17} />{active.weaponFocus}</span>
                <span><Lock size={16} />{active.unlockRule}</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
