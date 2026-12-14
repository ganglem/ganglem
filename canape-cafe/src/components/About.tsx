import klavier from '../assets/gastraum-klavier.jpg';
import sitzbank from '../assets/sitzbank.jpg';
import { Eyebrow } from './Eyebrow';

export function About() {
  return (
    <section id="ueber" className="container ueber">
      <div className="ueber-text">
        <Eyebrow>Über uns</Eyebrow>
        <h2 className="h2 h2--berry">Treffpunkt Canapé</h2>
        <p className="ueber__lead">
          Ein Ort für persönliche Begegnungen und Gespräche zwischen Menschen verschiedenster Lebenswelten
        </p>
        <p>
          Mit dem Canapé Café haben wir in der Mitte der Weststadt einen Platz geschaffen, dessen freundliche
          Atmosphäre sich längst in der ganzen Stadt herumgesprochen hat. Träger des Cafés ist die AG West e.V., ein
          gemeinnütziger Verein für Jugendhilfe und soziale Arbeit. Betrieben wird das Canapé von zahlreichen
          ehrenamtlichen Helfern und Helferinnen, die dort mit viel Engagement kochen, backen, an der Theke bedienen
          oder sich um die Instandhaltung des Cafés kümmern. Die bunte Vielfalt der Helfer spiegelt sich auch in den
          Gästen wider. Ob jung oder alt, arm oder reich, mit oder ohne Handicap: All das spielt hier keine Rolle.
          Hier darf sich jede/r wie zuhause fühlen, nette Leute treffen, gemütlich ein Buch lesen oder einfach bei
          Kaffee und Kuchen entspannen.
        </p>
      </div>
      <p className="ueber-quote">
        Was wir wollen, ist ein freundlicher und gemütlicher Treffpunkt für alle – sozial, offen, warmherzig,
        inklusiv!
      </p>
      <div className="ueber-pics">
        <div aria-hidden="true" className="ueber-pics__blob" />
        <img src={klavier} alt="Gastraum mit Gemälde und Klavier" className="ueber-pics__main" />
        <img src={sitzbank} alt="Sitzbank am Fenster" className="ueber-pics__small" />
      </div>
    </section>
  );
}
