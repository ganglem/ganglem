import { useState } from 'react';
import logo from '../assets/logo.png';
import { DatenschutzText } from './DatenschutzText';
import { ChevronDownIcon, GlobeIcon, MailIcon, MobileIcon, PhoneIcon, PinIcon } from './icons';

type Legal = '' | 'impressum' | 'datenschutz';

export function Footer() {
  const [legal, setLegal] = useState<Legal>('');
  const toggle = (which: Legal) => setLegal(legal === which ? '' : which);
  const imp = legal === 'impressum';
  const ds = legal === 'datenschutz';

  return (
    <footer id="impressum" className="footer">
      <div className="container footer__inner">
        <div className="footer__bar">
          <div className="footer__brand">
            <img src={logo} alt="Canapé Café" className="footer__logo" />
            <span>Ein Café der AG West e.V.</span>
          </div>
          <div className="footer__links">
            <button type="button" className="flink" aria-expanded={imp} aria-controls="impressum-text" onClick={() => toggle('impressum')}>
              Impressum
              <ChevronDownIcon className={imp ? 'chev is-open' : 'chev'} />
            </button>
            <button type="button" className="flink" aria-expanded={ds} aria-controls="datenschutz-text" onClick={() => toggle('datenschutz')}>
              Datenschutzerklärung
              <ChevronDownIcon className={ds ? 'chev is-open' : 'chev'} />
            </button>
          </div>
        </div>

        {imp && (
          <div id="impressum-text" className="legal legal--grid">
            <div className="legal__col">
              <h2 className="legal__title">Impressum</h2>
              <div className="legal__col">
                <div className="icon-line icon-line--sm">
                  <PinIcon size={18} className="icon-line__icon" />
                  <span>Canapé Café<br />Söflinger Straße 158, 89077 Ulm</span>
                </div>
                <div className="icon-line icon-line--sm">
                  <PhoneIcon size={18} className="icon-line__icon" />
                  <span>Telefon: <a href="tel:+4973160268720">(0731) 60 26 87 20</a> (mit Anrufbeantworter)</span>
                </div>
                <div className="icon-line icon-line--sm">
                  <MobileIcon size={18} className="icon-line__icon" />
                  <span>Mobil: <a href="tel:+4917656814630">0176 56 81 46 30</a></span>
                </div>
                <div className="icon-line icon-line--sm">
                  <MailIcon size={18} className="icon-line__icon" />
                  <span>E-Mail: <a className="pink-link" href="mailto:m.gmeiner@agwest.de">m.gmeiner@agwest.de</a></span>
                </div>
                <div className="icon-line icon-line--sm">
                  <GlobeIcon size={18} className="icon-line__icon" />
                  <span>Internet: www.canapecafe.de</span>
                </div>
              </div>
              <p className="ds-source">[Vertretungsberechtigte (Vorstand), Registergericht und Vereinsregisternummer ergänzen]</p>
            </div>
            <div className="legal__col">
              <h2 className="legal__title">Haftungshinweis</h2>
              <p>
                Trotz sorgfältiger inhaltlicher Kontrolle übernehmen wir keine Haftung für die Inhalte externer Links.
                Für den Inhalt der verlinkten Seiten sind ausschließlich deren Betreiber verantwortlich.
              </p>
              <button type="button" className="flink flink--underline" onClick={() => setLegal('datenschutz')}>
                Datenschutzerklärung
              </button>
            </div>
          </div>
        )}

        {ds && (
          <div id="datenschutz" className="legal">
            <h2 className="legal__title">Datenschutzerklärung</h2>
            <div id="datenschutz-text" className="legal__scroll">
              <DatenschutzText />
            </div>
          </div>
        )}
      </div>
    </footer>
  );
}
