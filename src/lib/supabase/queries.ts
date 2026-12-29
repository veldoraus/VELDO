import { createClient } from './server';

export interface ProductVariantRow {
  id: string;
  sku: string;
  price_cents: number;
  currency: string;
  stock_qty: number;
}

export interface ActiveProductRow {
  id: string;
  slug: string;
  name_en: string;
  name_fr: string;
  is_active: boolean;
  product_variants: ProductVariantRow[];
}

export async function getActiveProducts(): Promise<ActiveProductRow[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from('products')
    .select(
      `
      id,
      slug,
      name_en,
      name_fr,
      is_active,
      product_variants (
        id,
        sku,
        price_cents,
        currency,
        stock_qty
      )
    `
    )
    .eq('is_active', true)
    .order('created_at', { ascending: false });

  if (error) {
    throw new Error(`Failed to fetch products: ${error.message}`);
  }

  return (data ?? []) as ActiveProductRow[];
}

export async function getProductBySlug(slug: string): Promise<ActiveProductRow | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from('products')
    .select(
      `
      id,
      slug,
      name_en,
      name_fr,
      is_active,
      product_variants (
        id,
        sku,
        price_cents,
        currency,
        stock_qty
      )
    `
    )
    .eq('slug', slug)
    .eq('is_active', true)
    .maybeSingle();

  if (error) {
    throw new Error(`Failed to fetch product "${slug}": ${error.message}`);
  }

  return (data as ActiveProductRow | null) ?? null;
}

export async function getOrderById(orderId: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from('orders')
    .select('id, status, total_cents, currency, created_at')
    .eq('id', orderId)
    .maybeSingle();

  if (error) {
    throw new Error(`Failed to fetch order: ${error.message}`);
  }

  return data;
}
