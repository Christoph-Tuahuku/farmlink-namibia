// backend/src/app.ts
import express from "express";
import cors from "cors";
import authRoutes from "./modules/auth/auth.routes";
import farmerRoutes from "./modules/farmers/farmer.routes";
import livestockRoutes from "./modules/livestock/livestock.routes";
import healthRoutes from "./modules/health/health.routes";
import permitRoutes from "./modules/permits/permit.routes";
import marketplaceRoutes from "./modules/marketplace/marketplace.routes";
import notificationRoutes from "./modules/notifications/notification.routes";
import veterinaryRoutes from "./modules/veterinary/veterinary.routes";
import meatcoRoutes from "./modules/meatco/meatco.routes";
import agribankRoutes from "./modules/agribank/agribank.routes";
import namlitsRoutes from "./modules/namlits/namlits.routes";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "FarmLink Namibia API" });
});

app.use("/api/auth", authRoutes);
app.use("/api/farmers", farmerRoutes);
app.use("/api/livestock", livestockRoutes);
app.use("/api/health-records", healthRoutes);
app.use("/api/permits", permitRoutes);
app.use("/api/marketplace", marketplaceRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/veterinary", veterinaryRoutes);
app.use("/api/meatco", meatcoRoutes);
app.use("/api/agribank", agribankRoutes);
app.use("/api/namlits", namlitsRoutes);

export default app;