// backend/src/integrations/sms.mock.ts
export async function sendSmsMock(userId: string, message: string) {
  console.log(`[SMS MOCK] to user ${userId}: ${message}`);
  return { success: true };
}