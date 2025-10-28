# Wera — Job Hunt Tracker (MVP)

This is a Next.js (App Router) + TailwindCSS scaffold for Wera — a job hunt tracker that integrates Supabase and OpenAI for AI-powered cover letters.

Quick start

1. Install dependencies:

   npm install

2. Copy env vars into `.env.local`:

   NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key # optional (server-side writes)
   OPENAI_API_KEY=sk-...

3. Run dev server:

   npm run dev

What I created

- Next.js app (App Router) with pages: `/`, `/auth`, `/dashboard`, `/dashboard/add`, `/dashboard/[id]`
- Tailwind CSS setup
- Supabase client at `lib/supabaseClient.ts`
- API route `pages/api/generate-cover-letter.ts` that calls OpenAI and saves generated letters to Supabase (uses service role key)

Notes

- This is an initial scaffold with placeholder UI. You'll need to install dependencies and provide env vars to fully test Supabase and OpenAI flows.
- Next steps: wire Supabase Auth, create DB tables (`jobs`, `cover_letters`), implement Add Job form submit, and improve UI components.
