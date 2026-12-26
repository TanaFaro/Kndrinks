
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { crearProducto } from "./actions";

export default async function NuevoProductoPage() {
  await connection();

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/admin/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role, is_active")
    .eq("user_id", user.id)
    .single();

  if (!profile || profile.role !== "admin" || !profile.is_active) {
    redirect("/admin/login");
  }

  const { data: categories, error } = await supabase
    .from("categories")
    .select("id, name")
    .eq("is_active", true)
    .order("sort_order");

  if (error) {
    throw new Error("No se pudieron cargar las categorías.");
  }

  return (
    <main className="min-h-screen bg-[#101014] px-6 py-10 text-white">
      <div className="mx-auto max-w-3xl">
        <a
          href="/admin/productos"
          className="text-sm text-violet-400 hover:text-violet-300"
        >
          ← Volver a productos
        </a>

        <div className="mb-10 mt-8">
          <p className="text-xs font-bold uppercase tracking-widest text-violet-400">
            Administración
          </p>
          <h1 className="mt-3 text-3xl font-black">Nuevo producto</h1>
          <p className="mt-2 text-sm text-zinc-400">
            Completá los datos del producto para incorporarlo al catálogo.
          </p>
        </div>

        <form
  action={crearProducto}
  className="space-y-6 rounded-3xl border border-white/10 bg-[#1d1c24] p-8"
>
          <div>
            <label className="mb-2 block text-sm font-medium">Nombre</label>
            <input
              type="text"
              name="name"
              placeholder="Ej. Coca-Cola 2.25 L"
              required
              className="w-full rounded-xl border border-white/10 bg-[#101014] px-4 py-3 outline-none focus:border-violet-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Categoría</label>
            <select
              name="category_id"
              required
              defaultValue=""
              className="w-full rounded-xl border border-white/10 bg-[#101014] px-4 py-3 outline-none focus:border-violet-500"
            >
              <option value="" disabled>Seleccionar categoría</option>
              {categories?.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Descripción</label>
            <textarea
              name="description"
              rows={3}
              className="w-full rounded-xl border border-white/10 bg-[#101014] px-4 py-3 outline-none focus:border-violet-500"
              placeholder="Descripción del producto"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium">Precio ($)</label>
              <input
                type="number"
                name="price"
                min="0"
                step="0.01"
                required
                className="w-full rounded-xl border border-white/10 bg-[#101014] px-4 py-3 outline-none focus:border-violet-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">Stock</label>
              <input
                type="number"
                name="stock"
                min="0"
                step="1"
                defaultValue="0"
                required
                className="w-full rounded-xl border border-white/10 bg-[#101014] px-4 py-3 outline-none focus:border-violet-500"
              />
            </div>
          </div>

          <div>
  <label className="mb-2 block text-sm font-medium">Imagen del producto</label>
  <select
    name="image_url"
    defaultValue=""
    className="w-full rounded-xl border border-white/10 bg-[#101014] px-4 py-3 outline-none focus:border-violet-500"
  >
    <option value="">Sin imagen</option>
    <option value="/productos/balbomaspritty.jpg">Balbo / Maspritty JPG</option>
    <option value="/productos/balbomaspritty.png">Balbo / Maspritty PNG</option>
    <option value="/productos/cocacola.jfif">Coca-Cola</option>
    <option value="/productos/cocadescartable.jpg">Coca-Cola descartable</option>
    <option value="/productos/Duconspeed.jfif">Combo Ducon Speed</option>
    <option value="/productos/DURenaissance.jfif">Du Renaissance</option>
    <option value="/productos/fernet750.jfif">Fernet 750</option>
    <option value="/productos/fernetmas2cocas.jfif">Fernet más 2 Cocas</option>
    <option value="/productos/fernetmascocadescartable.jpg">Fernet más Coca descartable</option>
    <option value="/productos/dosbrancamasdoscocas.webp">
  2 Branca + 2 Coca 2,25 L
</option>
    <option value="/productos/Gancia.jfif">Gancia</option>
    <option value="/productos/ganciamassprite.jpeg">Gancia más Sprite</option>
    <option value="/productos/Sprite.webp">Sprite 2,25 litros</option>
    <option value="/productos/prittyde3lts.webp">Prity 3 litros</option>
    <option value="/productos/prittyde2250lt.jpg">Pritty 2,25 litros</option>
    <option value="/productos/skyy.png">Skyy</option>
    <option value="/productos/skyymasspeed.jfif">Skyy más Speed</option>
    <option value="/productos/Smirnoffsolo.jpeg">Smirnoff</option>
    <option value="/productos/speedxl1.jfif">Speed XL</option>
    <option value="/productos/vinotoro.jfif">Vino Toro</option>
    <option value="/productos/vinotoromaspritty.jpg">Vino Toro más Maspritty</option>
    <option value="/productos/Smirnoffmas2speed.png">
  Smirnoff más 2 Speed XL
</option>
  </select>
</div>

          <div className="flex flex-wrap gap-6">
            <label className="flex items-center gap-3 text-sm">
              <input type="checkbox" name="is_featured" />
              Producto destacado
            </label>

            <label className="flex items-center gap-3 text-sm">
              <input type="checkbox" name="is_combo" />
              Es un combo
            </label>
          </div>

        
<div className="grid gap-4 sm:grid-cols-2">
  <button
    type="submit"
    className="rounded-xl bg-violet-600 py-4 font-bold transition hover:bg-violet-500"
  >
    Guardar producto
  </button>

  <a
    href="/admin/productos"
    className="flex items-center justify-center rounded-xl border border-white/15 py-4 font-bold text-zinc-300 transition hover:border-violet-500 hover:text-white"
  >
    Cancelar
  </a>
</div>
</form>
      </div>
    </main>
  );
}