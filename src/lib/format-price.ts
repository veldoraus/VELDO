import type { Locale } from '@/i18n/config';

export function formatPrice(
  priceCents: number,
  currency = 'CAD',
  locale: Locale = 'en'
): string {
  const intlLocale = locale === 'fr' ? 'fr-CA' : 'en-CA';
  return new Intl.NumberFormat(intlLocale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(priceCents / 100);
}
