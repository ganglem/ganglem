// Inhalte von canapecafe.de, Stand 14.12.2026.

export type Slide = { label: string; title: string; desc: string };
export type CafeEvent = { day: string; month: string; meta: string; title: string; desc: string };
export type LunchWeek = { label: string; days: { date: string; dish: string }[] };
export type MenuItem = { name: string; price: string };

export const slides: Slide[] = [
  { label: 'Tagesessen im Weststadthaus · Di, 15.12.', title: 'Spinat, Kartoffeln, Spiegelei', desc: 'Ab 11:30 Uhr für 3,50 €' },
  { label: 'Nächste Veranstaltung · Fr, 18.12., 15:00 Uhr', title: 'Adventsnachmittag', desc: 'Mit Liedern, Geschichten, Basteleien bei Bratapfel und Glühpunsch!' },
  { label: 'Nächstes Sonntagscafé', title: 'Sonntag, 20.12., 14 bis 17 Uhr', desc: '' },
  { label: 'Wir machen Ferien', title: 'Weihnachtsferien vom 21.12.2026 bis 09.01.2027', desc: '' },
];

export const events: CafeEvent[] = [
  { day: '18', month: 'Dez', meta: 'Freitag · 15:00 Uhr', title: 'Adventsnachmittag', desc: 'Mit Liedern, Geschichten, Basteleien bei Bratapfel und Glühpunsch!' },
  { day: '13', month: 'Jan', meta: 'Mittwoch · 19:30 Uhr', title: 'Carotto – „Tolle Songs in schlechten Zeiten“', desc: 'Ein Folkduo, das seine Zuhörer mit Spielfreude, feinen Arrangements und einem Americana-Mix aus mehr als 10 Jahrzehnten in seinen Bann zieht. Mit Carola Schmid (Kontrabass) und Otto Menner (Gitarre, Bouzouki und Gesang)' },
  { day: '27', month: 'Jan', meta: 'Mittwoch · 19:30 Uhr', title: 'Mir Schwoba send Pfondskerle… und andere schwäbische Weisen', desc: 'Schwäbische Lieder mit mehr oder weniger Tiefsinn bei der Ergründung der schwäbischen Seele unter anderem von Wolle Kriwanek, Hank Häberle, Willi Sailer und Ernst Mantel präsentiert von Jürgen Burkart mit Gitarre und oberschwäbischer Dialektik' },
  { day: '10', month: 'Mär', meta: 'Mittwoch · 19:30 Uhr', title: 'Irish Folk', desc: 'Mit der Gruppe shamrock voices' },
  { day: '07', month: 'Apr', meta: 'Mittwoch · 19:30 Uhr', title: 'Klezmer Band – Bojos letzte Papirossen-X', desc: '' },
];

export const sundays = ['So, 20.12.', 'Do, 24.12.', 'Sa, 26.12.', 'Fr, 01.01.', 'So, 10.01.', 'So, 24.01.', 'So, 07.02.', 'So, 21.02.', 'So, 07.03.', 'So, 21.03.'];

export const lunchWeeks: LunchWeek[] = [
  { label: 'Diese Woche · 15. – 17.12.2026', days: [{ date: 'Di, 15.12.', dish: 'Spinat, Kartoffeln, Spiegelei' }, { date: 'Mi, 16.12.', dish: 'Pasta mit Erbsen und getrockneten Tomaten' }, { date: 'Do, 17.12.', dish: 'Chilli sin Carne mit Reis' }] },
  { label: '12. – 14.01.2027', days: [{ date: 'Di, 12.01.', dish: 'Ofenrisotto' }, { date: 'Mi, 13.01.', dish: 'Spaghetti' }, { date: 'Do, 14.01.', dish: 'Kartoffelgratin' }] },
  { label: '19. – 21.01.2027', days: [{ date: 'Di, 19.01.', dish: 'Ratatouille mit Reis' }, { date: 'Mi, 20.01.', dish: 'Pasta' }, { date: 'Do, 21.01.', dish: 'Spinatknödel mit Tomatensosse' }] },
  { label: '26. – 28.01.2027', days: [{ date: 'Di, 26.01.', dish: 'Gnocchi mit Tomaten' }, { date: 'Mi, 27.01.', dish: 'Spaghetti' }, { date: 'Do, 28.01.', dish: 'Szegediner Gulasch, Kartoffeln' }] },
];

export const breakfast: MenuItem[] = [
  { name: 'Süß (Marmelade)', price: '2,50 €' },
  { name: 'Herzhaft (Käse, vegetarischer Aufstrich)', price: '3,00 €' },
  { name: 'Gemischt (Käse, vegetarischer Aufstrich, Marmelade)', price: '3,00 €' },
];

export const smallDishes: MenuItem[] = [
  { name: 'Tartes', price: '3,00 €' },
  { name: 'Kleiner Salatteller', price: '1,50 €' },
  { name: 'Großer Salatteller', price: '3,50 €' },
  { name: 'Suppe', price: '1,50 €' },
  { name: 'Hausgemachte Kuchen', price: 'je 2,00 €' },
];

export const toGo: MenuItem[] = [{ name: 'Kuchen', price: '2,50 €' }];

export const drinks: MenuItem[] = [
  { name: 'Kleine Tasse Kaffee', price: '0,50 €' },
  { name: 'Kaffeepot', price: '1,00 €' },
  { name: 'Espresso', price: '1,00 €' },
  { name: 'Cappuccino, Latte Macchiato, Milchkaffee', price: 'jeweils 1,50 €' },
  { name: 'Tee', price: '0,50 €' },
  { name: 'Apfelsaftschorle / Orangensaft / selbstgemachte Limonade', price: 'jeweils 1,20 €' },
];

export const IBAN = 'DE32630500000000620387';
