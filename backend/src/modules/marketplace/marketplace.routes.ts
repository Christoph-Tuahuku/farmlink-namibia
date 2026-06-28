import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { auth, AuthRequest } from "../../middleware/auth";
import { requireRoles } from "../../middleware/rbac";

const router = Router();
const prisma = new PrismaClient();

router.get("/listings", async (_req, res) => {
  const listings = await prisma.saleListing.findMany({
    where: { status: "ACTIVE" },
    include: { livestock: { include: { farm: true } } },
    orderBy: { createdAt: "desc" },
  });
  res.json(listings);
});

router.post("/listings", auth, requireRoles("FARMER"), async (req: AuthRequest, res) => {
  const { livestockId, price, channel } = req.body;

  const listing = await prisma.saleListing.create({
    data: {
      livestockId,
      sellerId: req.user!.id,
      price,
      channel,
    },
  });

  res.status(201).json(listing);
});

router.get("/prices", (_req, res) => {
  res.json([
    { species: "CATTLE", avgPrice: 8500, region: "Otjozondjupa", trend: "UP" },
    { species: "GOAT", avgPrice: 1200, region: "Hardap", trend: "STABLE" },
    { species: "SHEEP", avgPrice: 1800, region: "Karas", trend: "DOWN" },
  ]);
});

export default router;