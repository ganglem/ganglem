import { useState } from 'react';
import raeume from '../assets/raeume.jpg';
import { IBAN } from '../data';
import { Button, ButtonLink } from './Button';

export function Support() {
  const [copied, setCopied] = useState(false);

  const copyIban = async () => {
    try {
      await navigator.clipboard.writeText(IBAN);
    } catch {
      // Zwischenablage nicht verfügbar: Bestätigung trotzdem zeigen, die IBAN steht ja sichtbar da.
    }
    setCopied(true);
  };

  return (
    <section id="mitmachen" className="support">
      <div className="container support__inner">
        <div className="support__head">
          <h2 className="h2">Sie möchten das Canapé Café unterstützen?</h2>
          <p className="text-lg support__sub">Das Canapé Café lebt vom ehrenamtlichen Engagement!</p>
        </div>
        <div className="support-grid">
          <div className="card support-card">
            <h3 className="h3 h3--berry">Mitarbeit</h3>
            <p>
              Gesucht werden immer Mitarbeiterinnen und Mitarbeiter im Service- und Thekenbereich, als Bäcker/innen
              oder Köche/innen.
            </p>
            <h3 className="h3 h3--sm h3--berry">Soziales Engagement</h3>
            <p>
              Hier treffen Menschen aufeinander, die Hilfe benötigen, und Menschen, die helfen können und wollen.
              Benötigt werden Menschen, die bei schulischen Problemen Hilfe leisten können, bei Anträgen und der
              Begleitung zu Behörden oder bei der Unterstützung alter und kranker Menschen. Des Weiteren suchen wir
              Personen, die handwerklich helfen und Patenschaften als Unterstützung von Familien übernehmen können.
            </p>
            <p className="small muted-2">Ansprechpartnerin: Maria Gmeiner</p>
            <div className="support-card__actions">
              <ButtonLink href="mailto:m.gmeiner@agwest.de" size="sm">E-Mail schreiben</ButtonLink>
              <ButtonLink href="tel:+4973160268721" variant="outline" size="sm">Anrufen</ButtonLink>
            </div>
          </div>

          <div className="card support-card">
            <h3 className="h3 h3--berry">Spenden</h3>
            <p>
              Das Canapé Café ist eine gemeinnützige Einrichtung der AG West e.V. auf der Grundlage einer
              Non-Profit-Ausrichtung. Trotz der Unterstützung der AG West e.V. sowie diverser anderer Spender und
              Stiftungen freuen wir uns immer auch über weitere finanzielle Unterstützung. Denn nur so können wir den
              Gedanken eines fairen und nachhaltigen Cafés weiter aufrechterhalten. Gerne stellen wir Ihnen dafür eine
              Spendenquittung aus.
            </p>
            <div className="bank">
              <span className="bold">Spendenkonto: AG West e.V. (Stichwort „Canapé Idee“), Sparkasse Ulm</span>
              <span>IBAN: DE32 6305 0000 0000 6203 87</span>
              <span>BIC: SOLADES1ULM</span>
            </div>
            <div className="support-card__actions">
              <Button size="sm" onClick={copyIban}>{copied ? 'IBAN kopiert' : 'IBAN kopieren'}</Button>
              <ButtonLink href="mailto:m.gmeiner@agwest.de?subject=Spendenquittung" variant="outline" size="sm">
                Spendenquittung anfragen
              </ButtonLink>
            </div>
          </div>

          <div className="support-card support-card--photo">
            <img src={raeume} alt="" className="support-card__bg" />
            <div aria-hidden="true" className="support-card__shade" />
            <h3 className="h3">Räume mieten</h3>
            <p>
              Unsere Räumlichkeiten können nach Absprache und gegen Gebühr von Einzelpersonen, Gruppen oder Firmen für
              private Feiern oder auch für öffentliche Veranstaltungen gemietet werden.
            </p>
            <div className="support-card__actions">
              <ButtonLink href="mailto:cafecanape@agwest.de?subject=Raumanfrage" variant="light" size="sm">
                Raum anfragen
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
