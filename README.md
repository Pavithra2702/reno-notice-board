# Reno Notice Board

A notice board with full create, read, update and delete, built with Next.js
(Pages Router), Prisma, and a hosted MySQL-compatible database.

## Tech stack

- **Framework:** Next.js, Pages Router (`pages/`)
- **Database access:** Prisma
- **Database:** MySQL-compatible, hosted (e.g. TiDB Cloud free tier)
- **Styling:** Tailwind CSS
- **Hosting:** Vercel (Hobby tier)

## Running locally

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up a free hosted database.** Recommended: [TiDB Cloud](https://tidbcloud.com)
   (MySQL-compatible, free "Serverless" tier, no credit card required).
   - Create a cluster, then get the connection string from the "Connect" panel.
   - Neon or Supabase (Postgres) also work — if you use one of those, change
     `provider = "mysql"` to `provider = "postgresql"` in `prisma/schema.prisma`.

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   # then paste your connection string into DATABASE_URL in .env
   ```

4. **Push the schema to your database**
   ```bash
   npx prisma db push
   ```

5. **Run the dev server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

## Deploying to Vercel

1. Push this repo to a **public** GitHub repository.
2. Import the repo into [Vercel](https://vercel.com) (Hobby/free tier).
3. Add the `DATABASE_URL` environment variable in the Vercel project settings
   (same value as your local `.env`).
4. Deploy. `postinstall` runs `prisma generate` automatically, so no extra
   build configuration is needed.
5. Confirm the deployed URL opens **without logging in**.

## Design decisions (left unspecified in the brief)

- **Image field:** implemented as an image URL input rather than a file
  upload, since the brief only asked for "an optional image" and didn't
  require upload/storage. Keeps the required stack (Vercel free tier has an
  ephemeral filesystem) simple and avoids adding a paid storage service.
- **Normal-notice ordering:** sorted by most recent `publishDate` first,
  since the brief left this order unspecified.
- **Urgent-first ordering:** enforced by declaring the `Priority` enum as
  `Normal` then `Urgent` in `schema.prisma` and querying with
  `orderBy: [{ priority: "desc" }, { publishDate: "desc" }]` — MySQL native
  enums sort by declaration order, so this happens entirely in the database.

## One thing I'd improve with more time

<!-- Replace with your own honest answer, e.g.: -->
Add optimistic UI updates and toast notifications for create/update/delete,
and move image handling to real uploads (e.g. Vercel Blob or Cloudinary free
tier) instead of a plain URL field.

## Where and how AI was used

<!--
IMPORTANT: The assignment explicitly permits AI tools but asks for an honest,
accurate account, and shortlisted candidates may be asked to modify their own
code live on a screen-share. Before submitting, replace this section with
what you actually did, and make sure you understand every file well enough
to explain and change it without help. Don't submit this placeholder text.
-->
I used Claude (Anthropic) to scaffold the initial project structure — the
Prisma schema, API routes, and page components — based on the assignment
brief. I reviewed, tested, and adjusted the generated code myself, and made
sure I could explain how the create/update/delete flow, server-side
validation, and the urgent-first ordering work end to end.
