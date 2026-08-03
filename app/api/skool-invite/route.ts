import Stripe from "stripe";

// Stripe's signature verification (constructEvent) uses Node's crypto, so this
// route must run on the Node.js runtime, not the Edge runtime.
export const runtime = "nodejs";

// Webhooks must never be cached/statically optimized.
export const dynamic = "force-dynamic";

const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
const skoolWebhookUrl = process.env.SKOOL_WEBHOOK_URL;

// The two course Payment Links (basic + calls tier) live here as a
// comma-separated list of plink_… IDs. Parse once at startup into a clean array.
const allowedPaymentLinkIds = (process.env.COURSE_PAYMENT_LINK_IDS ?? "")
  .split(",")
  .map((id) => id.trim())
  .filter(Boolean);

// constructEvent never calls the Stripe API, so a placeholder/restricted key is
// fine here — it's only required to instantiate the SDK.
const stripe = stripeSecretKey ? new Stripe(stripeSecretKey) : null;

export async function POST(req: Request) {
  if (!stripe || !webhookSecret) {
    console.error(
      "[skool-invite] Missing STRIPE_SECRET_KEY or STRIPE_WEBHOOK_SECRET"
    );
    return new Response("Server misconfigured", { status: 500 });
  }

  // Read the RAW body — must NOT JSON-parse before verifying the signature.
  const body = await req.text();
  const signature = req.headers.get("stripe-signature");

  if (!signature) {
    console.error("[skool-invite] Missing stripe-signature header");
    return new Response("Missing stripe-signature header", { status: 400 });
  }

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error(`[skool-invite] Signature verification failed: ${message}`);
    return new Response("Webhook signature verification failed", {
      status: 400,
    });
  }

  // Only act on completed checkouts. Ack everything else so Stripe stops sending.
  if (event.type !== "checkout.session.completed") {
    console.log(`[skool-invite] Ignoring event type ${event.type}`);
    return new Response("Ignored", { status: 200 });
  }

  const session = event.data.object as Stripe.Checkout.Session;

  // The webhook fires for EVERY completed checkout on the account. Only invite
  // for purchases that originated from one of the course Payment Links.
  const paymentLinkId =
    typeof session.payment_link === "string"
      ? session.payment_link
      : session.payment_link?.id ?? null;

  if (!paymentLinkId || !allowedPaymentLinkIds.includes(paymentLinkId)) {
    console.log(
      `[skool-invite] Skipping session ${session.id}: payment_link ${
        paymentLinkId ?? "none"
      } is not a course link`
    );
    return new Response("Not a course purchase", { status: 200 });
  }

  const email =
    session.customer_details?.email ?? session.customer_email ?? null;

  // A matching course purchase with no email is a dead end — ack so Stripe
  // doesn't retry a hopeless event.
  if (!email) {
    console.error(
      `[skool-invite] No email on course session ${session.id} (plink ${paymentLinkId}); acking without invite`
    );
    return new Response("No email on session", { status: 200 });
  }

  if (!skoolWebhookUrl) {
    console.error("[skool-invite] Missing SKOOL_WEBHOOK_URL");
    return new Response("Server misconfigured", { status: 500 });
  }

  // Skool's Webhook plugin rejects GET (405) — it expects a POST. We send the
  // email as a query param (the full URL is the credential — never log it) AND
  // in a JSON body, so Skool can read it whichever way it expects. Emails can
  // contain "+", so always encodeURIComponent the query param.
  const inviteUrl = `${skoolWebhookUrl}?email=${encodeURIComponent(email)}`;
  const skoolRes = await fetch(inviteUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });

  if (!skoolRes.ok) {
    const detail = await skoolRes.text().catch(() => "");
    console.error(
      `[skool-invite] Skool webhook failed (${skoolRes.status}) for ${email} on session ${session.id}: ${detail.slice(
        0,
        200
      )}`
    );
    // Throw so the route returns 500 and Stripe auto-retries this transient
    // failure.
    throw new Error(`Skool webhook returned ${skoolRes.status}`);
  }

  console.log(
    `[skool-invite] Invited ${email} (session ${session.id}, plink ${paymentLinkId})`
  );
  return new Response("Invited", { status: 200 });
}
