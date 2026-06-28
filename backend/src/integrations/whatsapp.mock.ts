// backend/src/integrations/whatsapp.mock.ts
export async function sendWhatsAppMock(userId: string, message: string) {
  console.log(`[WHATSAPP MOCK] to user ${userId}: ${message}`);
  return { success: true };
}