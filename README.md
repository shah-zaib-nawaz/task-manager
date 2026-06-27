# Task Manager — Full-Stack Next.js App

A full-stack task and project manager built to practice the modern
Next.js + PostgreSQL stack.

**Live demo:** https://task-manager-szn.vercel.app/

## Tech Stack
- Next.js (App Router) + TypeScript
- PostgreSQL (Neon, serverless)
- Drizzle ORM + drizzle-kit migrations
- Zod validation (drizzle-zod)
- Server Actions for mutations
- React Hook Form
- shadcn/ui + Tailwind CSS v4
- Deployed on Vercel

## Features
- Create, edit, and delete projects
- Full CRUD for tasks within each project
- Task status (todo / in progress / done) and priority (low / medium / high)
- Filtering, counts, and priority sorting
- Optimistic UI for instant checkbox toggles
- Loading skeletons and error boundaries
- Cascade delete (deleting a project removes its tasks)

## Database Schema
- **projects**: id, name, description, createdAt
- **tasks**: id, projectId (FK → projects, cascade), title, notes, status, priority, createdAt
- One project has many tasks (one-to-many).

## Running Locally
1. Clone the repo and run `npm install`.
2. Create a free Postgres database at https://neon.com.
3. Add a `.env.local` file:
DATABASE_URL="postgresql://user:pass@host.neon.tech/db?sslmode=require"
4. Apply the schema: `npx drizzle-kit push`
5. (Optional) Seed demo data: `npm run db:seed`
6. Start the dev server: `npm run dev` → http://localhost:3000

## What I Learned
A short, honest paragraph: relational data modeling, type-safe queries
with Drizzle, validating input on both client and server with Zod,
handling mutations with Server Actions, and deploying a full-stack app.