// db/seed.ts
import { config } from "dotenv";
config({ path: ".env.local" }); // Runs first!

import { projects, tasks } from "./schema";

async function seed() {
  console.log("🌱 Seeding database...");

  // Dynamically import db here, after dotenv has run
  const { db } = await import("./index");

  // Clear existing data (tasks first due to FK, or rely on cascade)
  await db.delete(tasks);
  await db.delete(projects);

  // Insert projects and capture their generated ids
  const [website, mobileApp] = await db
    .insert(projects)
    .values([
      { name: "Portfolio Website", description: "Personal site built with Next.js." },
      { name: "Mobile App", description: "A task tracker for iOS and Android." },
    ])
    .returning();

  await db.insert(tasks).values([
    { projectId: website.id, title: "Design homepage", status: "done", priority: "high" },
    { projectId: website.id, title: "Write about page", status: "in_progress", priority: "medium" },
    { projectId: website.id, title: "Add blog section", status: "todo", priority: "low" },
    { projectId: mobileApp.id, title: "Set up navigation", status: "done", priority: "high" },
    { projectId: mobileApp.id, title: "Build login screen", status: "todo", priority: "high", notes: "Use OAuth." },
  ]);

  console.log("✅ Seed complete!");
}

seed()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .then(() => process.exit(0));