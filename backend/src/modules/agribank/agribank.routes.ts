import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { auth, AuthRequest } from "../../middleware/auth";
import { requireRoles } from "../../middleware/rbac";

const router = Router();
const prisma = new PrismaClient();

router.use(auth);

router.post("/loans/apply", requireRoles("FARMER"), async (req: AuthRequest, res) => {
  const { amount, purpose } = req.body;

  const herdCount = await prisma.livestock.count({
    where: { farm: { ownerId: req.user!.id }, status: "ACTIVE" },
  });

  const estimatedHerdValue = herdCount * 5000;
  const eligible = estimatedHerdValue >= amount * 0.5;

  const loan = await prisma.loanApplication.create({
    data: {
      farmerId: req.user!.id,
      amount,
      purpose,
      status: eligible ? "UNDER_REVIEW" : "REJECTED",
    },
  });

  res.status(201).json({ loan, estimatedHerdValue, eligible });
});

router.get("/loans", requireRoles("FARMER"), async (req: AuthRequest, res) => {
  const loans = await prisma.loanApplication.findMany({
    where: { farmerId: req.user!.id },
    orderBy: { createdAt: "desc" },
  });
  res.json(loans);
});

router.get("/loans/pending", requireRoles("AGRIBANK", "ADMIN"), async (_req, res) => {
  const loans = await prisma.loanApplication.findMany({
    where: { status: { in: ["PENDING", "UNDER_REVIEW"] } },
    orderBy: { createdAt: "asc" },
  });
  res.json(loans);
});

export default router;