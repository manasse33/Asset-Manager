import { pgTable, serial, timestamp, text } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const awarenessTable = pgTable("awareness", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  content: text("content").notNull(),
  category: text("category").notNull(),
  type: text("type").notNull(),
  videoUrl: text("video_url"),
  imageUrl: text("image_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertAwarenessSchema = createInsertSchema(awarenessTable).omit({ id: true, createdAt: true });
export type InsertAwareness = z.infer<typeof insertAwarenessSchema>;
export type Awareness = typeof awarenessTable.$inferSelect;
