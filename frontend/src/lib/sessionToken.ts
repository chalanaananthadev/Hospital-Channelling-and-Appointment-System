import { jwtVerify } from "jose";

/** Validate access JWT from HttpOnly cookie and return role claim (edge-safe). */
export async function roleFromAccessToken(token: string): Promise<string | null> {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    return null;
  }
  try {
    const key = new TextEncoder().encode(secret);
    const { payload } = await jwtVerify(token, key, { algorithms: ["HS256"] });
    const role = payload.role;
    return typeof role === "string" ? role : null;
  } catch {
    return null;
  }
}