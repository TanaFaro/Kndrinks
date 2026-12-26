
"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function crearProducto(formData: FormData) {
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
    throw new Error("No tenés permisos para crear productos.");
  }

  const name = String(formData.get("name") || "").trim();
  const categoryId = Number(formData.get("category_id"));
  const description = String(formData.get("description") || "").trim();
  const price = Number(formData.get("price"));
  const stock = Number(formData.get("stock"));
  const imageUrl = String(formData.get("image_url") || "").trim();

  const isFeatured = formData.get("is_featured") === "on";
  const isCombo = formData.get("is_combo") === "on";

  if (
    !name ||
    !Number.isInteger(categoryId) ||
    categoryId <= 0 ||
    !Number.isFinite(price) ||
    price < 0 ||
    !Number.isInteger(stock) ||
    stock < 0
  ) {
    throw new Error("Revisá los datos del producto.");
  }

  const baseSlug = name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  if (!baseSlug) throw new Error("Nombre inválido.");

  let slug = baseSlug;
  let suffix = 1;

  while (true) {
    const { data: existing } = await supabase
      .from("products")
      .select("id")
      .eq("slug", slug)
      .maybeSingle();

    if (!existing) break;

    suffix++;
    slug = `${baseSlug}-${suffix}`;
  }

  const { error } = await supabase.from("products").insert({
    name,
    slug,
    category_id: categoryId,
    description: description || null,
    price,
    stock,
    image_url: imageUrl || null,
    is_active: true,
    is_featured: isFeatured,
    is_combo: isCombo,
    sort_order: 0,
  });

  if (error) {
    console.error(error);
    throw new Error("No se pudo guardar el producto.");
  }

  revalidatePath("/admin/productos");
  revalidatePath("/categorias");

  redirect("/admin/productos");
}

export async function eliminarProducto(formData: FormData) {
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
    throw new Error("No tenés permisos para eliminar productos.");
  }

  const productId = Number(formData.get("product_id"));

  if (!Number.isInteger(productId) || productId <= 0) {
    throw new Error("Identificador inválido.");
  }

  const { error } = await supabase
    .from("products")
    .delete()
    .eq("id", productId);

  if (error) {
    console.error(error);
    throw new Error("No se pudo eliminar el producto.");
  }

  revalidatePath("/");
  revalidatePath("/admin/productos");
  revalidatePath("/categorias");
}

export async function cambiarEstadoProducto(formData: FormData) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/admin/login");

  const {
    data: profile,
    error: profileError,
  } = await supabase
    .from("profiles")
    .select("role, is_active")
    .eq("user_id", user.id)
    .single();

  console.log("USUARIO:", user.id);
  console.log("ERROR AL BUSCAR PERFIL:", profileError);
  console.log("PERFIL:", profile);
  console.log("ROL DEL PERFIL:", profile?.role);
  console.log("ESTADO DEL PERFIL:", profile?.is_active);

  if (!profile || profile.role !== "admin" || !profile.is_active) {
    throw new Error(
      "No tenés permisos para cambiar el estado del producto."
    );
  }

  const productId = Number(formData.get("product_id"));
  const isActive = formData.get("is_active") === "true";

  console.log("PRODUCTO A MODIFICAR:", productId);
  console.log("NUEVO ESTADO:", isActive);

  if (!Number.isInteger(productId) || productId <= 0) {
    throw new Error("Identificador inválido.");
  }

  const { error } = await supabase
    .from("products")
    .update({ is_active: isActive })
    .eq("id", productId);

  if (error) {
    console.error(
      "ERROR AL CAMBIAR ESTADO DEL PRODUCTO:",
      JSON.stringify(error, null, 2)
    );

    throw new Error(
      `Error Supabase: ${error.message} | Código: ${error.code}`
    );
  }

  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/admin/productos");
  revalidatePath("/categorias");
}
