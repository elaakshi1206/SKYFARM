import { pgTable, text, serial, integer, timestamp, doublePrecision, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const usersTable = pgTable("users", {
  id: serial("id").primaryKey(),
  phone: text("phone").notNull().unique(),
  fullName: text("full_name"),
  location: text("location"),
  language: text("language").default("en"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(usersTable).omit({ id: true, createdAt: true });
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof usersTable.$inferSelect;

export const farmsTable = pgTable("farms", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => usersTable.id).notNull(),
  farmSize: doublePrecision("farm_size"), // in acres
  cropType: text("crop_type"),
  soilType: text("soil_type"),
  irrigationType: text("irrigation_type"),
  lastHealthScore: integer("last_health_score").default(0),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertFarmSchema = createInsertSchema(farmsTable).omit({ id: true, updatedAt: true });
export type InsertFarm = z.infer<typeof insertFarmSchema>;
export type Farm = typeof farmsTable.$inferSelect;

export const detectionsTable = pgTable("detections", {
  id: serial("id").primaryKey(),
  farmId: integer("farm_id").references(() => farmsTable.id).notNull(),
  pestType: text("pest_type").notNull(),
  confidence: doublePrecision("confidence"),
  infestationLevel: integer("infestation_level"), // percentage
  imageUrl: text("image_url"),
  recommendedAction: text("recommended_action"),
  status: text("status").default("detected"), // detected, treated, ignored
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertDetectionSchema = createInsertSchema(detectionsTable).omit({ id: true, createdAt: true });
export type InsertDetection = z.infer<typeof insertDetectionSchema>;
export type Detection = typeof detectionsTable.$inferSelect;