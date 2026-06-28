import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { auth, AuthRequest } from "../../middleware/auth";
import { sendSmsMock } from "../../integrations/sms.mock";
import { sendWhatsAppMock } from "../../integrations/whatsapp.mock";

const router = Router();
const prisma = new PrismaClient();

router.use(auth);

router.get("/", async (req: AuthRequest, res) => {
  const notifications = await prisma.notification.findMany({
    where: { userId: req.user!.id },
    orderBy: { createdAt: "desc" },
  });
  res.json(notifications);
});

router.post("/", async (req: AuthRequest, res) => {
  const { userId, title, message, type } = req.body;

  const notification = await prisma.notification.create({
    data: { userId, title, message, type },
  });

  await sendSmsMock(userId, message);
  await sendWhatsAppMock(userId, message);

  res.status(201).json(notification);
});

router.patch("/:id/read", async (req, res) => {
  const notification = await prisma.notification.update({
    where: { id: req.params.id },
    data: { read: true },
  });
  res.json(notification);
});

export default router;