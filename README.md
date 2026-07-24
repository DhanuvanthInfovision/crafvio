# PixelForge MVP

PixelForge is an AI-first utility platform built with Next.js App Router,
strict TypeScript, Tailwind CSS, shadcn-style components, Supabase, R2-compatible
storage, fal.ai, Razorpay boundaries, and Zod.

Phase 1 includes the responsive marketing site, authentication entry points,
dashboard, launch tool workspaces, signed mock uploads, normalized mock jobs,
provider abstractions, credit/payment boundaries, and the PostgreSQL migration.

The first launch surface is focused on everyday AI outcomes users are more
likely to pay for:

- Image AI: background remover, background changer, image upscaler, image
  enhancer, face enhancer, object remover, old-photo restoration, AI image
  generator with optional reference editing, and product-background generator
- Video AI: image-to-video, text-to-video, video-to-video, video enhancer,
  video background remover, and automatic subtitles
- Audio AI: noise remover and speech-to-text

## Local setup

Requirements:

- Node.js 22.13 or newer
- npm
- Optional Supabase project for authentication and PostgreSQL
- Optional Cloudflare R2, fal.ai, and Razorpay credentials

Install and start:

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000`.

When credentials are absent, PixelForge uses deterministic mock AI responses,
a short-lived local signed-upload route, a five-credit demo wallet, and a
disabled payment boundary. Provider secrets are only read by server modules.

## Database

Create a Supabase project, then apply:

```text
supabase/migrations/202607230001_initial_mvp.sql
```

The migration creates profiles, jobs, job events, an immutable credit ledger,
payments, model configuration, usage limits, Row Level Security policies, a
five-credit signup grant, and transactional reservation/capture/refund
functions.

Never call the credit functions from browser code. Paid job authorization,
credit reservation, provider submission, capture, and refunds belong in trusted
server handlers using a verified Supabase session.

## External services

- Supabase Auth: configure email magic links and Google OAuth, then add the local
  and deployed callback URLs in the Supabase dashboard.
- R2: create a private bucket and configure CORS for direct signed `PUT`
  uploads. Use short upload/download expirations and an automatic lifecycle.
- fal.ai: keep `FAL_KEY` server-only. Model IDs and retail credit costs belong
  in `model_configs`, not client code.
- Razorpay: configure order credentials and a webhook secret. Fulfillment must
  verify the signature and insert the payment/ledger transaction exactly once.

## Quality checks

```bash
npm run lint
npm run typecheck
npm run test:unit
npm run build
```

The complete phased roadmap and acceptance gates are in
`IMPLEMENTATION_PLAN.md`.
