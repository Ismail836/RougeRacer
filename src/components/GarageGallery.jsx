import { useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Images, Shield, Wrench, X } from 'lucide-react';
import { VEHICLES, OUTCOME_SCREENS } from '../data/gameData';
import Reveal from './Reveal';

export default function GarageGallery() {
  const [carIndex, setCarIndex] = useState(0);
  const [upgradedView, setUpgradedView] = useState(true);
  const [screenIndex, setScreenIndex] = useState(0);
  const dialogRef = useRef(null);
  const dragStart = useRef(null);
  const activeCar = VEHICLES[carIndex];
  const screen = OUTCOME_SCREENS[screenIndex];

  function stepCar(direction) {
    setCarIndex((index) => (index + direction + VEHICLES.length) % VEHICLES.length);
  }

  function stepScreen(direction) {
    setScreenIndex((index) => (index + direction + OUTCOME_SCREENS.length) % OUTCOME_SCREENS.length);
  }

  function handleSwipe(event) {
    const start = dragStart.current;
    dragStart.current = null;
    if (start?.id !== event.pointerId) return;
    const delta = event.clientX - start.x;
    if (Math.abs(delta) > 40) stepCar(delta < 0 ? 1 : -1);
  }

  return (
    <section id="garage" className="race-section garage">
      <div className="site-wrap">
        <Reveal className="section-heading">
          <p className="eyebrow"><Wrench size={15} /> Garage</p>
          <h2>Choose your <em>vehicle</em></h2>
          <p>Browse four combat vehicles and compare stock performance with max upgrades.</p>
        </Reveal>

        <Reveal className="garage-layout" delay={80}>
          <div className="garage-showcase">
            <div
              className="garage-image"
              onPointerDown={(event) => {
                if (event.target.closest('button')) return;
                dragStart.current = { id: event.pointerId, x: event.clientX };
                event.currentTarget.setPointerCapture(event.pointerId);
              }}
              onPointerUp={handleSwipe}
              onPointerCancel={() => { dragStart.current = null; }}
            >
              <img key={activeCar.id} src={activeCar.image} alt={activeCar.name} loading="lazy" draggable={false} />
              <div className="vehicle-photo-label"><span>{activeCar.classTag}</span><strong>{activeCar.shortName}</strong></div>
              <div className="garage-arrows">
                <button type="button" className="icon-button" onClick={() => stepCar(-1)} aria-label="Previous vehicle"><ChevronLeft size={20} /></button>
                <button type="button" className="icon-button" onClick={() => stepCar(1)} aria-label="Next vehicle"><ChevronRight size={20} /></button>
              </div>
            </div>
            <div className="vehicle-picker" role="group" aria-label="Choose a vehicle">
              {VEHICLES.map((car, index) => (
                <button key={car.id} type="button" aria-pressed={carIndex === index} onClick={() => setCarIndex(index)}>{car.shortName}</button>
              ))}
            </div>
            <p className="chassis-label">{activeCar.chassisCode}</p>
          </div>

          <div className="garage-specs">
            <h3 aria-live="polite">{activeCar.name}</h3>
            <div className="spec-switch" role="group" aria-label="Vehicle upgrades">
              <button type="button" aria-pressed={!upgradedView} onClick={() => setUpgradedView(false)}>Stock</button>
              <button type="button" aria-pressed={upgradedView} onClick={() => setUpgradedView(true)}>Max upgrades</button>
            </div>
            <dl className="vehicle-stats">
              {activeCar.stats.map((stat) => {
                const value = upgradedView ? stat.upgraded : stat.base;
                return (
                  <div key={stat.label}>
                    <dt>{stat.label}</dt>
                    <dd>{value}/100 <span>({stat.unit})</span></dd>
                    <dd className="stat-track" aria-hidden="true"><div style={{ width: `${value}%` }} /></dd>
                  </div>
                );
              })}
            </dl>
            <div className="vehicle-arsenal">
              <h4><Shield size={16} /> Mounted arsenal</h4>
              <p>{activeCar.arsenal}</p>
            </div>
          </div>
        </Reveal>

        <Reveal className="outcome-heading"><h3><Images size={21} /> In-game outcomes</h3></Reveal>
        <div className="outcome-grid">
          {OUTCOME_SCREENS.map((item, index) => (
            <Reveal key={item.id} delay={index * 55}>
              <button type="button" className="outcome-card" aria-haspopup="dialog" onClick={() => {
                setScreenIndex(index);
                dialogRef.current.showModal();
              }}>
                <img src={item.image} alt="" loading="lazy" />
                <span><strong>{item.title}</strong><ArrowUpRight size={18} /></span>
                <small>{item.description}</small>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="outcome-dialog"
        aria-labelledby="outcome-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault();
            stepScreen(event.key === 'ArrowLeft' ? -1 : 1);
          }
        }}
      >
        <div className="dialog-content">
          <div className="dialog-header">
            <div aria-live="polite"><h4 id="outcome-title">{screen.title}</h4><p>{screen.subtitle} · {screenIndex + 1} / {OUTCOME_SCREENS.length}</p></div>
            <div className="dialog-buttons">
              <button type="button" className="icon-button" onClick={() => stepScreen(-1)} aria-label="Previous screen"><ChevronLeft size={19} /></button>
              <button type="button" className="icon-button" onClick={() => stepScreen(1)} aria-label="Next screen"><ChevronRight size={19} /></button>
              <button type="button" className="icon-button" onClick={() => dialogRef.current.close()} aria-label="Close preview" autoFocus><X size={19} /></button>
            </div>
          </div>
          <img key={screen.id} src={screen.image} alt={screen.title} loading="lazy" />
        </div>
      </dialog>
    </section>
  );
}
