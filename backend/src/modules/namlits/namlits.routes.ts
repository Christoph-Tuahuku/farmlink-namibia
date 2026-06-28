import { Router } from "express";
import { auth } from "../../middleware/auth";
import { requireRoles } from "../../middleware/rbac";
import {
  registerEarTagMock,
  verifyOwnershipMock,
  logMovementMock,
} from "../../integrations/namlits.mock";

const router = Router();

router.use(auth);

router.post("/register-tag", requireRoles("FARMER", "NAMLITS", "ADMIN"), async (req, res) => {
  const result = await registerEarTagMock(req.body);
  res.status(201).json(result);
});

router.get("/verify/:earTag", async (req, res) => {
  const result = await verifyOwnershipMock(req.params.earTag);
  res.json(result);
});

router.post("/movement", requireRoles("VETERINARY", "NAMLITS", "ADMIN"), async (req, res) => {
  const result = await logMovementMock(req.body);
  res.status(201).json(result);
});

export default router;