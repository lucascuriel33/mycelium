import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { products } from "@/db/schema";
import { eq, sql } from "drizzle-orm";
import { getCloudflareContext } from "@opennextjs/cloudflare";

// 1. Force Next.js to treat this as a dynamic route, skipping static prerendering

// 2. Make the token getter async and use the async context
async function getMPToken(): Promise<string> {
  const ctx = await getCloudflareContext({ async: true });
  return ctx.env.MERCADOPAGO_ACCESS_TOKEN as string;
}

export async function POST(req: NextRequest) {
  const body = await req.json();

  if (body.type !== "payment" && body.action !== "payment.created") {
    return NextResponse.json({ received: true });
  }

  const paymentId = body.data?.id;
  if (!paymentId) {
    return NextResponse.json({ error: "No payment ID" }, { status: 400 });
  }

  // 3. Await the token since the function is now async
  const token = await getMPToken();

  const paymentRes = await fetch(
    `https://api.mercadopago.com/v1/payments/${paymentId}`,
    { headers: { Authorization: `Bearer ${token}` } }
  );

  if (!paymentRes.ok) {
    console.error("Failed to fetch payment:", await paymentRes.text());
    return NextResponse.json({ error: "Payment fetch failed" }, { status: 502 });
  }

  const payment = await paymentRes.json();

  if (payment.status !== "approved") {
    console.log(`Payment ${paymentId} status: ${payment.status} — skipping`);
    return NextResponse.json({ received: true, status: payment.status });
  }

  console.log(`Payment ${paymentId} approved. Amount: ${payment.transaction_amount} ${payment.currency_id}`);

  try {
    const db = await getDb();
    const items = payment.additional_info?.items || [];

    for (const item of items) {
      if (item.id && item.quantity) {
        await db
          .update(products)
          .set({ stock: sql`MAX(0, ${products.stock} - ${parseInt(item.quantity)})` })
          .where(eq(products.id, item.id));
      }
    }
  } catch (err) {
    console.error("Stock update error:", err);
  }

  return NextResponse.json({ received: true, status: "approved" });
}

export async function GET() {
  return NextResponse.json({ status: "ok" });
}