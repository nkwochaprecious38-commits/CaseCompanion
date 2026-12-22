import Stripe from "stripe";
import { adminClient } from "@/lib/supabase/admin";
import { PLANS } from "@/lib/plans";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET, key = process.env.STRIPE_SECRET_KEY, db = adminClient();
  if (!secret || !key || !db) return new Response("Billing webhook is not configured", { status: 503 });
  const stripe = new Stripe(key);
  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(await req.text(), req.headers.get("stripe-signature") ?? "", secret);
  } catch {
    return new Response("Invalid signature", { status: 400 });
  }
  const check = ({ error }: { error: unknown }) => { if (error) throw error; };
  const periodEnd = (s: Stripe.Subscription) => new Date(s.items.data[0].current_period_end * 1000).toISOString();

  if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
    const s = event.data.object;
    const userId = s.client_reference_id;
    const plan = PLANS.find((p) => p.price * 100 === s.amount_subtotal);
    if (s.payment_status !== "paid" || !userId || !plan) return Response.json({ ignored: true });
    let end = new Date(Date.now() + 31 * 864e5).toISOString(); // one-time payment: one month of access
    const subId = typeof s.subscription === "string" ? s.subscription : s.subscription?.id;
    if (subId) end = periodEnd(await stripe.subscriptions.retrieve(subId));
    check(await db.from("cc_subscriptions").upsert({
      user_id: userId, plan: plan.id, status: "active", current_period_end: end,
      stripe_customer_id: typeof s.customer === "string" ? s.customer : null,
      stripe_subscription_id: subId ?? null, updated_at: new Date().toISOString(),
    }));
    check(await db.from("cc_notifications").insert({ user_id: userId, message: `Your ${plan.name} plan is active.`, href: "/billing" }));
  } else if (event.type === "customer.subscription.updated" || event.type === "customer.subscription.deleted") {
    const sub = await stripe.subscriptions.retrieve(event.data.object.id); // current state, not event order
    const plan = PLANS.find((p) => p.price * 100 === sub.items.data[0].price.unit_amount);
    check(await db.from("cc_subscriptions").update({
      status: sub.status, current_period_end: periodEnd(sub), ...(plan && { plan: plan.id }), updated_at: new Date().toISOString(),
    }).eq("stripe_subscription_id", sub.id));
  }
  return Response.json({ received: true });
}
