import { Router, type IRouter, type Request, type Response } from "express";
import { db, institutionsTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";

const router: IRouter = Router();

router.get("/", async (req: Request, res: Response) => {
  const { country, type } = req.query as { country?: string; type?: string };

  let items;
  if (country && type) {
    items = await db.select().from(institutionsTable).where(
      and(eq(institutionsTable.country, country), eq(institutionsTable.type, type))
    );
  } else if (country) {
    items = await db.select().from(institutionsTable).where(eq(institutionsTable.country, country));
  } else if (type) {
    items = await db.select().from(institutionsTable).where(eq(institutionsTable.type, type));
  } else {
    items = await db.select().from(institutionsTable);
  }

  res.json(items.map(i => ({
    id: i.id,
    name: i.name,
    country: i.country,
    city: i.city,
    type: i.type,
    description: i.description,
    phone: i.phone,
    email: i.email,
    website: i.website,
    address: i.address,
  })));
});

export default router;
