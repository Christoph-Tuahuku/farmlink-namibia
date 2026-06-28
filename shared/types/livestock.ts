// shared/types/livestock.ts
export type Species = "CATTLE" | "GOAT" | "SHEEP" | "HORSE" | "DONKEY";

export interface Livestock {
  id: string;
  earTag: string;
  species: Species;
  breed?: string;
  sex?: "MALE" | "FEMALE";
  birthDate?: string;
  weightKg?: number;
  status: "ACTIVE" | "SOLD" | "DEAD" | "STOLEN";
  farmId: string;
}