import { pgTable, pgEnum, integer, text, timestamp } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

export const statusEnum = pgEnum("status", ["todo", "in_progress", "done"]);

export const priorityEnum = pgEnum("priority", ["low", "medium", "high"]);

export const projects = pgTable("projects", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    name: text().notNull(),
    description: text(),
    createdAt: timestamp().defaultNow().notNull(),
});

export const tasks = pgTable("tasks", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    projectId: integer().notNull().references(() => projects.id, { onDelete: "cascade"}),
    title: text().notNull(),
    notes: text(),
    status: statusEnum().notNull().default("todo"),
    priority: priorityEnum().notNull().default("medium"),
    createdAt: timestamp().defaultNow().notNull(),
});

export const projectsRelations = relations(projects, ({ many }) => ({
    tasks: many(tasks),
}));

export const tasksRelations = relations(tasks, ({ one }) => ({
    project : one(projects, {
        fields: [tasks.projectId],
        references: [projects.id],
    }),
}));