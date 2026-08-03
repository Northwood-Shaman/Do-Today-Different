This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Stripe → Skool invite automation

When a customer completes a Stripe Checkout via one of the course Payment Links,
Stripe fires a `checkout.session.completed` webhook to `POST /api/skool-invite`.
The route verifies the signature, confirms the checkout came from a course
Payment Link, extracts the buyer's email, and sends it to Skool's Webhook plugin,
which emails the buyer a unique invite to the community. This replaces the old
manual Zapier flow.

See [`.env.example`](.env.example) for the four required environment variables.

### Deploy & wiring sequence

1. **Deploy to Vercel.** Push to the connected branch (or `vercel deploy`).
2. **Copy the deployed URL.** Your endpoint is
   `https://<your-deployment>/api/skool-invite`.
3. **Create the Stripe webhook.** In the Stripe Dashboard → Developers →
   Webhooks → *Add endpoint*, point it at the URL from step 2 and subscribe to
   the single event **`checkout.session.completed`**.
4. **Copy the signing secret.** Stripe shows a `whsec_…` value for the new
   endpoint — set it as `STRIPE_WEBHOOK_SECRET` in Vercel.
5. **Set the remaining env vars** in Vercel:
   - `STRIPE_SECRET_KEY` — placeholder/restricted key (the route never calls the
     Stripe API; do **not** use a live secret key).
   - `COURSE_PAYMENT_LINK_IDS` — the two course `plink_…` IDs, comma-separated.
   - `SKOOL_WEBHOOK_URL` — the Skool Webhook plugin URL (treat as a secret).
6. **Test in TEST MODE first.** Switch Stripe to test mode, create a test-mode
   checkout on **each** Payment Link tier, and confirm an invite arrives before
   going live. (You can also replay the event from the Stripe webhook's
   *Events* tab while watching the Vercel function logs.)
