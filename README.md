# MedMate KMTC

AI medical education platform for KMTC clinical medicine, nursing, pharmacy, and laboratory sciences students.

## Stack

- Next.js App Router, TypeScript, and Tailwind CSS
- Supabase Auth and database
- Google Gemini API for tutoring and past paper explanations
- Netlify hosting

## Local setup

1. Run `npm install`.
2. Copy `.env.example` to `.env.local` and fill in your Supabase and Gemini values.
3. Run `supabase/schema.sql` in your Supabase project's SQL editor.
4. Run `npm run dev -- --port 3001` and open `http://localhost:3001`.

Get a Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey). Keep the key in `GEMINI_API_KEY` on the server. `GEMINI_MODEL` optionally overrides the default `gemini-2.5-flash` model.

## Deploy to Netlify

1. Put the project in a GitHub repository. Keep `.env.local` out of the repository.
2. In Netlify, add a project from your Git repository. Netlify detects Next.js and uses the build settings in `netlify.toml`.
3. Add these environment variables in the Netlify project settings before deploying.
   - `GEMINI_API_KEY` with your Gemini key
   - `GEMINI_MODEL` with `gemini-2.5-flash` if you want to set the model explicitly
   - `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` from Supabase
   - `NEXT_PUBLIC_APP_URL` with your Netlify site URL, such as `https://your-site.netlify.app`
4. Deploy the project. In Supabase Auth URL settings, set the site URL to your Netlify URL and allow the callback URL `https://your-site.netlify.app/auth/callback`.
5. Run `supabase/schema.sql` in the Supabase SQL editor if you have not already done so.

If your Netlify URL changes, update `NEXT_PUBLIC_APP_URL` and the Supabase Auth URLs, then redeploy.
