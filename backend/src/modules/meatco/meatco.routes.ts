import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { auth } from "../../middleware/auth";
import { requireRoles } from "../../middleware/rbac";

const router = Router();
const prisma = new PrismaClient();

router.use(auth, requireRoles("MEATCO", "ADMIN"));

router.get("/available-livestock", async (_req, res) => {
  const listings = await prisma.saleListing.findMany({
    where: { status: "ACTIVE", channel: { in: ["MEATCO", "DIRECT", "AUCTION"] } },
    include: {
      livestock: {
        include: { farm: true, health: true },
      },
    },
  });

  res.json(listings);
});

router.post("/collections", async (req, res) => {
  const { livestockId, collectionDate, transporter, location } = req.body;

  res.status(201).json({
    id: crypto.randomUUID(),
    livestockId,
    collectionDate,
    transporter,
    location,
    status: "SCHEDULED",
  });
});

router.post("/slaughter-updates", async (req, res) => {
  const { livestockId, carcassWeight, grade, paymentAmount, farmerId } = req.body;

  await prisma.notification.create({
    data: {
      userId: farmerId,
      title: "Slaughter & Payment Update",
      message: `Carcass: ${carcassWeight}kg, Grade: ${grade}, Payment: N$${paymentAmount}`,
      type: "MEATCO",
    },
  });

  res.status(201).json({ message: "Slaughter update recorded" });
});

export default router;