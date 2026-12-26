"use client";

import { useState } from "react";

export default function BotonEliminar({
  productId,
  productName,
  action,
}: {
  productId: number;
  productName: string;
  action: (formData: FormData) => void | Promise<void>;
}) {
  const [confirming, setConfirming] = useState(false);

  return (
    <div>
      {!confirming ? (
        <button
          type="button"
          onClick={() => setConfirming(true)}
          className="rounded-lg border border-red-500/30 px-3 py-2 text-red-400 hover:bg-red-500/10"
        >
          🗑️ Eliminar
        </button>
      ) : (
        <form action={action}>
          <input
            type="hidden"
            name="product_id"
            value={productId}
          />

          <p className="mb-2 text-xs text-red-300">
            ¿Eliminar {productName}?
          </p>

          <div className="flex gap-2">
            <button
              type="submit"
              className="rounded-lg bg-red-600 px-3 py-2 text-xs font-bold text-white"
            >
              Sí, eliminar
            </button>

            <button
              type="button"
              onClick={() => setConfirming(false)}
              className="rounded-lg bg-zinc-700 px-3 py-2 text-xs"
            >
              Cancelar
            </button>
          </div>
        </form>
      )}
    </div>
  );
}