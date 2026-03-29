import { pgTable, serial, timestamp, integer, text, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { childrenTable } from "./children";

export const screeningsTable = pgTable("screenings", {
  id: serial("id").primaryKey(),
  childId: integer("child_id").notNull().references(() => childrenTable.id),
  score: integer("score").notNull(),
  riskLevel: text("risk_level").notNull(),
  recommendations: jsonb("recommendations").notNull().$type<string[]>(),
  answers: jsonb("answers").notNull(),
  completedAt: timestamp("completed_at").defaultNow().notNull(),
});

export const insertScreeningSchema = createInsertSchema(screeningsTable).omit({ id: true, completedAt: true });
export type InsertScreening = z.infer<typeof insertScreeningSchema>;
export type Screening = typeof screeningsTable.$inferSelect;
