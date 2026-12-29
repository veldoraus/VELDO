import type { Locale } from './config';

export const messages: Record<
  Locale,
  {
    brand: string;
    tagline: string;
    switchLabel: string;
    catalogTitle: string;
  }
> = {
  en: {
    brand: 'VELDO',
    tagline: 'Minimalist Canadian Commerce',
    switchLabel: 'FR',
    catalogTitle: 'Featured Products',
  },
  fr: {
    brand: 'VELDO',
    tagline: 'Commerce canadien minimaliste',
    switchLabel: 'EN',
    catalogTitle: 'Produits en vedette',
  },
};
