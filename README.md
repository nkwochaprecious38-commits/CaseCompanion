# CaseCompanion

Case management and AI drafting for plaintiff law firms. Next.js, TypeScript, Tailwind, Supabase, Gemini, Stripe.

## Status
- Built: sign up / sign in / sign out / password reset, protected routes, intake (with public web form and AI scoring),
  cases, documents, chronology, damages, demand and discovery drafting, case assistant, communications log,
  deadlines, tasks, analytics, notifications, settings, billing and usage limits.
- **Not yet built:** the full marketing website. `/` is an interim entry page until the reference design has been audited.
- Not included: multi-user firm accounts, telephone/voice intake, case-law research, third-party integrations.

## Setup
1. Run `supabase/migrations/0001_casecompanion.sql` in the Supabase SQL editor.
2. In Supabase > Authentication > URL configuration, set the Site URL to your domain and add `https://YOUR-DOMAIN/auth/confirm` to the redirect URLs.
3. Copy `.env.example` to `.env.local` and fill it in.
4. `npm ci && npm run dev`

## Environment variables
| Variable | Needed for |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Email links and the intake form address |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Everything |
| `NEXT_PUBLIC_STRIPE_LINK_SOLO/PRACTICE/FIRM` | Upgrade buttons ($47 / $57 / $97) |
| `SUPABASE_SERVICE_ROLE_KEY` | Activating paid plans, refunding failed AI actions |
| `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` | Payment confirmation |
| `GEMINI_API_KEY`, `GEMINI_MODEL` | AI features |

`NEXT_PUBLIC_*` values are fixed at build time: rebuild after changing them.

## Payments
Add a Stripe webhook to `https://YOUR-DOMAIN/api/stripe/webhook` for `checkout.session.completed`,
`checkout.session.async_payment_succeeded`, `customer.subscription.updated` and `customer.subscription.deleted`.
Plans are matched by price (47, 57, 97), so the payment links must charge those amounts in USD.
A redirect from Stripe never activates a plan. To activate one by hand after checking Stripe:

```sql
insert into public.cc_subscriptions (user_id, plan, status, current_period_end)
select id, 'solo', 'active', now() + interval '31 days' from auth.users where email = 'customer@example.com'
on conflict (user_id) do update set plan = excluded.plan, status = 'active', current_period_end = excluded.current_period_end;
```

## Deploy on Hostinger
Use a plan with Node.js web apps (or a VPS). Import this GitHub repository, choose Next.js, Node 22,
build command `npm run build`, start command `npm start`, and add the variables above. Use HTTPS.

## Tests
`supabase/tests/` checks row level security and usage limits on a plain local Postgres:
`psql -v ON_ERROR_STOP=1 -f supabase/tests/stub.sql -f supabase/migrations/0001_casecompanion.sql -f supabase/tests/rls.sql`
