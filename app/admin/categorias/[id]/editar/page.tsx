
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { actualizarCategoria } from "../../actions";
export const instant = false;

type Props = {
  params: Promise<{ id: string }>;
};

export default async function EditarCategoriaPage({ params }: Props) {
  await connection();

  const { id } = await params;
  const categoryId = Number(id);

  if (!Number.isInteger(categoryId) || categoryId <= 0) {
    notFound();
  }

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

  const { data: category, error } = await supabase
    .from("categories")
    .select("id, name, description")
    .eq("id", categoryId)
    .single();

  if (error || !category) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#101014] px-6 py-10 text-white">
      <div className="mx-auto max-w-2xl">
        <Link
          href="/admin/categorias"
          className="text-sm text-violet-400 hover:text-violet-300"
        >
          ← Volver a categorías
        </Link>

        <div className="mt-8">
          <p className="text-xs font-bold uppercase tracking-widest text-violet-400">
            Administración
          </p>

          <h1 className="mt-2 text-3xl font-black">
            Editar categoría
          </h1>

          <p className="mt-2 text-sm text-zinc-400">
            Modificá los datos de la categoría.
          </p>
        </div>

        <form
          action={actualizarCategoria}
          className="mt-8 space-y-6 rounded-2xl border border-white/10 bg-[#191820] p-6"
        >
          <input
            type="hidden"
            name="category_id"
            value={category.id}
          />

          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-sm font-semibold text-zinc-300"
            >
              Nombre
            </label>

            <input
              id="name"
              name="name"
              type="text"
              required
              defaultValue={category.name}
              className="w-full rounded-xl border border-white/10 bg-[#101014] px-4 py-3 text-white outline-none focus:border-violet-500"
            />
          </div>

          <div>
            <label
              htmlFor="description"
              className="mb-2 block text-sm font-semibold text-zinc-300"
            >
              Descripción
            </label>

            <textarea
              id="description"
              name="description"
              rows={4}
              defaultValue={category.description || ""}
              className="w-full rounded-xl border border-white/10 bg-[#101014] px-4 py-3 text-white outline-none focus:border-violet-500"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              className="rounded-xl bg-violet-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-violet-500"
            >
              Guardar cambios
            </button>

            <Link
              href="/admin/categorias"
              className="rounded-xl border border-white/10 px-6 py-3 text-sm text-zinc-300 transition hover:bg-white/5"
            >
              Cancelar
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}
