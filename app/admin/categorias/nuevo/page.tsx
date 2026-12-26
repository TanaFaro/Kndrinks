
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { crearCategoria } from "../actions";

async function NuevaCategoriaContenido() {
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

  return (
    <main className="min-h-screen bg-[#101014] px-6 py-10 text-white">
      <div className="mx-auto max-w-3xl">
        <a
          href="/admin/categorias"
          className="text-sm text-violet-400 hover:text-violet-300"
        >
          ← Volver a categorías
        </a>

        <div className="mb-10 mt-8">
          <p className="text-xs font-bold uppercase tracking-widest text-violet-400">
            Administración
          </p>

          <h1 className="mt-3 text-3xl font-black">
            Nueva categoría
          </h1>

          <p className="mt-2 text-sm text-zinc-400">
            Incorporá una nueva categoría al catálogo de KN Drinks.
          </p>
        </div>

        <form
          action={crearCategoria}
          className="space-y-6 rounded-3xl border border-white/10 bg-[#1d1c24] p-8"
        >
          <div>
            <label className="mb-2 block text-sm font-medium">
              Nombre
            </label>

            <input
              type="text"
              name="name"
              placeholder="Ej. Snacks"
              required
              maxLength={100}
              className="w-full rounded-xl border border-white/10 bg-[#101014] px-4 py-3 outline-none focus:border-violet-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Descripción
            </label>

            <textarea
              name="description"
              rows={4}
              maxLength={500}
              placeholder="Describí brevemente esta categoría..."
              className="w-full rounded-xl border border-white/10 bg-[#101014] px-4 py-3 outline-none focus:border-violet-500"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-violet-600 py-4 font-bold transition hover:bg-violet-500"
          >
            Guardar categoría
          </button>
        </form>
      </div>
    </main>
  );
}

export default function NuevaCategoriaPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#101014] p-10 text-white">
          Cargando formulario...
        </main>
      }
    >
      <NuevaCategoriaContenido />
    </Suspense>
  );
}
