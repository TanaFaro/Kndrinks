
"use client";

import { useCart, type CartProduct } from "@/components/CartProvider";

export default function AddToCartButton({
  product,
}: {
  product: CartProduct;
}) {
  const { addToCart, items } = useCart();

  const cartItem = items.find((item) => item.id === product.id);
  const quantity = cartItem?.quantity ?? 0;

  const disabled = product.stock <= 0 || quantity >= product.stock;

  return (
    <button
      type="button"
      onClick={() => addToCart(product)}
      disabled={disabled}
      className="mt-5 w-full rounded-xl bg-violet-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:bg-zinc-700 disabled:text-zinc-400"
    >
      {product.stock <= 0
        ? "Sin stock"
        : quantity >= product.stock
          ? "Stock máximo agregado"
          : "Agregar al carrito"}
    </button>
  );
}
