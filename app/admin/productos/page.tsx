
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { connection } from "next/server";
import {
  eliminarProducto,
  cambiarEstadoProducto,
} from "./nuevo/actions";
import BotonEliminar from "./boton-eliminar";


export default async function ProductosPage() {
  await connection();

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role, is_active")
    .eq("user_id", user.id)
    .single();

  if (!profile || profile.role !== "admin" || !profile.is_active) {
    redirect("/admin/login");
  }

  const { data: products, error } = await supabase
    .from("products")
    .select(`
      id,
      name,
      slug,
      price,
      stock,
      is_active,
      is_featured,
      categories (
        name
      )
    `)
    .order("name");

  return (
    <main className="min-h-screen bg-[#101014] px-6 py-10 text-white">
      <div className="mx-auto max-w-7xl">
        <a
          href="/admin"
          className="text-sm text-violet-400 hover:text-violet-300"
        >
          ← Volver al panel
        </a>

        <header className="mt-8 flex flex-wrap items-center justify-between gap-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-violet-400">
              Administración
            </p>
            <h1 className="mt-2 text-3xl font-black">Productos</h1>
            <p className="mt-2 text-sm text-zinc-400">
              Administrá el catálogo de KN Drinks.
            </p>
          </div>

          <a
            href="/admin/productos/nuevo"
            className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-violet-500"
          >
            + Nuevo producto
          </a>
        </header>

        {error ? (
          <p className="mt-10 rounded-xl border border-red-500/30 bg-red-500/10 p-5 text-red-300">
            No se pudieron cargar los productos: {error.message}
          </p>
        ) : (
          <div className="mt-10 overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full min-w-[650px] text-left text-sm">
              <thead className="bg-[#1d1c24] text-zinc-400">
                <tr>
                  <th className="px-5 py-4">Producto</th>
                  <th className="px-5 py-4">Categoría</th>
                  <th className="px-5 py-4">Precio</th>
                  <th className="px-5 py-4">Stock</th>
                  <th className="px-5 py-4">Estado</th>
                  <th className="px-5 py-4">Acciones</th>
                </tr>
              </thead>

              <tbody>
                {products?.map((product) => (
                  <tr
                    key={product.id}
                    className="border-t border-white/10"
                  >
                    <td className="px-5 py-4 font-semibold">
                      {product.name}
                    </td>

                    <td className="px-5 py-4 text-zinc-400">
               {Array.isArray(product.categories)
               ? product.categories[0]?.name ?? "Sin categoría"
               : (product.categories as unknown as { name: string } | null)?.name ?? "Sin categoría"}
               </td>

                    <td className="px-5 py-4">
                      ${Number(product.price).toLocaleString("es-AR")}
                    </td>

                    <td className="px-5 py-4">{product.stock}</td>

                    <td className="px-5 py-4">
                      {product.is_active ? (
                        <span className="text-green-400">Activo</span>
                      ) : (
                        <span className="text-zinc-500">Inactivo</span>
                      )}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex flex-wrap items-center gap-3">
                        <a
                          href={`/admin/productos/editar/${product.id}`}
                          className="rounded-lg border border-violet-500/30 px-3 py-2 text-violet-400 transition hover:bg-violet-500/10"
                        >
                          ✏️ Editar
                        </a>

                        <form action={cambiarEstadoProducto}>
                          <input
                            type="hidden"
                            name="product_id"
                            value={product.id}
                          />
                          <input
                            type="hidden"
                            name="is_active"
                            value={product.is_active ? "false" : "true"}
                          />

                          <button
                            type="submit"
                            className={`rounded-lg border px-3 py-2 transition ${
                              product.is_active
                                ? "border-amber-500/30 text-amber-400 hover:bg-amber-500/10"
                                : "border-green-500/30 text-green-400 hover:bg-green-500/10"
                            }`}
                          >
                            {product.is_active ? "Desactivar" : "Activar"}
                          </button>
                        </form>

                        <BotonEliminar
                          productId={product.id}
                          productName={product.name}
                          action={eliminarProducto}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {products?.length === 0 && (
              <p className="p-8 text-center text-zinc-500">
                Todavía no hay productos cargados.
              </p>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
