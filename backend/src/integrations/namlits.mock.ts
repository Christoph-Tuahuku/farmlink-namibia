// backend/src/integrations/namlits.mock.ts
export async function registerEarTagMock(data: {
  earTag: string;
  farmerId: string;
  species: string;
  farmLocation: string;
}) {
  return {
    success: true,
    earTag: data.earTag,
    registeredAt: new Date().toISOString(),
    message: "NamLITS tag registered successfully",
  };
}

export async function verifyOwnershipMock(earTag: string) {
  return {
    earTag,
    verified: true,
    owner: "Demo Farmer",
    movementHistory: [],
  };
}

export async function logMovementMock(data: {
  earTag: string;
  from: string;
  to: string;
}) {
  return {
    success: true,
    earTag: data.earTag,
    from: data.from,
    to: data.to,
    loggedAt: new Date().toISOString(),
  };
}