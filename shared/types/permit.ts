// shared/types/permit.ts
export type PermitStatus = "PENDING" | "APPROVED" | "REJECTED";

export interface MovementPermit {
  id: string;
  farmerId: string;
  livestockIds: string[];
  fromLocation: string;
  toLocation: string;
  reason: string;
  status: PermitStatus;
  approvedBy?: string;
  createdAt: string;
}