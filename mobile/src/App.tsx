// mobile/src/App.tsx--connect mobile screens
import { useState } from "react";
import LoginScreen from "./screens/LoginScreen";
import DashboardScreen from "./screens/DashboardScreen";
import LivestockScreen from "./screens/LivestockScreen";
import HealthScreen from "./screens/HealthScreen";
import NotificationsScreen from "./screens/NotificationsScreen";

export default function App() {
  const [token, setToken] = useState<string | null>(null);
  const [screen, setScreen] = useState("dashboard");

  if (!token) {
    return <LoginScreen onLoginSuccess={setToken} />;
  }

  if (screen === "livestock") return <LivestockScreen />;
  if (screen === "health") return <HealthScreen />;
  if (screen === "notifications") return <NotificationsScreen />;

  return <DashboardScreen onNavigate={setScreen} />;
}