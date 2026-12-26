import Link from "next/link";
import LogoutButton from "@/components/admin/LogoutButton";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen">
      <header className="flex items-center justify-between border-b border-white/10 bg-[#191820] px-6 py-4">
        <div>
          <h1 className="text-lg font-bold text-white">
            KN DRINKS
          </h1>
          <p className="text-xs text-gray-400">
            Panel de administración
          </p>
        </div>

        <div className="flex items-center gap-3">
          <LogoutButton />

          <Link
            href="/"
            className="rounded-lg border border-violet-500/40 px-4 py-2 text-sm text-violet-300 transition hover:bg-violet-500/10"
          >
            ← Volver a la tienda
          </Link>
        </div>
      </header>

      <main>{children}</main>
    </div>
  );
}