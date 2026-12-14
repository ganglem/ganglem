import { useEffect, useRef, useState } from 'react';
import { slides } from '../data';
import { ChevronLeftIcon, ChevronRightIcon } from './icons';

const INTERVAL_MS = 6000;

/** „Aktuelles“: wechselt alle 6 s, bis jemand selbst blättert. */
export function News() {
  const [index, setIndex] = useState(0);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    timer.current = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), INTERVAL_MS);
    return () => window.clearInterval(timer.current);
  }, []);

  const go = (i: number) => {
    window.clearInterval(timer.current);
    setIndex((i + slides.length) % slides.length);
  };
  const s = slides[index];

  return (
    <section id="aktuelles" aria-label="Aktuelles" className="news">
      <div className="container news__inner">
        <h2 className="news__heading">Aktuelles</h2>
        <div aria-live="polite" className="news__slide">
          <div className="news__slide-body">
            <span className="news__label">{s.label}</span>
            <span className="news__title">{s.title}</span>
            {s.desc && <span className="news__desc">{s.desc}</span>}
          </div>
        </div>
        <div className="news__controls">
          <button type="button" className="ctl ctl--arrow" aria-label="Vorherige Meldung" onClick={() => go(index - 1)}>
            <ChevronLeftIcon />
          </button>
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              className={i === index ? 'ctl ctl--dot is-active' : 'ctl ctl--dot'}
              aria-label={`Meldung ${i + 1} anzeigen`}
              aria-current={i === index}
              onClick={() => go(i)}
            />
          ))}
          <button type="button" className="ctl ctl--arrow" aria-label="Nächste Meldung" onClick={() => go(index + 1)}>
            <ChevronRightIcon />
          </button>
        </div>
      </div>
    </section>
  );
}
