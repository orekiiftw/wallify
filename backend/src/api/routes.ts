import { Elysia, t } from "elysia";
import { db } from "../db";
import { wallpapers } from "../db/schema";
import { desc, eq, arrayContains, and } from "drizzle-orm";

export const routes = new Elysia({ prefix: "/api" })
  .get("/wallpapers", async ({ query }) => {
    const page = query.page || 1;
    const limit = query.limit || 20;
    const offset = (page - 1) * limit;

    const conditions: any[] = [];
    
    if (query.device && query.device !== "all") {
      conditions.push(eq(wallpapers.deviceType, query.device));
    }
    
    if (query.genre && query.genre !== "all") {
      conditions.push(arrayContains(wallpapers.genres, [query.genre]));
    }

    const data = await db
      .select()
      .from(wallpapers)
      .where(conditions.length > 0 ? and(...conditions) : undefined)
      .orderBy(desc(wallpapers.createdAt))
      .limit(limit)
      .offset(offset);

    return { data, page, limit };
  }, {
    query: t.Object({
      page: t.Optional(t.Numeric()),
      limit: t.Optional(t.Numeric()),
      device: t.Optional(t.String()),
      genre: t.Optional(t.String()),
    })
  })
  .get("/wallpapers/:id", async ({ params: { id } }) => {
    const data = await db.select().from(wallpapers).where(eq(wallpapers.id, id)).limit(1);
    return data[0];
  }, {
    params: t.Object({
      id: t.Numeric()
    })
  });

