import fassade from '../assets/fassade.jpg';
import { Eyebrow } from './Eyebrow';
import { ClockIcon, MailIcon, MobileIcon, PhoneIcon, PinIcon } from './icons';

export function Contact() {
  return (
    <section id="kontakt" className="photo-section">
      <img src={fassade} alt="" className="photo-section__bg" />
      <div aria-hidden="true" className="photo-section__shade" />
      <div className="container photo-section__inner contact">
        <div className="contact__info">
          <Eyebrow tone="pink">Team / Kontakt</Eyebrow>
          <h2 className="h2 h2--xl">Kommen Sie vorbei</h2>
          <div className="contact__list">
            <div className="icon-line icon-line--address">
              <PinIcon size={22} className="icon-line__icon" />
              <span>Canapé Café<br />Söflinger Straße 158<br />89077 Ulm</span>
            </div>
            <div className="icon-line">
              <PhoneIcon className="icon-line__icon" />
              <span>Tel. <a href="tel:+4973160268721">0731 60 26 87 21</a></span>
            </div>
            <div className="icon-line">
              <MobileIcon className="icon-line__icon" />
              <span>Mobil <a href="tel:+4917656814630">0176 56 81 46 30</a></span>
            </div>
            <div className="icon-line">
              <MailIcon className="icon-line__icon" />
              <span>
                <a href="mailto:cafecanape@agwest.de">cafecanape@agwest.de</a>
                <br />
                <a href="mailto:m.gmeiner@agwest.de">m.gmeiner@agwest.de</a> ·{' '}
                <a href="mailto:c.suter@agwest.de">c.suter@agwest.de</a>
              </span>
            </div>
          </div>
        </div>
        <div className="card hours">
          <h3 className="h3 h3--berry hours__title">
            <ClockIcon size={26} />
            Öffnungszeiten
          </h3>
          <p>
            <span className="bold">Dienstag bis Freitag</span>
            <br />
            10:00 bis 18:00 Uhr
          </p>
          <p className="muted">
            Samstag sowie Sonn- und Feiertag geschlossen <br />
            (außer bei speziellen Veranstaltungen)
          </p>
        </div>
      </div>
    </section>
  );
}
