import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { auth } from "../../middleware/auth";
import { requireRoles } from "../../middleware/rbac";

const router = Router();
const prisma = new PrismaClient();

router.use(auth, requireRoles("VETERINARY", "ADMIN"));

router.get("/dashboard", async (_req, res) => {
  const [pendingPermits, outbreaks, recentInspections] = await Promise.all([
    prisma.movementPermit.count({ where: { status: "PENDING" } }),
    prisma.outbreakEvent.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
    prisma.healthRecord.findMany({
      where: { type: "INSPECTION" },
      orderBy: { date: "desc" },
      take: 10,
      include: { livestock: true },
    }),
  ]);

  res.json({ pendingPermits, outbreaks, recentInspections });
});

router.post("/outbreaks", async (req, res) => {
  const { disease, region, severity, message } = req.body;

  const outbreak = await prisma.outbreakEvent.create({
    data: { disease, region, severity, message },
  });

  res.status(201).json(outbreak);
});

router.get("/compliance/:region", async (req, res) => {
  const records = await prisma.healthRecord.findMany({
    where: { livestock: { farm: { location: { contains: req.params.region } } } },
    include: { livestock: { include: { farm: true } } },
  });

  res.json(records);
});

export default router;