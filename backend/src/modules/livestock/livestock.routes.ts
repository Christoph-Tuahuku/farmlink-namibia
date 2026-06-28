import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { auth, AuthRequest } from "../../middleware/auth";
import { requireRoles } from "../../middleware/rbac";

const router = Router();
const prisma = new PrismaClient();

router.use(auth);

router.get("/", requireRoles("FARMER", "VETERINARY", "MEATCO", "ADMIN"), async (req: AuthRequest, res) => {
  const where =
    req.user!.role === "FARMER"
      ? { farm: { ownerId: req.user!.id } }
      : {};

  const livestock = await prisma.livestock.findMany({
    where,
    include: { farm: true, health: true },
  });

  res.json(livestock);
});

router.post("/", requireRoles("FARMER"), async (req: AuthRequest, res) => {
  const { earTag, species, breed, sex, birthDate, weightKg, farmId } = req.body;

  const farm = await prisma.farm.findFirst({
    where: { id: farmId, ownerId: req.user!.id },
  });
  if (!farm) return res.status(404).json({ message: "Farm not found" });

  const animal = await prisma.livestock.create({
    data: {
      earTag,
      species,
      breed,
      sex,
      birthDate: birthDate ? new Date(birthDate) : undefined,
      weightKg,
      farmId,
    },
  });

  res.status(201).json(animal);
});

router.get("/:id", auth, async (req, res) => {
  const animal = await prisma.livestock.findUnique({
    where: { id: req.params.id },
    include: { farm: true, health: true, movements: true },
  });
  if (!animal) return res.status(404).json({ message: "Livestock not found" });
  res.json(animal);
});

export default router;