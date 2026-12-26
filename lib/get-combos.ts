import { supabase } from "./supabase";

export async function getCombos() {
  const { data, error } = await supabase
    .from("products")
    .select("id, name, description, price, stock, image_url, is_featured")
    .eq("is_combo", true)
    .eq("is_active", true)
    .order("sort_order", { ascending: true });

  if (error) {
    console.error("Error al obtener combos:", error);
    return [];
  }

  return data;
}