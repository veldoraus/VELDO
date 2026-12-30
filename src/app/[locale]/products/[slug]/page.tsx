import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { isLocale } from '@/i18n/config';
import { messages } from '@/i18n/messages';
import { getProductBySlug } from '@/lib/supabase/queries';
import { formatPrice } from '@/lib/format-price';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://veldo-seven.vercel.app";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};

  const product = await getProductBySlug(slug);
  const slugEn = product?.slug_en ?? slug;
  const slugFr = product?.slug_fr ?? slug;

  const title = product
    ? (locale === "fr" ? product.name_fr : product.name_en)
    : (locale === "fr" ? "Produit VELDO" : "VELDO Product");

  const description = product
    ? (locale === "fr"
        ? (product.seo_description_fr ?? product.description_fr ?? undefined)
        : (product.seo_description_en ?? product.description_en ?? undefined))
    : undefined;

  const enUrl = `${SITE_URL}/en/products/${slugEn}`;
  const frUrl = `${SITE_URL}/fr/products/${slugFr}`;

  return {
    title,
    description,
    alternates: {
      canonical: locale === "fr" ? frUrl : enUrl,
      languages: {
        en: enUrl,
        fr: frUrl,
        "en-CA": enUrl,
        "fr-CA": frUrl,
        "x-default": enUrl,
      },
    },
  };
}

async function ProductPageContent({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();

  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const t = messages[locale];
  const nextLocale = locale === 'en' ? 'fr' : 'en';
  const title = locale === 'fr' ? product.name_fr : product.name_en;

  return (
    <main style={{ padding: '2rem', maxWidth: 960, margin: '0 auto' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link href={`/${locale}`}>← {t.brand}</Link>
        <Link href={`/${nextLocale}/products/${product.slug}`}>{t.switchLabel}</Link>
      </header>

      <section style={{ marginTop: '2.5rem' }}>
        <h1>{title}</h1>
        <p style={{ opacity: 0.65, fontSize: 14 }}>SKU / slug: {product.slug}</p>

        <div style={{ marginTop: '1.5rem', display: 'grid', gap: '0.75rem' }}>
          {product.product_variants.length === 0 ? (
            <p>{locale === 'fr' ? 'Aucune variante disponible.' : 'No variants available.'}</p>
          ) : (
            product.product_variants.map((variant) => {
              const inStock = variant.stock_qty > 0;
              return (
                <div
                  key={variant.id}
                  style={{
                    border: '1px solid #333',
                    borderRadius: 8,
                    padding: '1rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600 }}>{variant.sku}</div>
                    <div style={{ fontSize: 13, opacity: 0.75 }}>
                      {locale === 'fr'
                        ? inStock
                          ? `En stock (${variant.stock_qty})`
                          : 'Rupture de stock'
                        : inStock
                          ? `In stock (${variant.stock_qty})`
                          : 'Out of stock'}
                    </div>
                  </div>
                  <div style={{ fontWeight: 600 }}>
                    {formatPrice(variant.price_cents, variant.currency || 'CAD', locale)}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>
    </main>
  );
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <main style={{ padding: '2rem', maxWidth: 960, margin: '0 auto' }}>
          <p style={{ opacity: 0.7 }}>Loading...</p>
        </main>
      }
    >
      <ProductPageContent params={params} />
    </Suspense>
  );
}
