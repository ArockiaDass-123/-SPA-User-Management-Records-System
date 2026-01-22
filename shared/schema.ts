import { pgTable, text, serial, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").notNull().default("General User"), // "General User" | "Admin"
});

export const records = pgTable("records", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  status: text("status").notNull(),
  value: integer("value").notNull(),
});

export const insertUserSchema = createInsertSchema(users).omit({ id: true });
export const insertRecordSchema = createInsertSchema(records).omit({ id: true });

export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type RecordItem = typeof records.$inferSelect;
export type InsertRecord = z.infer<typeof insertRecordSchema>;
