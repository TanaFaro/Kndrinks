
import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { error: "Datos del pedido inválidos." },
        { status: 400 }
      );
    }

    const {
      customerName,
      customerPhone,
      customerAddress,
      deliveryType,
      notes,
      items,
    } = body;

    if (
      typeof customerName !== "string" ||
      !customerName.trim() ||
      customerName.trim().length > 100 ||
      typeof customerPhone !== "string" ||
      !customerPhone.trim() ||
      customerPhone.trim().length > 30 ||
      !["delivery", "pickup"].includes(deliveryType) ||
      !Array.isArray(items) ||
      items.length === 0 ||
      items.length > 30
    ) {
      return NextResponse.json(
        { error: "Datos del pedido inválidos." },
        { status: 400 }
      );
    }

    if (
      deliveryType === "delivery" &&
      (typeof customerAddress !== "string" ||
        !customerAddress.trim() ||
        customerAddress.trim().length > 250)
    ) {
      return NextResponse.json(
        { error: "La dirección de entrega es inválida." },
        { status: 400 }
      );
    }

    if (
      typeof notes !== "undefined" &&
      (typeof notes !== "string" || notes.length > 1000)
    ) {
      return NextResponse.json(
        { error: "Las observaciones son inválidas." },
        { status: 400 }
      );
    }

    const invalidItems = items.some((item) => {
      if (!item || typeof item !== "object") return true;

      const id = Number(item.id);
      const quantity = Number(item.quantity);

      return (
        !Number.isSafeInteger(id) ||
        id <= 0 ||
        !Number.isSafeInteger(quantity) ||
        quantity <= 0 ||
        quantity > 1000
      );
    });

    if (invalidItems) {
      return NextResponse.json(
        { error: "Hay productos o cantidades inválidas." },
        { status: 400 }
      );
    }

    const supabase = createAdminClient();

    const { data, error } = await supabase.rpc("crear_pedido", {
      p_customer_name: customerName.trim(),
      p_customer_phone: customerPhone.trim(),
      p_customer_address:
        deliveryType === "delivery" ? customerAddress.trim() : "",
      p_delivery_type: deliveryType,
      p_notes: typeof notes === "string" ? notes.trim() : "",
      p_items: items.map((item) => ({
        product_id: Number(item.id),
        quantity: Number(item.quantity),
      })),
    });

    if (error) {
      console.error("Error al crear pedido:", error);

      return NextResponse.json(
        { error: "No se pudo registrar el pedido." },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      orderId: data,
    });
  } catch (error) {
    console.error("Error en la ruta de pedidos:", error);

    return NextResponse.json(
      { error: "Ocurrió un error al procesar el pedido." },
      { status: 500 }
    );
  }
}
