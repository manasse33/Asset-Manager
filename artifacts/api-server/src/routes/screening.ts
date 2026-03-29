import { Router, type IRouter, type Response } from "express";
import { db, screeningsTable, childrenTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";
import { SubmitScreeningBody } from "@workspace/api-zod";
import { requireAuth, type AuthRequest } from "../middlewares/auth.js";

const router: IRouter = Router();

function calculateRisk(score: number): { riskLevel: string; recommendations: string[] } {
  if (score <= 3) {
    return {
      riskLevel: "low",
      recommendations: [
        "Continue monitoring your child's development",
        "Engage in regular social activities",
        "Read age-appropriate books together",
        "Schedule routine check-ups with your pediatrician",
      ],
    };
  } else if (score <= 6) {
    return {
      riskLevel: "moderate",
      recommendations: [
        "Consult with a developmental pediatrician",
        "Consider early intervention programs",
        "Join a parent support group in your area",
        "Monitor communication and social development closely",
        "Look into speech and language therapy assessment",
      ],
    };
  } else {
    return {
      riskLevel: "high",
      recommendations: [
        "Seek immediate evaluation from an autism specialist",
        "Contact local autism support organizations for resources",
        "Consider Applied Behavior Analysis (ABA) therapy",
        "Connect with special education services",
        "Join a parent support network for guidance",
        "Explore occupational therapy assessment",
      ],
    };
  }
}

router.post("/", requireAuth, async (req: AuthRequest, res: Response) => {
  const parsed = SubmitScreeningBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ message: "Validation error", errors: parsed.error.flatten().fieldErrors });
    return;
  }

  const { childId, answers } = parsed.data;

  const [child] = await db.select().from(childrenTable).where(
    and(eq(childrenTable.id, childId), eq(childrenTable.parentId, req.userId!))
  ).limit(1);

  if (!child) {
    res.status(404).json({ message: "Child not found" });
    return;
  }

  const score = answers.filter(a => a.answer === "yes" || a.answer === "often" || a.answer === "always").length;
  const { riskLevel, recommendations } = calculateRisk(score);

  const [screening] = await db.insert(screeningsTable).values({
    childId,
    score,
    riskLevel,
    recommendations,
    answers,
  }).returning();

  res.status(201).json({
    id: screening.id,
    childId: screening.childId,
    score: screening.score,
    riskLevel: screening.riskLevel,
    recommendations: screening.recommendations,
    completedAt: screening.completedAt,
  });
});

router.get("/", requireAuth, async (req: AuthRequest, res: Response) => {
  const children = await db.select({ id: childrenTable.id }).from(childrenTable).where(eq(childrenTable.parentId, req.userId!));
  const childIds = children.map(c => c.id);

  if (childIds.length === 0) {
    res.json([]);
    return;
  }

  const screenings = await db.select().from(screeningsTable).where(
    eq(screeningsTable.childId, childIds[0])
  );

  res.json(screenings.map(s => ({
    id: s.id,
    childId: s.childId,
    score: s.score,
    riskLevel: s.riskLevel,
    recommendations: s.recommendations,
    completedAt: s.completedAt,
  })));
});

export default router;
