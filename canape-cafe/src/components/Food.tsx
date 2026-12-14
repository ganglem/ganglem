import { useState } from 'react';
import kuchen from '../assets/kuchenvitrine.jpg';
import theke from '../assets/theke.jpg';
import { breakfast, drinks, lunchWeeks, smallDishes, toGo, type MenuItem } from '../data';
import { Eyebrow } from './Eyebrow';
import { ChevronLeftIcon, ChevronRightIcon } from './icons';

function PriceList({ items }: { items: MenuItem[] }) {
  return (
    <>
      {items.map((it) => (
        <div key={it.name} className="price-row">
          <span>{it.name}</span>
          <span className="price-row__price">{it.price}</span>
        </div>
      ))}
    </>
  );
}

function LunchMenu() {
  const [week, setWeek] = useState(0);
  const current = lunchWeeks[week];
  const atFirst = week === 0;
  const atLast = week === lunchWeeks.length - 1;

  return (
    <div className="lunch__menu">
      <h4 className="h4">Speisekarte für das Weststadthaus</h4>
      <p className="lunch__note">(kurzfristige Änderungen möglich)</p>
      <div className="week-switch">
        <button type="button" className="wk" aria-label="Vorherige Woche" disabled={atFirst} onClick={() => setWeek(week - 1)}>
          <ChevronLeftIcon />
        </button>
        <span aria-live="polite" className="week-switch__label">{current.label}</span>
        <button type="button" className="wk" aria-label="Nächste Woche" disabled={atLast} onClick={() => setWeek(week + 1)}>
          <ChevronRightIcon />
        </button>
      </div>
      {current.days.map((d) => (
        <div key={d.date} className="lunch__day">
          <span className="lunch__date">{d.date}</span>
          <span>{d.dish}</span>
        </div>
      ))}
    </div>
  );
}

export function Food() {
  return (
    <>
      <section id="essen" className="photo-section">
        <img src={theke} alt="" className="photo-section__bg" />
        <div aria-hidden="true" className="photo-section__shade photo-section__shade--light" />
        <div className="container photo-section__inner food-intro">
          <Eyebrow tone="pink">Essen &amp; Trinken</Eyebrow>
          <h2 className="h2 h2--xl">Fair und nachhaltig</h2>
          <p className="text-lg food-intro__text">
            Alle unsere Speisen sind vegetarisch, hausgemacht und so günstig, dass keiner aufgrund seiner prekären
            finanziellen Situation ausgeschlossen ist. Damit wir dies weiterhin leisten können, sind wir natürlich
            dankbar dafür, wenn Gäste (quasi als Spende) mehr bezahlen als die Mindestpreise ;-)
          </p>
        </div>
      </section>

      <section className="menu-section">
        <div className="container menu-section__inner">
          <div className="menu-cafe">
            <div className="menu-cafe__head">
              <h3 className="h3 h3--lg h3--berry">Im Canapé Café</h3>
              <span className="menu-cafe__where">Söflinger Straße 158 · Di – Fr 10 – 18 Uhr</span>
            </div>
            <div className="menu-grid">
              <div className="menu-card">
                <h4 className="h4">
                  Frühstück <span className="h4__aside">(bis 11:30 Uhr)</span>
                </h4>
                <PriceList items={breakfast} />
                <h4 className="h4 menu-card__sub">Kleine Speisen</h4>
                <PriceList items={smallDishes} />
                <h4 className="h4 menu-card__sub">To Go</h4>
                <PriceList items={toGo} />
                <p className="small muted">(pro Person max. 1 Stück und nur nach voriger Bewirtung im Café)</p>
              </div>
              <div className="menu-card">
                <h4 className="h4">
                  Getränke <span className="h4__aside">Fairtrade-Kaffee von Seeberger</span>
                </h4>
                <PriceList items={drinks} />
                <p className="menu-card__warn">Kein Alkohol!</p>
              </div>
              <div className="cake">
                <div aria-hidden="true" className="cake__blob" />
                <img src={kuchen} alt="Kuchenvitrine mit hausgemachten Kuchen" />
              </div>
            </div>
          </div>

          <div className="lunch">
            <div className="lunch__intro">
              <div className="lunch__head">
                <h3 className="h3 h3--lg">Im Weststadthaus</h3>
                <span className="bold">Mittagessen ab 11:30 Uhr · [ADRESSE WESTSTADTHAUS]</span>
              </div>
              <p>Dort gibt es täglich wechselndes vegetarisches Tagesessen (oft mit kleinem Salat) für</p>
              <span className="lunch__price">3,50 €</span>
            </div>
            <LunchMenu />
          </div>
        </div>
      </section>
    </>
  );
}
