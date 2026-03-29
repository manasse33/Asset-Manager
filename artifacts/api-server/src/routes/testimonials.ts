import { Router, type IRouter, type Request, type Response } from "express";
import { db, testimonialsTable } from "@workspace/db";

const router: IRouter = Router();

router.get("/", async (_req: Request, res: Response) => {
  const items = await db.select().from(testimonialsTable);
  res.json(items.map(t => ({
    id: t.id,
    authorName: t.authorName,
    country: t.country,
    content: t.content,
    videoUrl: t.videoUrl,
    avatarUrl: t.avatarUrl,
    createdAt: t.createdAt,
  })));
});

export default router;
