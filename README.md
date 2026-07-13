# 📓 Marginly — Smart Student Notes Hub

A student notes app where every note can summarize itself. Built as a
major project covering full-stack auth, CRUD, an analytics dashboard,
and two AI integrations (Groq text + Groq Vision) plus transactional
email (Resend) — all wired through Supabase.

## ✨ Features

- **Supabase Authentication** — email/password sign up & sign in
- **Protected Routes** — `/app/*` pages redirect to `/login` if signed out
- **CRUD** — create, read, update, delete notes, scoped per-user with Row Level Security
- **Analytics Dashboard** — Recharts bar/line/pie charts (notes by subject, weekly activity, top tags) + stat cards
- **Landing Page** — dedicated marketing page with hero, features, CTA
- **Groq AI** — one-click AI summary + key points for any note
- **Groq Vision** — photograph a whiteboard/textbook page and extract the text into a new note
- **Resend** — "Email digest" button sends the user a stats summary email

## 🧱 Tech stack

| Layer | Choice |
|---|---|
| Frontend | React 18 + Vite (JSX), React Router, Tailwind CSS |
| Charts | Recharts |
| Auth + DB | Supabase (Postgres + Row Level Security) |
| AI (text) | Groq API — `llama-3.3-70b-versatile` |
| AI (vision) | Groq API — `llama-3.2-11b-vision-preview` |
| Email | Resend |
| Backend for AI/email | Supabase Edge Functions (Deno) — keeps API keys server-side |

## 📂 Project structure

```
smart-student-notes-hub/
├── src/
│   ├── components/       # Navbar, NoteCard, NoteModal, ProtectedRoute, StatCard, Loader
│   ├── context/          # AuthContext (Supabase session)
│   ├── hooks/            # useNotes (CRUD)
│   ├── lib/               # supabaseClient.js, api.js (edge function calls)
│   ├── pages/             # Landing, Login, Signup, Notes, Scan, Analytics, NotFound
│   ├── App.jsx
│   └── main.jsx
├── supabase/
│   ├── schema.sql                    # tables + RLS policies
│   └── functions/
│       ├── _shared/utils.ts          # CORS + auth helper
│       ├── groq-summarize/index.ts   # Groq text summarization
│       ├── groq-vision/index.ts      # Groq Vision OCR
│       └── send-digest/index.ts      # Resend email
├── .env.example
└── package.json
```

## 🚀 Local setup

### 1. Install dependencies

```bash
npm install
```

### 2. Create a Supabase project

1. Go to [supabase.com](https://supabase.com) → New project.
2. In the SQL editor, run the contents of `supabase/schema.sql`. This creates
   the `notes` table and Row Level Security policies (each user can only
   see/edit their own notes).
3. In **Project Settings → API**, copy your **Project URL** and **anon public key**.

### 3. Configure environment variables

```bash
cp .env.example .env
```

Fill in:

```
VITE_SUPABASE_URL=https://YOUR-PROJECT-REF.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```

### 4. Deploy the Edge Functions (for Groq + Resend)

The Groq and Resend API keys must **never** be shipped to the browser, so
all AI + email calls go through Supabase Edge Functions.

```bash
npm install -g supabase
supabase login
supabase link --project-ref YOUR-PROJECT-REF

# Set secrets (server-side only)
supabase secrets set GROQ_API_KEY=gsk_your_groq_key
supabase secrets set RESEND_API_KEY=re_your_resend_key
supabase secrets set RESEND_FROM="Marginly <onboarding@resend.dev>"

# Deploy
supabase functions deploy groq-summarize
supabase functions deploy groq-vision
supabase functions deploy send-digest
```

> Get a free Groq API key at [console.groq.com](https://console.groq.com).
> Get a free Resend API key at [resend.com](https://resend.com) (you can
> send from `onboarding@resend.dev` without verifying a domain while testing).

### 5. Run locally

```bash
npm run dev
```

Visit `http://localhost:5173`.

## 🌐 Deployment

**Frontend (Vercel / Netlify):**

```bash
npm run build
```

Push to GitHub, then import the repo in Vercel/Netlify. Add the two
`VITE_SUPABASE_*` environment variables in the hosting dashboard.
Set the build command to `npm run build` and the output directory to `dist`.

**Backend:** the Edge Functions live on Supabase itself (see step 4 above) —
nothing else to deploy.

After deploying, update this README with your live URL:

> **Live demo:** `https://your-app.vercel.app`

## 🗄️ Database schema

See `supabase/schema.sql`. Summary:

```
notes
├── id            uuid, primary key
├── user_id       uuid, references auth.users(id)
├── title         text
├── content       text
├── subject       text            -- Math / Science / History / Language / General
├── tags          text[]
├── ai_summary    text            -- filled in by Groq
├── source        text            -- 'manual' | 'scan'
├── created_at    timestamptz
└── updated_at    timestamptz
```

Row Level Security ensures `auth.uid() = user_id` on every select/insert/update/delete.

## 🔑 Environment variable reference

| Variable | Where | Purpose |
|---|---|---|
| `VITE_SUPABASE_URL` | Frontend `.env` | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Frontend `.env` | Supabase anon public key |
| `GROQ_API_KEY` | Supabase secret | Groq AI + Groq Vision calls |
| `GROQ_TEXT_MODEL` | Supabase secret (optional) | Defaults to `llama-3.3-70b-versatile` |
| `GROQ_VISION_MODEL` | Supabase secret (optional) | Defaults to `llama-3.2-11b-vision-preview` |
| `RESEND_API_KEY` | Supabase secret | Sending digest emails |
| `RESEND_FROM` | Supabase secret | "From" address for emails |

## 📌 Notes for graders / reviewers

- Auth: `src/context/AuthContext.jsx`
- Protected routes: `src/components/ProtectedRoute.jsx`, wired in `src/App.jsx`
- CRUD: `src/hooks/useNotes.js`, used in `src/pages/Notes.jsx`
- Analytics dashboard (Recharts): `src/pages/Analytics.jsx`
- Landing page: `src/pages/Landing.jsx`
- Groq AI: `supabase/functions/groq-summarize`, called from `src/lib/api.js`
- Groq Vision: `supabase/functions/groq-vision`, used in `src/pages/Scan.jsx`
- Resend: `supabase/functions/send-digest`, triggered from `src/pages/Notes.jsx`
