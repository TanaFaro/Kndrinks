
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";
import {
  cambiarEstadoCategoria,
  eliminarCategoria,
} from "./actions";
import BotonEliminarCategoria from "./BotonEliminarCategoria";

export const instant = false;

export default async function CategoriasPage() {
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
    .select("id, name, slug, description, sort_order, is_active")
    .order("sort_order", { ascending: true });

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
            <h1 className="mt-2 text-3xl font-black">Categorías</h1>
            <p className="mt-2 text-sm text-zinc-400">
              Organizá las categorías de KN Drinks.
            </p>
          </div>

          <a
            href="/admin/categorias/nuevo"
            className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-violet-500"
          >
            + Nueva categoría
          </a>
        </header>

        {error ? (
          <p className="mt-10 rounded-xl border border-red-500/30 bg-red-500/10 p-5 text-red-300">
            No se pudieron cargar las categorías: {error.message}
          </p>
        ) : (
          <div className="mt-10 overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full min-w-[950px] text-left text-sm">
              <thead className="bg-[#1d1c24] text-zinc-400">
                <tr>
                  <th className="px-5 py-4">Categoría</th>
                  <th className="px-5 py-4">Slug</th>
                  <th className="px-5 py-4">Orden</th>
                  <th className="px-5 py-4">Estado</th>
                  <th className="px-5 py-4">Acciones</th>
                </tr>
              </thead>

              <tbody>
                {categories?.map((category) => (
                  <tr key={category.id} className="border-t border-white/10">
                    <td className="px-5 py-4">
                      <p className="font-semibold">{category.name}</p>
                      <p className="mt-1 text-xs text-zinc-500">
                        {category.description || "Sin descripción"}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-zinc-400">
                      {category.slug}
                    </td>

                    <td className="px-5 py-4">{category.sort_order}</td>

                    <td className="px-5 py-4">
                      {category.is_active ? (
                        <span className="text-green-400">Activa</span>
                      ) : (
                        <span className="text-zinc-500">Inactiva</span>
                      )}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <a
                          href={`/admin/categorias/${category.id}/editar`}
                          className="rounded-lg border border-violet-500/30 px-3 py-2 text-violet-300 transition hover:bg-violet-500/10"
                        >
                          Editar
                        </a>

                        <form action={cambiarEstadoCategoria}>
                          <input
                            type="hidden"
                            name="category_id"
                            value={category.id}
                          />
                          <input
                            type="hidden"
                            name="is_active"
                            value={String(!category.is_active)}
                          />
                          <button
                            type="submit"
                            className="rounded-lg border border-white/10 px-3 py-2 text-zinc-300 transition hover:bg-white/5"
                          >
                            {category.is_active ? "Desactivar" : "Activar"}
                          </button>
                        </form>

                        <BotonEliminarCategoria
                          categoryId={category.id}
                          categoryName={category.name}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {categories?.length === 0 && (
              <p className="p-8 text-center text-zinc-500">
                Todavía no hay categorías cargadas.
              </p>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
