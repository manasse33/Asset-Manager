import { pgTable, serial, timestamp, integer, real } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { childrenTable } from "./children";

export const safeZonesTable = pgTable("safe_zones", {
  id: serial("id").primaryKey(),
  childId: integer("child_id").notNull().references(() => childrenTable.id).unique(),
  centerLat: real("center_lat").notNull(),
  centerLng: real("center_lng").notNull(),
  radiusMeters: integer("radius_meters").notNull().default(500),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertSafeZoneSchema = createInsertSchema(safeZonesTable).omit({ id: true, updatedAt: true });
export type InsertSafeZone = z.infer<typeof insertSafeZoneSchema>;
export type SafeZone = typeof safeZonesTable.$inferSelect;
