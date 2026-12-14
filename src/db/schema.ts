import { pgTable, serial, text, boolean, timestamp } from "drizzle-orm/pg-core";

export const tasks = pgTable("tasks", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  completed: boolean("completed").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export type Task = typeof tasks.$inferSelect;
export type NewTask = typeof tasks.$inferInsert;

export const books = pgTable("books", {
  id: serial("id").primaryKey(),
  titre: text("titre").notNull(),
  auteur: text("auteur").notNull(),
  resume_notes: text("resume_notes").notNull(),
  date_ajout: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export type Book = typeof books.$inferSelect;
export type NewBook = typeof books.$inferInsert;
