
"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

// VERIFICAR ADMINISTRADOR

async function verificarAdmin() {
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
    throw new Error("No tenés permisos para administrar categorías.");
  }

  return supabase;
}

// GENERAR SLUG

function generarSlug(name: string) {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

// OBTENER SLUG DISPONIBLE

async function obtenerSlugDisponible(
  supabase: Awaited<ReturnType<typeof verificarAdmin>>,
  name: string,
  categoryId?: number
) {
  const baseSlug = generarSlug(name);

  if (!baseSlug) throw new Error("Nombre inválido.");

  let slug = baseSlug;
  let suffix = 1;

  while (true) {
    let query = supabase
      .from("categories")
      .select("id")
      .eq("slug", slug);

    if (categoryId) {
      query = query.neq("id", categoryId);
    }

    const { data, error } = await query.maybeSingle();

    if (error) {
      console.error("ERROR AL VERIFICAR SLUG:", error);
      throw new Error("No se pudo verificar el slug.");
    }

    if (!data) return slug;

    suffix++;
    slug = `${baseSlug}-${suffix}`;
  }
}

// ACTUALIZAR RUTAS

function actualizarRutas() {
  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/admin/categorias");
  revalidatePath("/categorias");
}

// CREAR CATEGORÍA

export async function crearCategoria(formData: FormData) {
  const supabase = await verificarAdmin();

  const name = String(formData.get("name") || "").trim();
  const description = String(formData.get("description") || "").trim();

  if (!name) {
    throw new Error("El nombre es obligatorio.");
  }

  const slug = await obtenerSlugDisponible(supabase, name);

  const { data: lastCategory } = await supabase
    .from("categories")
    .select("sort_order")
    .order("sort_order", { ascending: false })
    .limit(1)
    .maybeSingle();

  const sortOrder = (lastCategory?.sort_order ?? 0) + 1;

  const { error } = await supabase
    .from("categories")
    .insert({
      name,
      slug,
      description: description || null,
      is_active: true,
      sort_order: sortOrder,
    });

  if (error) {
    console.error("ERROR DETALLADO SUPABASE:", error);
    throw new Error("No se pudo crear la categoría.");
  }

  actualizarRutas();
  redirect("/admin/categorias");
}

// EDITAR CATEGORÍA

export async function actualizarCategoria(formData: FormData) {
  const supabase = await verificarAdmin();

  const categoryId = Number(formData.get("category_id"));
  const name = String(formData.get("name") || "").trim();
  const description = String(formData.get("description") || "").trim();

  if (!Number.isInteger(categoryId) || categoryId <= 0 || !name) {
    throw new Error("Revisá los datos de la categoría.");
  }

  const slug = await obtenerSlugDisponible(supabase, name, categoryId);

  const { error } = await supabase
    .from("categories")
    .update({
      name,
      slug,
      description: description || null,
    })
    .eq("id", categoryId);

  if (error) {
    console.error("ERROR AL ACTUALIZAR CATEGORÍA:", error);
    throw new Error("No se pudo actualizar la categoría.");
  }

  actualizarRutas();
  redirect("/admin/categorias");
}

// ACTIVAR / DESACTIVAR CATEGORÍA

export async function cambiarEstadoCategoria(formData: FormData) {
  const supabase = await verificarAdmin();

  const categoryId = Number(formData.get("category_id"));
  const isActive = formData.get("is_active") === "true";

  if (!Number.isInteger(categoryId) || categoryId <= 0) {
    throw new Error("Identificador inválido.");
  }

  const { error } = await supabase
    .from("categories")
    .update({ is_active: isActive })
    .eq("id", categoryId);

  if (error) {
    console.error("ERROR AL CAMBIAR ESTADO:", error);
    throw new Error("No se pudo cambiar el estado de la categoría.");
  }

  actualizarRutas();
  revalidatePath("/categorias/[slug]", "page");
}

// ELIMINAR CATEGORÍA

export async function eliminarCategoria(formData: FormData) {
  const supabase = await verificarAdmin();

  const categoryId = Number(formData.get("category_id"));

  if (!Number.isInteger(categoryId) || categoryId <= 0) {
    throw new Error("Identificador de categoría inválido.");
  }

  // Verificar que no tenga productos asociados.
  const { count, error: productsError } = await supabase
    .from("products")
    .select("id", { count: "exact", head: true })
    .eq("category_id", categoryId);

  if (productsError) {
    console.error("ERROR AL VERIFICAR PRODUCTOS:", productsError);
    throw new Error("No se pudo verificar si la categoría tiene productos.");
  }

  if ((count ?? 0) > 0) {
    throw new Error(
      "No se puede eliminar: esta categoría todavía tiene productos asociados."
    );
  }

  // Eliminar y recuperar el ID para comprobar que realmente se borró.
  const { data: eliminada, error } = await supabase
    .from("categories")
    .delete()
    .eq("id", categoryId)
    .select("id");

  console.log("RESULTADO ELIMINACIÓN:", {
    categoryId,
    eliminada,
    error,
  });

  if (error) {
    console.error("ERROR AL ELIMINAR CATEGORÍA:", error);
    throw new Error(error.message);
  }

  if (!eliminada || eliminada.length === 0) {
    throw new Error(
      "Supabase no eliminó ninguna categoría. Revisar permisos RLS."
    );
  }

  actualizarRutas();
  redirect("/admin/categorias");
}
