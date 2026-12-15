# Florenta Mulaku – Personal Portfolio

A responsive Next.js portfolio starter in Albanian, with a contact API and optional Supabase/PostgreSQL persistence.

## Requirements
- Node.js 20 or newer
- npm
- (Optional) Supabase project for storing contact messages

## Run locally
1. Extract the ZIP.
2. Open this folder in Visual Studio Code.
3. Open Terminal and run:

```bash
npm install
npm run dev
```

4. Open http://localhost:3000

## Add your profile photo
Place your portrait image at:

`public/images/profile.jpg`

The current hero contains a designed placeholder. To use your real portrait, replace the placeholder block in `app/page.tsx` with Next.js Image:

```tsx
import Image from "next/image";
// Then use:
<Image src="/images/profile.jpg" alt="Florenta Mulaku" width={420} height={520} priority />
```

## Connect Supabase (Backend)
1. Create a project at https://supabase.com.
2. In Supabase, open SQL Editor and run `supabase/schema.sql`.
3. Copy `.env.example` to `.env.local`.
4. Add your Supabase Project URL and anon/public key.
5. Restart the development server.

The contact form will then save submissions in `contact_messages`.

## Admin area
`/admin` is a demonstrative admin page only. It is **not protected yet**. Do not publish it as a private admin dashboard until authentication, server-side authorization and row-level security policies have been implemented. Never put a Supabase service-role key in browser-exposed variables.

## Personalization checklist
- Add the real profile photo.
- Add the CV PDF to `public` and create a download link.
- Add project screenshots, URLs and accurate descriptions.
- Confirm the exact list and proficiency level of technologies before presenting them as skills.
- Add learning videos and interactive resources when ready.
- Add an English translation if a bilingual site is required.

## Deployment
Deploy the project to Vercel by importing the GitHub repository. Add the same environment variables in Vercel project settings. Connect a custom domain if desired.

## Notes
The project uses the biographical information supplied in the conversation. The portfolio does not invent project URLs, employment duties beyond the supplied general description, or proficiency levels for individual programming languages.
