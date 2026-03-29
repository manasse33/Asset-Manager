import { Router, type IRouter, type Request, type Response } from "express";
import { db, awarenessTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router: IRouter = Router();

router.get("/", async (req: Request, res: Response) => {
  const { category } = req.query as { category?: string };

  let items;
  if (category) {
    items = await db.select().from(awarenessTable).where(eq(awarenessTable.category, category));
  } else {
    items = await db.select().from(awarenessTable);
  }

  res.json(items.map(i => ({
    id: i.id,
    title: i.title,
    content: i.content,
    category: i.category,
    type: i.type,
    videoUrl: i.videoUrl,
    imageUrl: i.imageUrl,
    createdAt: i.createdAt,
  })));
});

export default router;
