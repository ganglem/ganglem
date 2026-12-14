import { useState } from 'react';
import konzert from '../assets/konzert.jpg';
import { events, sundays } from '../data';
import { Button } from './Button';
import { Eyebrow } from './Eyebrow';

export function Events() {
  const [showAll, setShowAll] = useState(false);
  const shown = showAll ? events : events.slice(0, 3);

  return (
    <>
      <section id="veranstaltungen" className="photo-section">
        <img src={konzert} alt="" className="photo-section__bg photo-section__bg--events" />
        <div aria-hidden="true" className="photo-section__shade" />
        <div className="container photo-section__inner events">
          <div className="events__intro">
            <Eyebrow tone="pink">Veranstaltungen</Eyebrow>
            <h2 className="h2 h2--xl">Kultur und Programm</h2>
            <p className="text-lg">
              Wir bieten neben dem Cafébetrieb auch ein kulturelles Programm für ein breites Publikum. Der
              Mittwochabend ist reserviert für die „Canapé Kultur“, eine bunte Mischung aus Kunst, Musik, Literatur,
              Kabarett, Vorträgen und Informationsveranstaltungen. Alle Künstler treten kostenfrei zugunsten des
              Canapé Cafés auf.
            </p>
          </div>
          <div className="card events__card">
            <h3 className="h3 h3--berry events__card-title">Termine</h3>
            {shown.map((ev) => (
              <div key={ev.day + ev.month} className="event">
                <div className="event__date">
                  <span className="event__day">{ev.day}</span>
                  <span className="event__month">{ev.month}</span>
                </div>
                <div className="event__body">
                  <span className="event__meta">{ev.meta}</span>
                  <span className="event__title">{ev.title}</span>
                  {ev.desc && <span className="event__desc">{ev.desc}</span>}
                </div>
              </div>
            ))}
            <Button
              variant="outline"
              className="events__toggle"
              aria-expanded={showAll}
              onClick={() => setShowAll(!showAll)}
            >
              {showAll ? 'Weniger anzeigen' : 'Alle Veranstaltungen anzeigen'}
            </Button>
          </div>
        </div>
      </section>

      <section aria-label="Sonntagscafé und Ferien" className="container sunday">
        <div className="sunday__card">
          <h3 className="h3 h3--forest">Sonntagscafé</h3>
          <p className="semibold">Die Termine: (jeweils von 14 bis 17 Uhr)</p>
          <div className="chips">
            {sundays.map((d) => (
              <span key={d} className="chip">{d}</span>
            ))}
          </div>
        </div>
        <div className="holiday">
          <span className="holiday__label">Wir machen Ferien</span>
          <span className="holiday__title">Weihnachtsferien</span>
          <span className="holiday__dates">21.12.2026 bis 09.01.2027</span>
        </div>
      </section>
    </>
  );
}
