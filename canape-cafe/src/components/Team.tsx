import team from '../assets/team.jpg';
import { ButtonLink } from './Button';
import { Eyebrow } from './Eyebrow';

export function Team() {
  return (
    <section aria-label="Hand in Hand" className="container team">
      <figure className="team__figure">
        <img src={team} alt="Maria Gmeiner und Catherine Suter" className="team__img" />
        <figcaption className="small muted-2">Maria Gmeiner und Catherine Suter</figcaption>
      </figure>
      <div className="team__text">
        <Eyebrow>Unser Team</Eyebrow>
        <h2 className="h2 h2--berry">Hand in Hand</h2>
        <p className="text-lg">
          Maria Gmeiner hat unser solidarisches Café 2011 ins Leben gerufen und wird hierbei seit 2024 von Catherine
          Suter unterstützt. Als eingespieltes Duo halten wir hier gemeinsam mit unserem großartigen Ehrenamtsteam im
          Rücken alles am Laufen. Dabei stecken wir jede Menge Herzblut hinein, damit sich alle bei uns wohlfühlen.
        </p>
        <div className="btn-row">
          <ButtonLink href="#mitmachen">Mitmachen</ButtonLink>
          <ButtonLink href="#kontakt" variant="outline">Kontakt</ButtonLink>
        </div>
      </div>
    </section>
  );
}
