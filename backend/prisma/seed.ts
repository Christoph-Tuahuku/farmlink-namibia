// backend/prisma/seed.ts
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash("password123", 10);

  const farmer = await prisma.user.upsert({
    where: { email: "farmer@farmlink.na" },
    update: {},
    create: {
      email: "farmer@farmlink.na",
      password,
      fullName: "Johannes Farmer",
      phone: "0812345678",
      role: "FARMER",
      region: "Otjozondjupa",
    },
  });

  await prisma.user.upsert({
    where: { email: "vet@farmlink.na" },
    update: {},
    create: {
      email: "vet@farmlink.na",
      password,
      fullName: "Dr. Vet Officer",
      role: "VETERINARY",
      region: "National",
    },
  });

  const farm = await prisma.farm.create({
    data: {
      name: "Okahandja Farm",
      location: "Okahandja",
      latitude: -21.9833,
      longitude: 16.9167,
      ownerId: farmer.id,
    },
  });

  await prisma.livestock.create({
    data: {
      earTag: "NA-001-CATTLE",
      species: "CATTLE",
      breed: "Brahman",
      sex: "FEMALE",
      weightKg: 420,
      farmId: farm.id,
    },
  });
}

main()
  .catch(console.error)
  .finally(async () => prisma.$disconnect());