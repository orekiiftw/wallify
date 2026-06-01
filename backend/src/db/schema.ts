import { pgTable, text, serial, timestamp, varchar } from "drizzle-orm/pg-core";

export const wallpapers = pgTable("wallpapers", {
  id: serial("id").primaryKey(),
  cloudinaryId: varchar("cloudinary_id", { length: 255 }).notNull(),
  imageUrl: text("image_url").notNull(),
  previewUrl: text("preview_url").notNull(),
  deviceType: varchar("device_type", { length: 50 }).notNull(),
  genres: text("genres").array().notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
