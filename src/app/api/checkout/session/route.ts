import Stripe from "stripe";
import { z } from "zod";

const cartItemSchema = z.object({
  name: z.string().min(1),
  quantity: z.number().int().positive(),
  unitPrice: z.number().positive(),
  currency: z.string().default("USD"),
});

const payloadSchema = z.object({
  items: z.array(cartItemSchema).min(1),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = payloadSchema.safeParse(body);

    if (!parsed.success) {
      return Response.json({ message: "Cart payload is invalid." }, { status: 400 });
    }

    if (!process.env.STRIPE_SECRET_KEY) {
      return Response.json(
        { message: "Checkout unavailable in demo environment." },
        { status: 503 },
      );
    }

    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      success_url: `${siteUrl}/shop?checkout=success`,
      cancel_url: `${siteUrl}/shop?checkout=cancelled`,
      line_items: parsed.data.items.map((item) => ({
        quantity: item.quantity,
        price_data: {
          currency: item.currency.toLowerCase(),
          unit_amount: Math.round(item.unitPrice * 100),
          product_data: {
            name: item.name,
          },
        },
      })),
    });

    return Response.json({ checkoutUrl: session.url });
  } catch {
    return Response.json({ message: "Unable to start checkout." }, { status: 500 });
  }
}
