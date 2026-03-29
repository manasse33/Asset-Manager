import { Router, type IRouter, type Response } from "express";
import { db, childrenTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";
import { CreateChildBody } from "@workspace/api-zod";
import { requireAuth, type AuthRequest } from "../middlewares/auth.js";

const router: IRouter = Router();

router.get("/", requireAuth, async (req: AuthRequest, res: Response) => {
  const children = await db.select().from(childrenTable).where(eq(childrenTable.parentId, req.userId!));
  res.json(children.map(c => ({
    id: c.id,
    parentId: c.parentId,
    name: c.name,
    dateOfBirth: c.dateOfBirth,
    gender: c.gender,
    diagnosis: c.diagnosis,
    notes: c.notes,
    createdAt: c.createdAt,
  })));
});

router.post("/", requireAuth, async (req: AuthRequest, res: Response) => {
  const parsed = CreateChildBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ message: "Validation error", errors: parsed.error.flatten().fieldErrors });
    return;
  }

  const { name, dateOfBirth, gender, diagnosis, notes } = parsed.data;
  const [child] = await db.insert(childrenTable).values({
    parentId: req.userId!,
    name,
    dateOfBirth,
    gender,
    diagnosis: diagnosis ?? null,
    notes: notes ?? null,
  }).returning();

  res.status(201).json({
    id: child.id,
    parentId: child.parentId,
    name: child.name,
    dateOfBirth: child.dateOfBirth,
    gender: child.gender,
    diagnosis: child.diagnosis,
    notes: child.notes,
    createdAt: child.createdAt,
  });
});

router.get("/:id", requireAuth, async (req: AuthRequest, res: Response) => {
  const id = parseInt(req.params.id);
  const [child] = await db.select().from(childrenTable).where(
    and(eq(childrenTable.id, id), eq(childrenTable.parentId, req.userId!))
  ).limit(1);

  if (!child) {
    res.status(404).json({ message: "Child not found" });
    return;
  }

  res.json({
    id: child.id,
    parentId: child.parentId,
    name: child.name,
    dateOfBirth: child.dateOfBirth,
    gender: child.gender,
    diagnosis: child.diagnosis,
    notes: child.notes,
    createdAt: child.createdAt,
  });
});

router.put("/:id", requireAuth, async (req: AuthRequest, res: Response) => {
  const id = parseInt(req.params.id);
  const parsed = CreateChildBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ message: "Validation error", errors: parsed.error.flatten().fieldErrors });
    return;
  }

  const { name, dateOfBirth, gender, diagnosis, notes } = parsed.data;
  const [child] = await db.update(childrenTable)
    .set({ name, dateOfBirth, gender, diagnosis: diagnosis ?? null, notes: notes ?? null })
    .where(and(eq(childrenTable.id, id), eq(childrenTable.parentId, req.userId!)))
    .returning();

  if (!child) {
    res.status(404).json({ message: "Child not found" });
    return;
  }

  res.json({
    id: child.id,
    parentId: child.parentId,
    name: child.name,
    dateOfBirth: child.dateOfBirth,
    gender: child.gender,
    diagnosis: child.diagnosis,
    notes: child.notes,
    createdAt: child.createdAt,
  });
});

export default router;
