
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { connection } from "next/server";
export const instant = false;

export default async function AdminPage() {
    await connection();
  
    const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect("/admin/login");
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("full_name, role, is_active")
    .eq("user_id", user.id)
    .single();

  if (
    profileError ||
    !profile ||
    profile.role !== "admin" ||
    !profile.is_active
  ) {
    redirect("/admin/login");
  }

  return (
    <main className="min-h-screen bg-[#101014] px-6 py-10 text-white">
      <div className="mx-auto max-w-7xl">
        <header className="mb-12 flex flex-wrap items-center justify-between gap-5 border-b border-white/10 pb-7">
          <div>
            <p className="text-2xl font-black">
              KNDRINKS<span className="text-violet-500">.</span>
            </p>
            <p className="mt-2 text-xs font-bold uppercase tracking-widest text-violet-400">
              Panel de administración
            </p>
          </div>

          <div className="text-right">
            <p className="font-semibold">
              {profile.full_name || user.email}
            </p>
            <p className="mt-1 text-xs text-green-400">
              Administrador autorizado
            </p>
          </div>
        </header>

        <h1 className="text-3xl font-black">Panel principal</h1>
        <p className="mt-3 text-zinc-400">
          Desde acá vas a poder administrar tu tienda.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
  <a
    href="/admin/productos"
    className="rounded-2xl border border-white/10 bg-[#1d1c24] p-7 transition hover:border-violet-500/50 hover:bg-[#24212e]"
  >
    <h2 className="text-xl font-bold">Productos</h2>
    <p className="mt-3 text-sm leading-6 text-zinc-400">
      Agregar, editar precios y actualizar stock.
    </p>
    <span className="mt-6 inline-block text-xs font-bold uppercase tracking-widest text-violet-400">
      Administrar →
    </span>
  </a>

  <a
  href="/admin/categorias"
  className="rounded-2xl border border-white/10 bg-[#1d1c24] p-7 transition hover:border-violet-500/50 hover:bg-[#24212e]"
>
  <h2 className="text-xl font-bold">Categorías</h2>
  <p className="mt-3 text-sm leading-6 text-zinc-400">
    Organizar las categorías de la tienda.
  </p>
  <span className="mt-6 inline-block text-xs font-bold uppercase tracking-widest text-violet-400">
    Administrar →
  </span>
</a>

  <div className="rounded-2xl border border-white/10 bg-[#1d1c24] p-7">
    <h2 className="text-xl font-bold">Pedidos</h2>
    <p className="mt-3 text-sm leading-6 text-zinc-400">
      Consultar y gestionar los pedidos recibidos.
    </p>
    <span className="mt-6 inline-block text-xs font-bold uppercase tracking-widest text-violet-400">
      Próximamente
    </span>
  </div>
</div>
      </div>
    </main>
  );
}
