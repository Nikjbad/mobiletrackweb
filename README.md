# PhoneIntel AI

An AI-powered caller-identification platform: users look up a phone number and get an
AI-generated risk report built from public carrier data and community reports.

**This app deliberately does not, and cannot, expose live location, GPS, home addresses,
or any private/device data.** See "Legal & privacy design" below.

## What's real vs. what needs your keys

This is a complete, runnable codebase — not a mockup. To go live you provide your own
credentials for each third-party service (all have free tiers):

| Feature | Provider | Required? |
|---|---|---|
| Database | Any Postgres (Neon, Supabase, Railway) | Yes |
| Google sign-in | Google Cloud Console OAuth Client | Optional |
| Apple sign-in | Apple Developer Services ID | Optional |
| Email OTP delivery | Resend | Optional (logs code to console if missing) |
| Payments | Stripe | Optional (upgrade button errors gracefully if missing) |
| Rate limiting | Any Redis (Upstash free tier) | Optional (limiter no-ops if missing) |
| AI report generation | Anthropic API key | Optional (falls back to heuristic scoring) |
| Real carrier/line-type data | Twilio Lookup or Numverify | Optional (shows "Unknown" if missing) |

The app runs and is fully functional with **only a database configured** — every other
integration degrades gracefully to a working default.

## Setup

```bash
npm install
cp .env.example .env        # fill in DATABASE_URL at minimum
npx prisma migrate dev --name init
npm run dev
```

Visit `http://localhost:3000`.

To make yourself an admin (for `/admin`), after your first sign-in run:

```bash
npx prisma studio
# open the User table, set your row's `role` to ADMIN
```

## Deployment

1. Push this repo to GitHub.
2. Import it into Vercel.
3. Add all `.env` variables in Vercel's Project Settings → Environment Variables.
4. Point `DATABASE_URL` at a hosted Postgres instance (Neon/Supabase).
5. Run `npx prisma migrate deploy` against production once, then deploy.
6. In Stripe, add a webhook endpoint pointing at `https://yourdomain.com/api/webhooks/stripe`
   for `checkout.session.completed` and `customer.subscription.deleted`.

## Architecture

- **Frontend**: Next.js 14 App Router, Tailwind, React.
- **Backend**: Next.js API routes (Node runtime) — same repo, no separate server needed.
- **Database**: PostgreSQL via Prisma (`prisma/schema.prisma`).
- **Auth**: NextAuth — Google/Apple OAuth, email+password, and email OTP.
- **Payments**: Stripe Checkout + webhook sync to `User.plan`.
- **Rate limiting**: Redis fixed-window limiter (`lib/rateLimit.ts`), applied to lookups,
  OTP requests, and report submissions to deter abuse/scraping.
- **AI analysis**: `lib/aiAnalysis.ts` — normalizes the number, optionally calls a real
  carrier-lookup API, optionally asks Claude to summarize risk signals into a report, and
  always has a deterministic heuristic fallback so the feature never silently breaks.

## Legal & privacy design

By design, this platform:

- Never resolves or displays live GPS coordinates or real-time location.
- Never reveals home addresses or private contact/message data.
- Only uses public carrier metadata, user-submitted community reports, and (optionally)
  paid lookup APIs that themselves only return public carrier/line-type data.
- Rate-limits lookups and reports to reduce bulk scraping/abuse.
- Requires sign-in to submit or vote on community reports, for accountability.

If you operate this commercially, you are responsible for complying with your local
telecom, data-protection (e.g. GDPR/DPDP), and consumer-protection laws — this codebase
gives you the technical guardrails but not legal advice.
