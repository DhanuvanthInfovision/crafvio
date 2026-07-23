# Project Instructions

## Product

This repository contains an MVP AI utility platform for image processing
and AI content generation.

Read all files under `/docs` before implementing product features.

## Technology

- Next.js App Router
- TypeScript with strict mode
- Tailwind CSS
- shadcn/ui
- Supabase
- Cloudflare R2-compatible storage
- fal.ai
- Razorpay

## Engineering rules

- Never expose secret API keys in browser code.
- Validate all API input using Zod.
- Use server-side authorization for every paid operation.
- Record all AI jobs in the database.
- Use a credit ledger instead of modifying balances without records.
- Make payment and webhook handlers idempotent.
- Keep AI providers behind interfaces.
- Support mock providers during local development.
- Avoid unnecessary dependencies.
- Run linting and type checking after changes.

## User experience

- Mobile responsive.
- Clear before-and-after previews.
- Show credit cost before processing.
- Provide useful progress and error states.
- Do not require login before users can explore tools.
- Preserve accessibility and keyboard navigation.

## Scope

Prioritize the MVP requirements in `/docs`.
Do not implement post-MVP features unless required by the current task.