import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { isLocale, type Locale } from '@/i18n/config';
import { messages } from '@/i18n/messages';
import { getActiveProducts } from '@/lib/supabase/queries';
import { formatPrice } from '@/lib/format-price';

async function CatalogList({ locale }: { locale: Locale }) {
  const products = await getActiveProducts();

  if (products.length === 0) {
    return (
      <p style={{ marginTop: '2rem', opacity: 0.7 }}>
        {locale === 'fr'
          ? 'Aucun produit actif pour le moment.'
          : 'No active products yet.'}
      </p>
    );
  }

  return (
    <ul
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
        gap: '1.25rem',
        listStyle: 'none',
        padding: 0,
        marginTop: '2rem',
      }}
    >
      {products.map((product) => {
        const title = locale === 'fr' ? product.name_fr : product.name_en;
        const primaryVariant = product.product_variants?.[0];
        const inStock = (primaryVariant?.stock_qty ?? 0) > 0;

        return (
          <li
            key={product.id}
            style={{
              border: '1px solid #333',
              borderRadius: 8,
              padding: '1rem',
            }}
          >
            <Link
              href={`/${locale}/products/${product.slug}`}
              style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
            >
              <div style={{ fontWeight: 600 }}>{title}</div>
              <div style={{ marginTop: '0.5rem' }}>
                {primaryVariant
                  ? formatPrice(
                      primaryVariant.price_cents,
                      primaryVariant.currency || 'CAD',
                      locale
                    )
                  : '—'}
              </div>
              <div style={{ marginTop: '0.35rem', fontSize: 13, opacity: 0.75 }}>
                {locale === 'fr'
                  ? inStock
                    ? 'En stock'
                    : 'Rupture de stock'
                  : inStock
                    ? 'In stock'
                    : 'Out of stock'}
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const nextLocale = locale === 'en' ? 'fr' : 'en';
  const t = messages[locale];

  return (
    <main style={{ padding: '2rem', maxWidth: 960, margin: '0 auto' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <strong>{t.brand}</strong>
        <Link href={`/${nextLocale}`}>{t.switchLabel}</Link>
      </header>

      <section style={{ marginTop: '3rem' }}>
        <h1>{t.catalogTitle}</h1>
        <p>{t.tagline}</p>

        <Suspense
          fallback={
            <p style={{ marginTop: '2rem', opacity: 0.7 }}>
              {locale === 'fr' ? 'Chargement...' : 'Loading...'}
            </p>
          }
        >
          <CatalogList locale={locale} />
        </Suspense>
      </section>
    </main>
  );
}
