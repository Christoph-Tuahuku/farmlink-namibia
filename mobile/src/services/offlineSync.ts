// mobile/src/services/offlineSync.ts
import AsyncStorage from "@react-native-async-storage/async-storage";

const QUEUE_KEY = "farmlink_offline_queue";

export type OfflineAction = {
  id: string;
  method: "POST" | "PUT" | "PATCH";
  path: string;
  body: unknown;
  createdAt: string;
};

export async function queueOfflineAction(action: Omit<OfflineAction, "id" | "createdAt">) {
  const existing = await getOfflineQueue();

  const newAction: OfflineAction = {
    ...action,
    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    createdAt: new Date().toISOString(),
  };

  existing.push(newAction);
  await AsyncStorage.setItem(QUEUE_KEY, JSON.stringify(existing));
  return newAction;
}

export async function getOfflineQueue(): Promise<OfflineAction[]> {
  const raw = await AsyncStorage.getItem(QUEUE_KEY);
  return raw ? JSON.parse(raw) : [];
}

export async function clearOfflineQueue() {
  await AsyncStorage.removeItem(QUEUE_KEY);
}

export async function syncOfflineQueue(apiUrl: string, token: string) {
  const queue = await getOfflineQueue();
  const failed: OfflineAction[] = [];

  for (const action of queue) {
    try {
      const res = await fetch(`${apiUrl}${action.path}`, {
        method: action.method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(action.body),
      });

      if (!res.ok) {
        failed.push(action);
      }
    } catch {
      failed.push(action);
    }
  }

  await AsyncStorage.setItem(QUEUE_KEY, JSON.stringify(failed));

  return {
    synced: queue.length - failed.length,
    failed: failed.length,
  };
}