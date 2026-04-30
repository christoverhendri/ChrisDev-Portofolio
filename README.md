# ChrisDev Portfolio

Portfolio website for Christoper Hendri Wijaya — Data Scientist & AI Engineer.

**Theme:** Black & Gold luxury dark aesthetic  
**Stack:** Next.js 14 · TypeScript · Tailwind CSS · Framer Motion · Vercel KV

---

## Getting Started (Local Development)

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
cp .env.example .env.local
# Edit .env.local and fill in ADMIN_PASSWORD and JWT_SECRET

# 3. Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

> **Note:** Without KV env vars, the app reads from `/data/seed.json`.  
> Perfect for local dev — no database needed.

---

## Deploy to Vercel

### Step 1 — Push to GitHub

```bash
git init
git add .
git commit -m "initial commit"
git remote add origin https://github.com/YOUR_USERNAME/chrisdev-portfolio.git
git push -u origin main
```

### Step 2 — Create Vercel Project

1. Go to [vercel.com](https://vercel.com) → **Add New Project**
2. Import your GitHub repository
3. Framework: **Next.js** (auto-detected)
4. Click **Deploy**

### Step 3 — Add Environment Variables

In **Vercel Dashboard → Settings → Environment Variables**, add:

| Key | Value |
|-----|-------|
| `ADMIN_PASSWORD` | Your chosen admin password |
| `JWT_SECRET` | Random 32+ char string (run `openssl rand -hex 32`) |

### Step 4 — Set Up Vercel KV (for Admin Panel)

1. Vercel Dashboard → **Storage** → **Create Database** → **KV**
2. Name it anything (e.g. `chrisdev-kv`)
3. Click **Connect to Project** → select your project
4. Vercel automatically adds `KV_REST_API_URL` and `KV_REST_API_TOKEN`

Done! Admin panel at `yoursite.vercel.app/admin` will now persist data.

---

## Admin Panel Usage

1. Go to `/admin` on your deployed site
2. Enter your `ADMIN_PASSWORD`
3. Choose tab: **Project**, **Education**, or **Certification**
4. Fill in the form and click Add
5. Changes appear on the homepage within ~60 seconds (revalidation)

To delete an item, click the trash icon next to it.

---

## Folder Structure

```
chrisdev-portfolio/
├── app/
│   ├── page.tsx              ← Homepage (Server Component)
│   ├── layout.tsx
│   ├── globals.css
│   ├── admin/
│   │   ├── page.tsx          ← Login page
│   │   └── dashboard/
│   │       └── page.tsx      ← Admin dashboard (auth-gated)
│   └── api/
│       ├── auth/route.ts     ← Login / logout
│       ├── projects/route.ts
│       ├── education/route.ts
│       └── certifications/route.ts
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx              ← Particle canvas animation
│   ├── About.tsx
│   ├── Projects.tsx          ← Filter by category
│   ├── ProjectCard.tsx
│   ├── Experience.tsx        ← Animated timeline
│   ├── Education.tsx
│   ├── Certifications.tsx
│   ├── Contact.tsx
│   └── AdminForm.tsx         ← Full admin UI
├── lib/
│   ├── db.ts                 ← Vercel KV + JSON fallback
│   └── auth.ts               ← JWT auth helpers
├── data/
│   └── seed.json             ← Default data (shown without KV)
├── .env.example
├── vercel.json
└── README.md
```

---

## Customization

- **Profile info:** Edit `components/Hero.tsx` and `components/About.tsx`
- **Default data:** Edit `data/seed.json` (shown in dev + before KV is set up)
- **Colors:** All gold/black tokens are in `tailwind.config.ts`
- **Fonts:** Loaded via Google Fonts in `app/globals.css`
