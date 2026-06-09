import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

/** Default storefront gate password (local dev + seed). */
export const DEFAULT_DROP_PASSWORD = "test101";

function normalizeEnv(value: string | undefined): string | undefined {
  if (!value) return undefined;
  const trimmed = value.trim().replace(/^["']|["']$/g, "");
  return trimmed || undefined;
}

/** Plaintext from DROP_PASSWORD env, or dev default. */
export function envDropPassword(): string | undefined {
  const fromEnv = normalizeEnv(process.env.DROP_PASSWORD);
  if (fromEnv) return fromEnv;
  if (process.env.NODE_ENV === "development") return DEFAULT_DROP_PASSWORD;
  return undefined;
}

export async function verifyDropPassword(password: string): Promise<boolean> {
  const input = password.trim();
  if (!input) return false;

  const candidates = new Set<string>();
  const envPass = envDropPassword();
  if (envPass) candidates.add(envPass);
  candidates.add(DEFAULT_DROP_PASSWORD);

  for (const candidate of candidates) {
    if (input === candidate) return true;
  }

  try {
    const settings = await prisma.siteSettings.findUnique({ where: { id: 1 } });
    if (!settings) return false;
    return bcrypt.compare(input, settings.storefrontPasswordHash);
  } catch {
    return false;
  }
}
