// shared/types/notification.ts
export interface AppNotification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type:
    | "VACCINATION"
    | "OUTBREAK"
    | "WEATHER"
    | "MEATCO"
    | "AUCTION"
    | "LOAN"
    | "PERMIT"
    | "MOVEMENT";
  read: boolean;
  createdAt: string;
}