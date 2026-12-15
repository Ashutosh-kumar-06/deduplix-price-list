function isWeakSecret(secret = "") {
  return !secret || String(secret).trim().length < 32;
}

export function getJwtSecret() {
  const secret = process.env.JWT_SECRET || "";
  if (isWeakSecret(secret)) {
    throw new Error(
      "JWT_SECRET must be set and at least 32 characters long for production-grade security.",
    );
  }
  return secret;
}

export function getAllowedOrigins() {
  const raw = process.env.CORS_ORIGINS || "";
  if (!raw.trim()) {
    return [];
  }

  return raw
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function getRateLimitMax() {
  const value = Number(process.env.RATE_LIMIT_MAX || 300);
  return Number.isFinite(value) && value > 0 ? value : 300;
}
