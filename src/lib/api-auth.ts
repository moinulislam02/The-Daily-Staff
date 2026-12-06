import crypto from "node:crypto";

export type ApiAuthResult =
  | { ok: true }
  | { ok: false; status: 401 | 503; error: string };

function safeEqualTokens(provided: string, expected: string): boolean {
  const a = Buffer.from(provided, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function verifyApiAuth(req: Request): ApiAuthResult {
  const expected = process.env.API_INGEST_TOKEN?.trim();
  if (!expected) {
    return {
      ok: false,
      status: 503,
      error: "API_INGEST_TOKEN is not configured on this server.",
    };
  }

  const authHeader = req.headers.get("authorization") ?? "";
  const match = /^Bearer\s+(.+)$/i.exec(authHeader.trim());
  const bearerToken = match?.[1]?.trim();

  if (!bearerToken) {
    return {
      ok: false,
      status: 401,
      error: "Missing or malformed Authorization: Bearer <token> header.",
    };
  }

  if (!safeEqualTokens(bearerToken, expected)) {
    return {
      ok: false,
      status: 401,
      error: "Invalid API token.",
    };
  }

  return { ok: true };
}

export function hasValidApiAuth(req: Request): boolean {
  return verifyApiAuth(req).ok;
}
