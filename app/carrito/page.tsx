
"use client";

import { useState } from "react";
import { useCart } from "@/components/CartProvider";
import Image from "next/image";
import Link from "next/link";
import CartButton from "@/components/CartButton";

export default function CarritoPage() {
  const { items, removeFromCart, updateQuantity, total, count } = useCart();

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [deliveryType, setDeliveryType] = useState<"delivery" | "pickup">("delivery");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const whatsappMessage = [
    "¡Hola Santi! Quiero realizar este pedido:",
    "",
    `Cliente: ${customerName}`,
    `Teléfono: ${customerPhone}`,
    `Modalidad: ${deliveryType === "delivery" ? "Envío a domicilio" : "Retiro por el local"}`,
    ...(deliveryType === "delivery" ? [`Dirección: ${address}`] : []),
    ...(notes.trim() ? [`Observaciones: ${notes}`] : []),
    "",
    "PRODUCTOS:",
    ...items.map(
      (item) =>
        `• ${item.name} x ${item.quantity} - $${(
          item.price * item.quantity
        ).toLocaleString("es-AR")}`
    ),
    "",
    `TOTAL: $${total.toLocaleString("es-AR")}`,
  ].join("\n");

  const whatsappUrl = `https://wa.me/5493517738174?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const formIsValid =
    items.length > 0 &&
    customerName.trim() !== "" &&
    customerPhone.trim() !== "" &&
    (deliveryType === "pickup" || address.trim() !== "");

  const handleSubmit = async () => {
    if (!formIsValid || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError("");

    const whatsappWindow = window.open("", "_blank");

    try {
      const response = await fetch("/api/pedidos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customerName,
          customerPhone,
          customerAddress: address,
          deliveryType,
          notes,
          items: items.map((item) => ({
            id: item.id,
            quantity: item.quantity,
          })),
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || "No se pudo registrar el pedido.");
      }

      if (whatsappWindow) {
        whatsappWindow.location.href = whatsappUrl;
      } else {
        window.location.href = whatsappUrl;
      }
    } catch (error) {
      if (whatsappWindow) whatsappWindow.close();

      setSubmitError(
        error instanceof Error
          ? error.message
          : "No se pudo registrar el pedido."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#101014] text-white">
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
              href="/admin/login"
              aria-label="Administración"
              className="text-3xl text-violet-400"
            >
              ⚙
            </Link>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-violet-400">
          Tu compra
        </p>

        <h1 className="mt-3 text-4xl font-black">Mi carrito</h1>

        <p className="mt-3 text-zinc-400">
          Revisá tus productos antes de realizar el pedido.
        </p>

        {items.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-white/10 bg-[#1d1c24] p-10 text-center">
            <p className="text-xl font-bold">Tu carrito está vacío</p>
            <Link
              href="/#categorias"
              className="mt-6 inline-block rounded-xl bg-violet-600 px-7 py-3 font-bold hover:bg-violet-500"
            >
              Explorar productos
            </Link>
          </div>
        ) : (
          <>
            <div className="mt-12 space-y-5">
              {items.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-wrap items-center gap-5 rounded-2xl border border-white/10 bg-[#1d1c24] p-5"
                >
                  <div className="relative h-24 w-24 overflow-hidden rounded-xl bg-white">
                    {item.image_url && (
                      <Image
                        src={item.image_url}
                        alt={item.name}
                        fill
                        sizes="96px"
                        className="object-contain"
                      />
                    )}
                  </div>

                  <div className="min-w-40 flex-1">
                    <h2 className="text-lg font-bold">{item.name}</h2>
                    <p className="mt-2 font-bold text-violet-400">
                      {item.price.toLocaleString("es-AR", {
                        style: "currency",
                        currency: "ARS",
                        maximumFractionDigits: 0,
                      })}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() =>
                        updateQuantity(item.id, item.quantity - 1)
                      }
                      className="h-9 w-9 rounded-lg bg-white/10"
                    >
                      −
                    </button>

                    <span className="w-6 text-center font-bold">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() =>
                        updateQuantity(item.id, item.quantity + 1)
                      }
                      disabled={item.quantity >= item.stock}
                      className="h-9 w-9 rounded-lg bg-white/10 disabled:opacity-40"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-sm text-red-400 hover:text-red-300"
                  >
                    Eliminar
                  </button>
                </article>
              ))}
            </div>

            <div className="mt-10 rounded-2xl border border-violet-500/20 bg-[#1d1c24] p-7">
              <div className="flex justify-between text-zinc-400">
                <span>Unidades</span>
                <span>{count}</span>
              </div>

              <div className="mt-5 flex justify-between text-xl font-black">
                <span>Total</span>
                <span className="text-violet-400">
                  {total.toLocaleString("es-AR", {
                    style: "currency",
                    currency: "ARS",
                    maximumFractionDigits: 0,
                  })}
                </span>
              </div>
            </div>

            <div className="mt-10 rounded-2xl border border-white/10 bg-[#1d1c24] p-7">
              <h2 className="text-2xl font-black">Datos para tu pedido</h2>
              <p className="mt-2 text-sm text-zinc-400">
                Completá tus datos para coordinar la compra.
              </p>

              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <label className="text-sm font-semibold text-zinc-300">
                  Nombre y apellido *
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Tu nombre completo"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[#101014] px-4 py-3 text-white outline-none focus:border-violet-500"
                  />
                </label>

                <label className="text-sm font-semibold text-zinc-300">
                  Teléfono *
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="Tu número de WhatsApp"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[#101014] px-4 py-3 text-white outline-none focus:border-violet-500"
                  />
                </label>
              </div>

              <div className="mt-7">
                <p className="text-sm font-semibold text-zinc-300">
                  ¿Cómo querés recibir tu compra? *
                </p>

                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setDeliveryType("delivery")}
                    className={`rounded-xl border p-4 text-left transition ${
                      deliveryType === "delivery"
                        ? "border-violet-500 bg-violet-500/10"
                        : "border-white/10 bg-[#101014]"
                    }`}
                  >
                    <span className="block text-lg">🚚 Envío a domicilio</span>
                    <span className="mt-1 block text-xs text-zinc-400">
                      Recibí tu pedido en tu dirección.
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeliveryType("pickup")}
                    className={`rounded-xl border p-4 text-left transition ${
                      deliveryType === "pickup"
                        ? "border-violet-500 bg-violet-500/10"
                        : "border-white/10 bg-[#101014]"
                    }`}
                  >
                    <span className="block text-lg">🏪 Retiro por el local</span>
                    <span className="mt-1 block text-xs text-zinc-400">
                      Pasá a retirar tu compra.
                    </span>
                  </button>
                </div>
              </div>

              {deliveryType === "delivery" && (
                <label className="mt-6 block text-sm font-semibold text-zinc-300">
                  Dirección de entrega *
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Calle, número, barrio..."
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[#101014] px-4 py-3 text-white outline-none focus:border-violet-500"
                  />
                </label>
              )}

              <label className="mt-6 block text-sm font-semibold text-zinc-300">
                Observaciones (opcional)
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                  placeholder="Alguna indicación para tu pedido..."
                  className="mt-2 w-full rounded-xl border border-white/10 bg-[#101014] px-4 py-3 text-white outline-none focus:border-violet-500"
                />
              </label>

              <p className="mt-5 text-xs text-zinc-500">
                * Campos obligatorios.
              </p>
            </div>

            <button
              type="button"
              onClick={handleSubmit}
              disabled={!formIsValid || isSubmitting}
              className={`mt-6 flex w-full items-center justify-center gap-3 rounded-xl px-6 py-4 text-base font-bold text-white shadow-lg transition ${
                formIsValid && !isSubmitting
                  ? "bg-[#25D366] hover:-translate-y-0.5 hover:bg-[#20bd5a]"
                  : "cursor-not-allowed bg-zinc-600 opacity-60"
              }`}
            >
              <svg
                viewBox="0 0 24 24"
                className="h-6 w-6"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M20.52 3.48A11.8 11.8 0 0 0 12.08 0C5.5 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.6 5.96L0 24l6.28-1.65a11.9 11.9 0 0 0 5.8 1.5h.01c6.57 0 11.92-5.35 11.92-11.92a11.8 11.8 0 0 0-3.49-8.45ZM12.08 21.83a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.73.98.99-3.64-.24-.37a9.85 9.85 0 1 1 8.39 4.62Zm5.4-7.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.08 4.49.71.31 1.27.5 1.7.64.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.42.25-.7.17-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z" />
              </svg>

              {isSubmitting
                ? "Registrando pedido..."
                : "Enviar pedido por WhatsApp"}
            </button>

            {submitError && (
              <p className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
                {submitError}
              </p>
            )}
          </>
        )}
      </section>
    </main>
  );
}
