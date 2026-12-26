
import Image from "next/image";
import Link from "next/link";
import CartButton from "@/components/CartButton";
import { getCategories } from "@/lib/get-categories";
import { getCombos } from "@/lib/get-combos";
export const instant = false;

export default async function Home() {
  const categories = await getCategories();
  const combos = await getCombos();

  return (
    <main className="min-h-screen overflow-hidden bg-[#101014] text-white">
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

          <nav className="hidden items-center gap-9 text-sm text-zinc-400 md:flex">
            <a href="#inicio" className="transition hover:text-white">Inicio</a>
            <a href="#categorias" className="transition hover:text-white">Categorías</a>
            <a href="#destacados" className="transition hover:text-white">Destacados</a>
            <a href="#contacto" className="transition hover:text-white">Contacto</a>
          </nav>
        </div>
      </header>

      <section id="inicio" className="relative">
        <div className="pointer-events-none absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-violet-700/20 blur-[130px]" />
        <div className="pointer-events-none absolute -left-40 bottom-0 h-[300px] w-[300px] rounded-full bg-purple-900/20 blur-[100px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:py-36">
          <div>
            <p className="mb-7 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-violet-400">
              <span className="h-px w-9 bg-violet-500" />
              Tu tienda de bebidas
            </p>

            <h1 className="max-w-xl text-5xl font-black leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
              Todo lo
              <br />
              buscás.
              <br />
              <span className="text-violet-500">En un solo lugar.</span>
            </h1>

            <p className="mt-7 max-w-md text-lg leading-8 text-zinc-400">
              Descubrí nuestra selección de bebidas, vinos, licores y mucho más.
              Elegí tus productos y hacé tu pedido fácilmente.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#categorias"
                className="rounded-xl bg-violet-600 px-7 py-4 text-sm font-bold shadow-lg shadow-violet-900/30 transition hover:-translate-y-1 hover:bg-violet-500"
              >
                Explorar productos →
              </a>
              <a
                href="#destacados"
                className="rounded-xl border border-white/15 px-7 py-4 text-sm font-semibold text-zinc-300 transition hover:border-violet-400 hover:text-white"
              >
                Ver destacados
              </a>
            </div>

            <div className="mt-14 flex gap-10 border-t border-white/10 pt-7">
              <div>
                <p className="text-2xl font-black">Calidad</p>
                <p className="mt-1 text-xs text-zinc-500">Productos seleccionados</p>
              </div>
              <div>
                <p className="text-2xl font-black">Simple</p>
                <p className="mt-1 text-xs text-zinc-500">Pedidos por WhatsApp</p>
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[560px]">
            <div className="absolute -inset-5 rounded-full bg-violet-700/20 blur-[80px]" />

            <div className="relative overflow-hidden rounded-3xl border border-white/10 shadow-2xl shadow-violet-950/40">
              <Image
                src="/hero-fernet.png"
                alt="Fernet con Coca-Cola, espuma e hielo"
                width={1648}
                height={1104}
                priority
                className="h-auto w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

              <div className="absolute bottom-5 left-5 rounded-xl border border-white/15 bg-black/60 px-4 py-3 backdrop-blur-md">
                <p className="text-xs font-bold uppercase tracking-widest text-violet-300">
                  KNDRINKS
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  Los clásicos nunca fallan.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="categorias" className="border-t border-white/10 bg-[#15151b] py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-violet-400">
                Explorá la tienda
              </p>
              <h2 className="mt-3 text-3xl font-black sm:text-4xl">
                Nuestras categorías
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-zinc-500">
              Encontrá tus productos favoritos y descubrí nuevas opciones.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/categorias/${category.slug}`}
                className="group rounded-2xl border border-white/10 bg-[#1d1c24] p-7 transition duration-300 hover:-translate-y-1 hover:border-violet-500/60 hover:bg-[#24212e]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-widest text-violet-400">
                    {String(category.sort_order).padStart(2, "0")}
                  </span>
                  <span className="text-xl text-zinc-500 transition group-hover:translate-x-1 group-hover:text-violet-400">
                    →
                  </span>
                </div>
                <h3 className="mt-8 text-2xl font-bold">{category.name}</h3>
                <p className="mt-2 text-sm text-zinc-500">{category.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="destacados" className="border-t border-white/10 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-violet-400">
              Especial para vos
            </p>

            <h2 className="mt-4 text-3xl font-black sm:text-4xl">
              Nuestros combos
            </h2>

            <p className="mx-auto mt-5 max-w-lg leading-7 text-zinc-400">
              Tus bebidas favoritas en una sola propuesta.
            </p>
          </div>

          {combos.length === 0 ? (
            <p className="text-center text-zinc-400">
              Próximamente nuevos combos.
            </p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {combos.map((combo) => (
                <article
                  key={combo.id}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-[#1d1c24]"
                >
                  <div className="relative flex h-56 items-center justify-center bg-white">
                    {combo.is_featured && (
                      <div className="absolute left-4 top-4 z-10 flex h-16 w-16 items-center justify-center rounded-full border border-amber-300/50 bg-[#17151f]/90 shadow-[0_0_22px_rgba(212,175,55,0.35)] backdrop-blur-sm">
                        <span className="text-4xl text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.7)]">
                          ♛
                        </span>
                      </div>
                    )}

                    {combo.image_url ? (
                      <Image
                        src={combo.image_url}
                        alt={combo.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-contain"
                      />
                    ) : (
                      <span className="text-sm text-zinc-400">
                        Imagen próximamente
                      </span>
                    )}
                  </div>

                  <div className="p-5">
                    <h3 className="text-lg font-bold">{combo.name}</h3>

                    <p className="mt-2 text-sm text-zinc-400">
                      {combo.description}
                    </p>

                    <p className="mt-4 text-xl font-black text-violet-400">
                      {Number(combo.price).toLocaleString("es-AR", {
                        style: "currency",
                        currency: "ARS",
                        maximumFractionDigits: 0,
                      })}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      
<footer id="contacto" className="border-t border-white/10 bg-[#0b0b0e]">
  <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-6 py-10">
    <div>
      <p className="text-xl font-black">
        KNDRINKS<span className="text-violet-500">.</span>
      </p>
      <p className="mt-2 text-sm text-zinc-400">
        ¿Tenés alguna consulta? ¡Escribinos!
      </p>
    </div>

    <a
      href="https://wa.me/5493517738174"
      target="_blank"
      rel="noopener noreferrer"
      className="rounded-xl bg-violet-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-violet-500"
    >
      Consultar por WhatsApp →
    </a>

    <p className="w-full border-t border-white/10 pt-5 text-xs text-zinc-600">
      © {new Date().getFullYear()} KNDrinks. Todos los derechos reservados.
    </p>
  </div>
</footer>

    </main>
  );
}
