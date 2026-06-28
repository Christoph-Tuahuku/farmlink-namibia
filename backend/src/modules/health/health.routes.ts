import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { auth } from "../../middleware/auth";
import { requireRoles } from "../../middleware/rbac";

const router = Router();
const prisma = new PrismaClient();

router.use(auth);

router.get("/livestock/:livestockId", async (req, res) => {
  const records = await prisma.healthRecord.findMany({
    where: { livestockId: req.params.livestockId },
    orderBy: { date: "desc" },
  });
  res.json(records);
});

router.post("/", requireRoles("FARMER", "VETERINARY"), async (req, res) => {
  const { livestockId, type, description, date, nextDueDate, vetId } = req.body;

  const record = await prisma.healthRecord.create({
    data: {
      livestockId,
      type,
      description,
      date: new Date(date),
      nextDueDate: nextDueDate ? new Date(nextDueDate) : undefined,
      vetId,
    },
  });

  res.status(201).json(record);
});

router.get("/reminders/:farmerId", requireRoles("FARMER", "VETERINARY"), async (req, res) => {
  const reminders = await prisma.healthRecord.findMany({
    where: {
      nextDueDate: { lte: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) },
      livestock: { farm: { ownerId: req.params.farmerId } },
    },
    include: { livestock: true },
  });

  res.json(reminders);
});

export default router;