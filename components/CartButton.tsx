
"use client";

import { useCart } from "@/components/CartProvider";

export default function CartButton() {
  const { count } = useCart();

  return (
    <a
      href="/carrito"
      aria-label={`Carrito de compras: ${count} productos`}
      className="relative flex h-12 w-12 items-center justify-center rounded-full text-zinc-300 transition hover:bg-white/5 hover:text-white"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-7 w-7"
      >
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
      </svg>

      {count > 0 && (
        <span className="absolute right-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-violet-600 px-1 text-xs font-bold text-white">
          {count}
        </span>
      )}
    </a>
  );
}
