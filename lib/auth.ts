/**
 * Simple JWT-based admin authentication.
 *
 * Setup:
 *   Set ADMIN_PASSWORD and JWT_SECRET in your Vercel environment variables.
 *   ADMIN_PASSWORD: the password you'll use to log into /admin
 *   JWT_SECRET:     any long random string (e.g. openssl rand -hex 32)
 */

import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET ?? "dev-secret-change-in-production-please"
);

const COOKIE_NAME = "chrisdev_admin_token";

export async function signAdminToken(): Promise<string> {
  return new SignJWT({ admin: true })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(JWT_SECRET);
}

export async function verifyAdminToken(token: string): Promise<boolean> {
  try {
    await jwtVerify(token, JWT_SECRET);
    return true;
  } catch {
    return false;
  }
}

export async function getAdminToken(): Promise<string | undefined> {
  const cookieStore = await cookies();
  return cookieStore.get(COOKIE_NAME)?.value;
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const token = await getAdminToken();
  if (!token) return false;
  return verifyAdminToken(token);
}

export function getCookieName(): string {
  return COOKIE_NAME;
}
