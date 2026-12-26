
import { notFound } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import AddToCartButton from "@/components/AddToCartButton";
import Image from "next/image";
import CartButton from "@/components/CartButton";

export const instant = false;

type CategoryPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;

  const { data: category, error: categoryError } = await supabase
    .from("categories")
    .select("id, name, description")
    .eq("slug", slug)
    .eq("is_active", true)
    .single();

  if (categoryError || !category) {
    notFound();
  }

  const { data: products, error: productsError } = await supabase
    .from("products")
    .select("id, name, description, price, stock, image_url")
    .eq("category_id", category.id)
    .eq("is_active", true)
    .order("sort_order", { ascending: true });

  if (productsError) {
    console.error("Error al cargar productos:", productsError);
  }

  return (
    <main className="min-h-screen bg-[#101014] px-6 py-16 text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#101014]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              aria-label="KN Drinks - Inicio"
              className="relative flex h-12 w-40 items-center"
            >
              <Image
                src="/logo-kndrinks.png"
                alt="KN Drinks"
                fill
                priority
                className="object-contain"
              />
            </Link>

            <CartButton />

            <Link
              href="/admin"
              aria-label="Administración"
              title="Administración"
              className="flex h-12 w-12 items-center justify-center rounded-full text-violet-400 text-3xl transition hover:bg-violet-500/10 hover:text-violet-300"
            >
              ⚙
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl">
        <Link
          href="/#categorias"
          className="text-sm text-violet-400 hover:text-violet-300"
        >
          ← Volver a categorías
        </Link>

        <div className="mb-12 mt-10">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-violet-400">
            Explorá la tienda
          </p>

          <h1 className="mt-3 text-4xl font-black">
            {category.name}
          </h1>

          <p className="mt-3 text-zinc-400">
            {category.description}
          </p>
        </div>

        {!products || products.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-[#1d1c24] px-8 py-16 text-center">
            <h2 className="text-xl font-bold">
              Próximamente
            </h2>
            <p className="mt-3 text-sm text-zinc-400">
              Estamos preparando los productos de esta categoría.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <article
                key={product.id}
                className="overflow-hidden rounded-2xl border border-white/10 bg-[#1d1c24]"
              >
                <div className="relative h-56 bg-white">
                  {product.image_url ? (
                    <Image
                      src={product.image_url}
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-contain"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <span className="text-sm text-zinc-400">
                        Imagen próximamente
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-5">
                  <h2 className="text-lg font-bold">
                    {product.name}
                  </h2>

                  <p className="mt-2 min-h-10 text-sm text-zinc-400">
                    {product.description}
                  </p>

                  <p className="mt-4 text-xl font-black text-violet-400">
                    {Number(product.price).toLocaleString("es-AR", {
                      style: "currency",
                      currency: "ARS",
                      maximumFractionDigits: 0,
                    })}
                  </p>

                  <p className="mt-2 text-xs text-zinc-500">
                    Stock: {product.stock}
                  </p>

                  <AddToCartButton
                    product={{
                      id: String(product.id),
                      name: product.name,
                      price: Number(product.price),
                      image_url: product.image_url,
                      stock: product.stock,
                    }}
                  />
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
