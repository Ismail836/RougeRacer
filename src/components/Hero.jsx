import { ArrowDown, ArrowDownRight, ArrowUpRight, Download, Flag, Gamepad2 } from 'lucide-react';

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-visual" aria-hidden="true">
        <img src="./assets/hero-car.jpg" alt="" fetchPriority="high" />
      </div>
      <div className="hero-track" aria-hidden="true" />
      <div className="site-wrap hero-content">
        <div className="hero-copy">
          <p className="eyebrow hero-enter"><Flag size={15} /> 3D combat racing</p>
          <h1 className="hero-title hero-enter">Rogue<br /><em>Racers</em></h1>
          <p className="hero-description hero-enter">
            Take the wheel of an armored racer. Outdrive AI opponents, break through barricades,
            and fight for first across four campaign stages.
          </p>
          <div className="hero-actions hero-enter">
            <a href="#downloads" className="race-button"><Download size={19} /> Download for Windows <ArrowUpRight size={17} /></a>
            <a href="#levels" className="race-link">Explore campaign <ArrowDownRight size={18} /></a>
          </div>
        </div>
        <a className="hero-scroll" href="#levels" aria-label="Scroll to campaign"><ArrowDown size={20} /></a>
      </div>
      <div className="hero-strip">
        <div className="site-wrap hero-strip-inner">
          <span><Flag size={17} /> 4 campaign stages</span>
          <span><Gamepad2 size={18} /> Offline single-player</span>
          <span><Download size={17} /> Free Windows build</span>
        </div>
      </div>
    </section>
  );
}
