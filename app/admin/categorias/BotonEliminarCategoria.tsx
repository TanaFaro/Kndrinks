"use client";

import { eliminarCategoria } from "./actions";

export default function BotonEliminarCategoria({
  categoryId,
  categoryName,
}: {
  categoryId: number;
  categoryName: string;
}) {
  return (
    <form
      action={eliminarCategoria}
      onSubmit={(event) => {
        const confirmar = window.confirm(
          `¿Seguro que querés eliminar la categoría "${categoryName}"? Esta acción no se puede deshacer.`
        );

        if (!confirmar) {
          event.preventDefault();
        }
      }}
    >
      <input type="hidden" name="category_id" value={categoryId} />

      <button
        type="submit"
        className="rounded-lg border border-red-500/30 px-3 py-2 text-red-400 transition hover:bg-red-500/10"
      >
        Eliminar
      </button>
    </form>
  );
}