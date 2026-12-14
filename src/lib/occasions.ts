export interface Occasion {
  slug: string;
  label: string;
}

export const occasionPages: Occasion[] = [
  { slug: 'najem-sotorov-za-poroke', label: 'Šotori za poroke' },
  { slug: 'najem-sotorov-za-rojstni-dan', label: 'Šotori za rojstne dneve' },
  { slug: 'najem-sotorov-za-piknik', label: 'Šotori za piknike' },
  { slug: 'najem-prireditvenih-sotorov', label: 'Prireditveni šotori' },
];
