import { connection } from 'next/server';
import { supabase } from '@/lib/supabase';

export const instant = false;

export default async function Home() {
  await connection();

  const { data: products, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false });

  return (
    <main className="min-h-screen bg-black text-white p-8 md:p-16 font-sans">
      <div className="max-w-5xl mx-auto">
        <header className="mb-12 border-b border-zinc-800 pb-6">
          <h1 className="text-4xl font-bold tracking-tight">VELDO</h1>
          <p className="text-zinc-400 mt-2">Canadian E-Commerce Store</p>
        </header>

        {error && (
          <p className="text-red-400 mb-6">Помилка завантаження: {error.message}</p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {products?.map((product) => (
            <div
              key={product.id}
              className="border border-zinc-800 rounded-xl p-6 bg-zinc-950"
            >
              <h2 className="text-xl font-semibold">{product.name}</h2>
              <p className="text-zinc-400 text-sm mt-2">{product.description}</p>
              <div className="mt-6 flex items-center justify-between">
                <span className="text-lg font-medium">
                  ${Number(product.price_cad).toFixed(2)} CAD
                </span>
                <span className="text-xs text-zinc-500">
                  В наявності: {product.stock}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
