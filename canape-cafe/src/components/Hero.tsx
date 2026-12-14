import gastraum from '../assets/gastraum.jpg';
import { ButtonLink } from './Button';
import { ClockIcon, Flower } from './icons';

const facts = [
  { value: 'seit 2011', label: 'in der Weststadt' },
  { value: 'vegetarisch', label: 'und hausgemacht' },
  { value: 'ab 0,50 €', label: 'für eine Tasse Kaffee' },
];

export function Hero() {
  return (
    <section id="top" className="container hero">
      <div className="hero-text">
        <h1 className="hero__title">
          … und der Mensch <span className="hero__accent">blüht</span> auf!
        </h1>
        <p className="hero__lead">
          Ein Ort für persönliche Begegnungen und Gespräche zwischen Menschen verschiedenster Lebenswelten.
        </p>
        <div className="btn-row">
          <ButtonLink href="#essen" size="lg">Essen &amp; Trinken</ButtonLink>
          <ButtonLink href="#veranstaltungen" variant="outline" size="lg">Veranstaltungen</ButtonLink>
        </div>
        <div className="hero__facts">
          {facts.map((f) => (
            <div key={f.value} className="hero__fact">
              <span className="hero__fact-value">{f.value}</span>
              <span className="hero__fact-label">{f.label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="hero-pic">
        <div aria-hidden="true" className="hero-pic__blob" />
        <Flower className="hero-pic__flower" />
        <img
          src={gastraum}
          alt="Gastraum des Canapé Café mit rundem Tisch und großen Fenstern"
          className="hero-pic__img"
        />
        <div className="hero-badge">
          <ClockIcon size={40} className="hero-badge__icon" />
          <div className="hero-badge__text">
            <span className="hero-badge__label">Öffnungszeiten</span>
            <span className="hero-badge__value">Di – Fr, 10 – 18 Uhr</span>
          </div>
        </div>
      </div>
    </section>
  );
}
