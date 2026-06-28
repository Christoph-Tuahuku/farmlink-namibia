import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { auth, AuthRequest } from "../../middleware/auth";
import { requireRoles } from "../../middleware/rbac";

const router = Router();
const prisma = new PrismaClient();

router.use(auth);

router.get("/dashboard", requireRoles("FARMER"), async (req: AuthRequest, res) => {
  const farmerId = req.user!.id;

  const [farms, livestockCount, pendingPermits, notifications] = await Promise.all([
    prisma.farm.findMany({ where: { ownerId: farmerId } }),
    prisma.livestock.count({ where: { farm: { ownerId: farmerId } } }),
    prisma.movementPermit.count({ where: { farmerId, status: "PENDING" } }),
    prisma.notification.findMany({
      where: { userId: farmerId },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
  ]);

  res.json({ farms, livestockCount, pendingPermits, notifications });
});

router.post("/farms", requireRoles("FARMER"), async (req: AuthRequest, res) => {
  const { name, location, latitude, longitude } = req.body;

  const farm = await prisma.farm.create({
    data: {
      name,
      location,
      latitude,
      longitude,
      ownerId: req.user!.id,
    },
  });

  res.status(201).json(farm);
});

router.get("/farms", requireRoles("FARMER"), async (req: AuthRequest, res) => {
  const farms = await prisma.farm.findMany({
    where: { ownerId: req.user!.id },
    include: { livestock: true },
  });
  res.json(farms);
});

export default router;