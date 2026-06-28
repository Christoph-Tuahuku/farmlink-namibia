// shared/types/health.ts
export interface HealthRecord {
  id: string;
  livestockId: string;
  type: "VACCINATION" | "TREATMENT" | "INSPECTION" | "DEWORMING";
  description: string;
  date: string;
  nextDueDate?: string;
  vetId?: string;
}