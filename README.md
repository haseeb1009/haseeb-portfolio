# Muhammad Haseeb — Portfolio

Personal portfolio website for **Muhammad Haseeb**, built with **Vite + React + TypeScript + Tailwind**.

## Local development

```sh
pnpm install
pnpm dev
```

## Build

```sh
pnpm build
pnpm preview
```

## Contact form (no email client)

This project can submit the contact form directly from the website (no `mailto:`) via an HTTP endpoint.

- **Option A (recommended on Vercel): built-in `/api/contact` (Resend)**
  - Create a Resend account + API key, and (optionally) verify your domain.
  - In Vercel → Project → Settings → Environment Variables, add:
    - `RESEND_API_KEY`
    - `CONTACT_TO_EMAIL` (where you want to receive messages)
    - `CONTACT_FROM_EMAIL` (optional; defaults to `Portfolio <onboarding@resend.dev>`)
  - Deploy — the frontend will automatically POST to `/api/contact` in production.

- **Option B (no backend): Formspree**
  - Create a form in Formspree and copy your endpoint URL (looks like `https://formspree.io/f/<id>`).
  - Copy `.env.example` to `.env` (git-ignored, never commit it) and set:

```sh
VITE_CONTACT_ENDPOINT=https://formspree.io/f/<your-id>
```

## Dev.to blog feed

Optionally set your Dev.to username (defaults to `haseeb1009`):

```sh
VITE_DEVTO_USERNAME=haseeb1009
```

## Tech stack

- React
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui
