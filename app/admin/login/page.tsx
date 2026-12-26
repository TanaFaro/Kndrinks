
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    const supabase = createClient();

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError("Correo o contraseña incorrectos.");
      setLoading(false);
      return;
    }

    router.push("/admin");
    router.refresh();
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#101014] px-6 text-white">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#1d1c24] p-8 shadow-2xl shadow-violet-950/30">
        <div className="mb-8 text-center">
          <p className="text-3xl font-black tracking-tight">
            KNDRINKS<span className="text-violet-500">.</span>
          </p>
          <p className="mt-3 text-xs font-bold uppercase tracking-[0.25em] text-violet-400">
            Administración
          </p>
          <h1 className="mt-5 text-2xl font-bold">Bienvenido</h1>
          <p className="mt-2 text-sm text-zinc-400">
            Ingresá con tu cuenta de administrador.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-zinc-300">
              Correo electrónico
            </label>
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#101014] px-4 py-3 outline-none focus:border-violet-500"
              placeholder="tu@email.com"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-zinc-300">
              Contraseña
            </label>
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#101014] px-4 py-3 outline-none focus:border-violet-500"
              placeholder="Tu contraseña"
            />
          </div>

          {error && (
            <p role="alert" className="text-sm text-red-400">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-violet-600 py-3.5 font-bold transition hover:bg-violet-500 disabled:opacity-50"
          >
            {loading ? "Ingresando..." : "Ingresar al panel"}
          </button>
        </form>

        <Link
          href="/"
          className="mt-7 block text-center text-sm text-zinc-500 transition hover:text-violet-400"
        >
          ← Volver a la tienda
        </Link>
      </div>
    </main>
  );
}
