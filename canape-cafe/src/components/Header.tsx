import { useState } from 'react';
import logo from '../assets/logo.png';
import { CloseIcon, MenuIcon } from './icons';

const links = [
  { href: '#veranstaltungen', label: 'Veranstaltungen' },
  { href: '#essen', label: 'Essen & Trinken' },
  { href: '#cookie', label: 'Canapé Mobil' },
  { href: '#ueber', label: 'Über uns' },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a href="#top" aria-label="Canapé Café, zur Startseite">
          <img src={logo} alt="Canapé Café" className="site-header__logo" />
        </a>
        <button
          type="button"
          className="burger"
          aria-label={open ? 'Menü schließen' : 'Menü öffnen'}
          aria-expanded={open}
          aria-controls="hauptmenue"
          onClick={() => setOpen(!open)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
        <nav id="hauptmenue" aria-label="Hauptmenü" className={open ? 'mainnav open' : 'mainnav'}>
          {links.map((l) => (
            <a key={l.href} className="nl" href={l.href} onClick={close}>
              {l.label}
            </a>
          ))}
          <a className="btn btn--fill mainnav__cta" href="#kontakt" onClick={close}>
            Team / Kontakt
          </a>
        </nav>
      </div>
    </header>
  );
}
