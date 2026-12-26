
"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function actualizarProducto(formData: FormData) {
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
    throw new Error("No tenés permisos para editar productos.");
  }

  const productId = Number(formData.get("product_id"));
  const name = String(formData.get("name") || "").trim();
  const categoryId = Number(formData.get("category_id"));
  const description = String(formData.get("description") || "").trim();
  const price = Number(formData.get("price"));
  const stock = Number(formData.get("stock"));
  const imageUrl = String(formData.get("image_url") || "").trim();

  const isFeatured = formData.get("is_featured") === "on";
  const isCombo = formData.get("is_combo") === "on";

  if (
    !Number.isInteger(productId) ||
    productId <= 0 ||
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
      .neq("id", productId)
      .maybeSingle();

    if (!existing) break;

    suffix++;
    slug = `${baseSlug}-${suffix}`;
  }

  const { error } = await supabase
    .from("products")
    .update({
      name,
      slug,
      category_id: categoryId,
      description: description || null,
      price,
      stock,
      image_url: imageUrl || null,
      is_featured: isFeatured,
      is_combo: isCombo,
    })
    .eq("id", productId);

  if (error) {
    console.error("Error al actualizar producto:", error);
    throw new Error("No se pudo actualizar el producto.");
  }

  revalidatePath("/");
  revalidatePath("/admin/productos");
  revalidatePath("/categorias");

  redirect("/admin/productos");
}
