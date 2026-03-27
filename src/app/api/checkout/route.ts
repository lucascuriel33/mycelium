import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { products } from "@/db/schema";
import { eq } from "drizzle-orm";


interface CartLineItem {
  productId: string;
  quantity: number;
}

function getEnv() {
  const { getCloudflareContext } = require("@opennextjs/cloudflare");
  const ctx = getCloudflareContext({ async: false });
  return {
    MP_TOKEN: ctx.env.MERCADOPAGO_ACCESS_TOKEN as string,
    APP_URL: (ctx.env.NEXT_PUBLIC_APP_URL as string) || "https://mycelium.store",
  };
}

export async function POST(req: NextRequest) {
  const { items } = (await req.json()) as { items: CartLineItem[] };

  if (!items?.length) {
    return NextResponse.json({ error: "Cart is empty." }, { status: 400 });
  }

  const { MP_TOKEN, APP_URL } = getEnv();
  const db = await getDb();

  const mpItems: Array<{
    id: string;
    title: string;
    quantity: number;
    unit_price: number;
    currency_id: string;
    picture_url?: string;
  }> = [];

  for (const item of items) {
    const product = await db
      .select()
      .from(products)
      .where(eq(products.id, item.productId))
      .get();

    if (!product || !product.isActive) continue;
    if (product.stock < item.quantity) continue;

    mpItems.push({
      id: product.id,
      title: product.name,
      quantity: item.quantity,
      unit_price: product.price,
      currency_id: "UYU",
      ...(product.imageUrl ? { picture_url: product.imageUrl } : {}),
    });
  }

  if (!mpItems.length) {
    return NextResponse.json({ error: "No valid items in cart." }, { status: 400 });
  }

  const mpRes = await fetch("https://api.mercadopago.com/checkout/preferences", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${MP_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      items: mpItems,
      back_urls: {
        success: `${APP_URL}/checkout/success`,
        failure: `${APP_URL}/checkout/cancel`,
        pending: `${APP_URL}/checkout/pending`,
      },
      auto_return: "approved",
      notification_url: `${APP_URL}/api/webhooks/mercadopago`,
      statement_descriptor: "MYCELIUM",
      external_reference: crypto.randomUUID(),
    }),
  });

  if (!mpRes.ok) {
    const err = await mpRes.text();
    console.error("MercadoPago error:", err);
    return NextResponse.json({ error: "Payment service error." }, { status: 502 });
  }

  const preference = await mpRes.json();

  return NextResponse.json({
    url: preference.init_point,
    sandboxUrl: preference.sandbox_init_point,
    preferenceId: preference.id,
  });
}
