/**
 * Server-only Supabase client with service role for writes (cron / pipeline).
 * Never import this from client components.
 */
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

function normalizeEnv(raw: string | undefined): string {
  const trimmed = (raw ?? "").trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}

const url = normalizeEnv(process.env.NEXT_PUBLIC_SUPABASE_URL);
const serviceKey = normalizeEnv(process.env.SUPABASE_SERVICE_ROLE_KEY);

export const isSupabaseAdminConfigured = Boolean(url && serviceKey);

export type AdminKeyFormat =
  | "jwt_service_role"
  | "jwt_anon_wrong_role"
  | "jwt_other"
  | "sb_secret"
  | "sb_secret_placeholder"
  | "sb_publishable_wrong_key"
  | "unknown"
  | "missing";

export interface SupabaseAdminDiagnostics {
  configured: boolean;
  urlSet: boolean;
  keyFormat: AdminKeyFormat;
  hint?: string;
}

function inspectJwtRole(token: string): string | null {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    const payloadJson = Buffer.from(parts[1], "base64url").toString("utf8");
    const payload = JSON.parse(payloadJson) as { role?: unknown };
    return typeof payload.role === "string" ? payload.role : null;
  } catch {
    return null;
  }
}

export function getSupabaseAdminDiagnostics(): SupabaseAdminDiagnostics {
  const urlSet = Boolean(url);
  if (!serviceKey) {
    return {
      configured: false,
      urlSet,
      keyFormat: "missing",
      hint: "Set SUPABASE_SERVICE_ROLE_KEY in Vercel env (Legacy service_role JWT or active sb_secret_ key) and redeploy.",
    };
  }

  if (serviceKey.startsWith("sb_publishable_")) {
    return {
      configured: isSupabaseAdminConfigured,
      urlSet,
      keyFormat: "sb_publishable_wrong_key",
      hint: "SUPABASE_SERVICE_ROLE_KEY holds an sb_publishable_ key; replace it with the Legacy service_role JWT or sb_secret_ key.",
    };
  }

  if (serviceKey.startsWith("sb_secret_")) {
    const looksPlaceholder =
      serviceKey.includes("...") ||
      serviceKey.includes("…") ||
      serviceKey.length < 24;
    if (looksPlaceholder) {
      return {
        configured: isSupabaseAdminConfigured,
        urlSet,
        keyFormat: "sb_secret_placeholder",
        hint: "SUPABASE_SERVICE_ROLE_KEY looks truncated or like a placeholder; copy the full key from Supabase Dashboard → Project Settings → API Keys.",
      };
    }
    return {
      configured: isSupabaseAdminConfigured,
      urlSet,
      keyFormat: "sb_secret",
    };
  }

  if (serviceKey.startsWith("eyJ")) {
    const role = inspectJwtRole(serviceKey);
    if (role === "service_role") {
      return {
        configured: isSupabaseAdminConfigured,
        urlSet,
        keyFormat: "jwt_service_role",
      };
    }
    if (role === "anon") {
      return {
        configured: isSupabaseAdminConfigured,
        urlSet,
        keyFormat: "jwt_anon_wrong_role",
        hint: "SUPABASE_SERVICE_ROLE_KEY holds the anon JWT instead of the service_role JWT.",
      };
    }
    return {
      configured: isSupabaseAdminConfigured,
      urlSet,
      keyFormat: "jwt_other",
    };
  }

  return {
    configured: isSupabaseAdminConfigured,
    urlSet,
    keyFormat: "unknown",
    hint: "Unrecognized key format; use Legacy service_role JWT (eyJ...) or active sb_secret_ key from Supabase Dashboard.",
  };
}

let admin: SupabaseClient | null = null;

export function getSupabaseAdmin(): SupabaseClient | null {
  if (!isSupabaseAdminConfigured) return null;
  if (!admin) {
    admin = createClient(url, serviceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }
  return admin;
}
