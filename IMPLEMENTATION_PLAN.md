# Implementation Plan

## Product objective

Validate demand for fast, reliable AI outcome tools across image, video, and audio workflows with a low-friction public experience, a unified credit wallet, observable job processing, and clear upgrade boundaries.

The MVP includes:

- Marketing landing page and indexable tool pages
- Supabase authentication (Google and email magic link)
- User dashboard and recent job history
- An AI-first first-launch catalog: image cleanup/restoration/generation, short-video AI, captions, voice cleanup, and transcription
- Signed R2-compatible uploads and downloads
- Immutable credit ledger with atomic reservation, capture, and refund
- Normalized job processing behind provider interfaces
- Razorpay payment boundary with idempotent webhook fulfillment
- Mock providers for local development without credentials

## Phase 1 — Foundation and usable vertical slice

Status: Completed

1. Establish the Next.js App Router, strict TypeScript, Tailwind, and reusable UI foundation.
2. Create the responsive marketing page, authentication entry points, dashboard, tool catalog, and normalized tool workspace.
3. Add validated server APIs for signed uploads, job creation/status, credits, and payment-order placeholders.
4. Implement provider abstractions plus deterministic mock AI and storage providers when credentials are absent.
5. Add the PostgreSQL schema and migrations for profiles, jobs, job events, credit transactions, payments, model configurations, and usage limits.
6. Implement server-side credit reservation/capture/refund functions and idempotency constraints.
7. Add environment documentation, local setup instructions, tests, linting, type checking, and a production build.

Phase 1 acceptance:

- Anonymous visitors can explore every tool without signing in.
- The landing page and launch tool routes are responsive and accessible.
- A mock job can be created, polled, completed, and displayed through one normalized API contract.
- Paid jobs reserve credits before submission and refund reservations on failure.
- No provider credential is referenced by client-side modules.
- API bodies are validated with Zod and errors contain correlation identifiers.
- The schema supports every job and credit mutation as an auditable record.

## Phase 2 — Supabase and storage integration

1. Connect Supabase SSR auth with Google and magic-link callbacks.
2. Replace development identity with server-verified Supabase sessions.
3. Apply row-level security and ownership policies.
4. Implement S3-compatible R2 presigning, content validation, retention metadata, and immediate deletion.
5. Exercise the full upload-to-result flow against a development Supabase project and R2 bucket.

## Phase 3 — Live AI processing

1. Implement fal.ai adapters for background removal, upscaling, enhancement, object removal, generation, AI audio cleanup/transcription, and later video/PDF AI processors.
2. Add webhook verification or safe polling, normalized statuses, retries for transient failures, and cancellation where supported.
3. Record provider model, cost, latency, error category, and status transitions.
4. Add representative fixture-based smoke coverage for each tool and failure/refund paths.

## Phase 4 — Payments, abuse controls, and launch readiness

1. Implement Razorpay order creation and signed, idempotent webhook fulfillment.
2. Add one-time credit packs, payment history, and checkout states.
3. Add anonymous quotas, user quotas, Turnstile boundary, and global free-spend controls.
4. Add analytics/error-reporting boundaries, legal pages, deletion lifecycle, and operational alerts.
5. Complete desktop/mobile acceptance testing, security review, production configuration, and deployment.

## Architecture decisions

- Provider-specific model identifiers and pricing stay in database configuration, not client code.
- Browser code uploads directly only through short-lived signed URLs.
- Every paid operation is authorized server-side and starts with an atomic credit reservation.
- Credit balances are derived from immutable ledger entries; any cached balance is maintained transactionally.
- Jobs and status events are durable before provider submission.
- Idempotency keys protect job creation, payment order creation, and webhook fulfillment.
- Mock adapters preserve the same interfaces and normalized states as production adapters.
- Large binary payloads live in object storage; PostgreSQL stores ownership and searchable metadata.

## Verification gates

Every phase ends with:

- ESLint
- Strict TypeScript checking
- Unit and integration tests for new domain logic
- Production build
- Review that no server secret is imported into a client module
