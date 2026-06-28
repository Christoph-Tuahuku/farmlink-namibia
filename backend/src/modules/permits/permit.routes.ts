import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { auth, AuthRequest } from "../../middleware/auth";
import { requireRoles } from "../../middleware/rbac";

const router = Router();
const prisma = new PrismaClient();

router.use(auth);

router.post("/", requireRoles("FARMER"), async (req: AuthRequest, res) => {
  const { livestockIds, fromLocation, toLocation, reason } = req.body;

  const permit = await prisma.movementPermit.create({
    data: {
      farmerId: req.user!.id,
      livestockIds,
      fromLocation,
      toLocation,
      reason,
    },
  });

  res.status(201).json(permit);
});

router.get("/my", requireRoles("FARMER"), async (req: AuthRequest, res) => {
  const permits = await prisma.movementPermit.findMany({
    where: { farmerId: req.user!.id },
    orderBy: { createdAt: "desc" },
  });
  res.json(permits);
});

router.get("/pending", requireRoles("VETERINARY", "ADMIN"), async (_req, res) => {
  const permits = await prisma.movementPermit.findMany({
    where: { status: "PENDING" },
    orderBy: { createdAt: "asc" },
  });
  res.json(permits);
});

router.patch("/:id/approve", requireRoles("VETERINARY"), async (req: AuthRequest, res) => {
  const permit = await prisma.movementPermit.update({
    where: { id: req.params.id },
    data: { status: "APPROVED", approvedBy: req.user!.id },
  });
  res.json(permit);
});

router.patch("/:id/reject", requireRoles("VETERINARY"), async (req: AuthRequest, res) => {
  const permit = await prisma.movementPermit.update({
    where: { id: req.params.id },
    data: { status: "REJECTED", approvedBy: req.user!.id },
  });
  res.json(permit);
});

export default router;