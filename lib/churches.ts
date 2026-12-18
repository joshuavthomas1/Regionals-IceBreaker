export const CHURCHES = [
  "Detroit Mar Thoma Church (Southfield, MI)",
  "Chicago Mar Thoma Church (Des Plaines, IL)",
  "St. Thomas Mar Thoma Church of Chicago (Lombard, IL)",
  "St. John's Mar Thoma Church (Troy, MI)",
  "Minneapolis Mar Thoma Congregation (Bloomington, MN)",
  "Harvest Fellowship (Fort Wayne, Indiana)",
  "St. Thomas Mar Thoma Church of Indianapolis (Indianaopolis, IN)",
  "St. Mathews Mar Thoma Church (Milton, Ontario)",
] as const;

export type Church = (typeof CHURCHES)[number];

const LEGACY: Record<string, Church> = {
  DMTC: "Detroit Mar Thoma Church (Southfield, MI)",
  CMTC: "Chicago Mar Thoma Church (Des Plaines, IL)",
  STMTC: "St. Thomas Mar Thoma Church of Chicago (Lombard, IL)",
};

function normalize(value: string) {
  return value.trim().replace(/\s+/g, " ").toLowerCase();
}

export function parseChurch(value: string): Church | null {
  const compact = value.trim().toUpperCase().replace(/\s+/g, "");
  if (LEGACY[compact]) return LEGACY[compact];

  const key = normalize(value);
  if (!key) return null;
  return CHURCHES.find((church) => normalize(church) === key) ?? null;
}

export function requireChurch(value: string): Church {
  const church = parseChurch(value);
  if (!church) throw new Error("Choose a home parish from the registration list.");
  return church;
}
