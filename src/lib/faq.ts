export interface FaqItem {
  q: string;
  a: string;
}

/** Pretvori seznam vprašanj v strukturirane podatke FAQPage za Google. */
export const faqSchema = (items: FaqItem[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
});
