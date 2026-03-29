import { Router, type IRouter, type Response } from "express";
import { db, childrenTable, safeZonesTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";
import { UpdateBraceletSafeZoneBody } from "@workspace/api-zod";
import { requireAuth, type AuthRequest } from "../middlewares/auth.js";

const router: IRouter = Router();

const locationCache: Record<number, { lat: number; lng: number; heartRate: number; timestamp: Date }> = {};

function getSimulatedLocation(childId: number): { lat: number; lng: number; heartRate: number; timestamp: Date } {
  const cache = locationCache[childId];
  const base = { lat: -1.2921, lng: 36.8219 };

  if (!cache) {
    locationCache[childId] = {
      lat: base.lat + (Math.random() - 0.5) * 0.005,
      lng: base.lng + (Math.random() - 0.5) * 0.005,
      heartRate: Math.floor(Math.random() * 40) + 60,
      timestamp: new Date(),
    };
  } else {
    locationCache[childId] = {
      lat: cache.lat + (Math.random() - 0.5) * 0.001,
      lng: cache.lng + (Math.random() - 0.5) * 0.001,
      heartRate: Math.floor(Math.random() * 40) + 60,
      timestamp: new Date(),
    };
  }

  return locationCache[childId];
}

function distanceInMeters(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371000;
  const phi1 = (lat1 * Math.PI) / 180;
  const phi2 = (lat2 * Math.PI) / 180;
  const dPhi = ((lat2 - lat1) * Math.PI) / 180;
  const dLambda = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dPhi / 2) * Math.sin(dPhi / 2) +
    Math.cos(phi1) * Math.cos(phi2) * Math.sin(dLambda / 2) * Math.sin(dLambda / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

router.get("/:childId/location", requireAuth, async (req: AuthRequest, res: Response) => {
  const childId = parseInt(req.params.childId);

  const [child] = await db.select().from(childrenTable).where(
    and(eq(childrenTable.id, childId), eq(childrenTable.parentId, req.userId!))
  ).limit(1);

  if (!child) {
    res.status(404).json({ message: "Child not found" });
    return;
  }

  const location = getSimulatedLocation(childId);

  let isInsideSafeZone = true;
  const [safeZone] = await db.select().from(safeZonesTable).where(eq(safeZonesTable.childId, childId)).limit(1);
  if (safeZone) {
    const dist = distanceInMeters(location.lat, location.lng, safeZone.centerLat, safeZone.centerLng);
    isInsideSafeZone = dist <= safeZone.radiusMeters;
  }

  res.json({
    childId,
    latitude: location.lat,
    longitude: location.lng,
    heartRate: location.heartRate,
    timestamp: location.timestamp,
    isInsideSafeZone,
  });
});

router.get("/:childId/safeZone", requireAuth, async (req: AuthRequest, res: Response) => {
  const childId = parseInt(req.params.childId);

  const [child] = await db.select().from(childrenTable).where(
    and(eq(childrenTable.id, childId), eq(childrenTable.parentId, req.userId!))
  ).limit(1);

  if (!child) {
    res.status(404).json({ message: "Child not found" });
    return;
  }

  const [safeZone] = await db.select().from(safeZonesTable).where(eq(safeZonesTable.childId, childId)).limit(1);

  if (!safeZone) {
    const defaultZone = { childId, centerLat: -1.2921, centerLng: 36.8219, radiusMeters: 500 };
    await db.insert(safeZonesTable).values(defaultZone);
    res.json(defaultZone);
    return;
  }

  res.json({
    childId: safeZone.childId,
    centerLat: safeZone.centerLat,
    centerLng: safeZone.centerLng,
    radiusMeters: safeZone.radiusMeters,
  });
});

router.put("/:childId/safeZone", requireAuth, async (req: AuthRequest, res: Response) => {
  const childId = parseInt(req.params.childId);
  const parsed = UpdateBraceletSafeZoneBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ message: "Validation error", errors: parsed.error.flatten().fieldErrors });
    return;
  }

  const [child] = await db.select().from(childrenTable).where(
    and(eq(childrenTable.id, childId), eq(childrenTable.parentId, req.userId!))
  ).limit(1);

  if (!child) {
    res.status(404).json({ message: "Child not found" });
    return;
  }

  const { centerLat, centerLng, radiusMeters } = parsed.data;

  const existing = await db.select().from(safeZonesTable).where(eq(safeZonesTable.childId, childId)).limit(1);

  let safeZone;
  if (existing.length > 0) {
    const [updated] = await db.update(safeZonesTable)
      .set({ centerLat, centerLng, radiusMeters })
      .where(eq(safeZonesTable.childId, childId))
      .returning();
    safeZone = updated;
  } else {
    const [created] = await db.insert(safeZonesTable).values({ childId, centerLat, centerLng, radiusMeters }).returning();
    safeZone = created;
  }

  res.json({
    childId: safeZone.childId,
    centerLat: safeZone.centerLat,
    centerLng: safeZone.centerLng,
    radiusMeters: safeZone.radiusMeters,
  });
});

export default router;
