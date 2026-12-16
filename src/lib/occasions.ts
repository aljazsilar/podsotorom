export interface Occasion {
  slug: string;
  label: string;
}

export const occasionPages: Occasion[] = [
  { slug: 'najem-sotorov-za-poroke', label: 'Šotori za poroke' },
  { slug: 'najem-sotorov-za-rojstni-dan', label: 'Šotori za rojstne dneve' },
  { slug: 'najem-sotorov-za-zabave', label: 'Šotori za zabave' },
  { slug: 'najem-sotorov-za-druzinska-praznovanja', label: 'Šotori za družinska praznovanja' },
  { slug: 'najem-sotorov-za-piknik', label: 'Šotori za piknike' },
  { slug: 'najem-sotorov-za-podjetja', label: 'Šotori za podjetja' },
  { slug: 'najem-prireditvenih-sotorov', label: 'Prireditveni šotori' },
];

export const areaPages: Occasion[] = [
  { slug: 'najem-sotorov-ljubljana', label: 'Najem šotorov Ljubljana' },
  { slug: 'najem-sotorov-gorenjska', label: 'Najem šotorov Gorenjska' },
];
