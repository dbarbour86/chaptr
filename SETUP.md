# Setup Guide - Supabase Integration (Phase 2)

This document outlines how to configure, seed, test, and deploy the Supabase database layer for **Chaptr**.

---

## 1. Create a Supabase Project

1. Go to [Supabase](https://supabase.com) and log in or create a free account.
2. Click **New Project** and select your organization.
3. Configure the project name (e.g., `chaptr`), database password, and region. Click **Create New Project**.
4. Wait a few minutes for the database nodes to provision.

---

## 2. Configure Environment Variables

1. Once provisioned, navigate to **Project Settings** > **API** in the sidebar.
2. Copy the following keys:
   - **Project URL** (found under `Project API keys` / URL)
   - **anon public** key (found under `Project API keys` / `service_role` and `anon`)
3. Create a local `.env.local` file in your project root by copying the template:
   ```bash
   cp .env.local.example .env.local
   ```
4. Paste your keys:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```

*Note: If these env variables are missing or default to the placeholder values, Chaptr will automatically fall back to loading demo data from localStorage, preventing compile crashes.*

---

## 3. Run the Database Schema & Seed Data

You can initialize the tables and seed default profile data using Supabase's SQL Editor:

1. In the Supabase dashboard sidebar, click **SQL Editor**.
2. Click **New Query** to create a blank editor sheet.
3. Copy the contents of [/supabase/schema.sql](file:///C:/Projects/Chaptr/supabase/schema.sql).
4. Paste the SQL block into the editor and click **Run**.
5. The console output should indicate successful queries, establishing:
   - `profiles` table
   - `books` table
   - Indices and updated_at triggers
   - Initial seeded creator profile for **Bert Kreischer** (`username: bert`) and his 8 book recommendations.

---

## 4. Run & Test Locally

1. Launch the local server:
   ```bash
   npm run dev
   ```
2. Navigate to `http://localhost:3000/bert` to verify that the profile details and bookshelf are fetching dynamically from your Supabase database.
3. Navigate to `http://localhost:3000/dashboard` and try adding a book or updating your bio description. Verify changes save directly to your Supabase tables.
4. Visit a non-existent username (e.g. `http://localhost:3000/elon`). You should see a polished "Page not found / claim username" CTA.

---

## 5. Deploy to Vercel

When deploying to Vercel:

1. Push your code repository to GitHub/GitLab.
2. Create a new project on the [Vercel Dashboard](https://vercel.com) and link your repository.
3. Under **Environment Variables**, add:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Click **Deploy**. Vercel will build the Next.js production app, dynamically executing static page optimizations.
