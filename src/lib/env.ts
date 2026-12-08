import { z } from "zod";

const isPlaceholderValue = (val?: string | null): boolean => {
  if (!val) return true;
  const trimmed = val.trim().toLowerCase();
  return (
    trimmed === "" ||
    trimmed.includes("placeholder") ||
    trimmed.includes("your-project-ref") ||
    trimmed.includes("your-supabase") ||
    trimmed.includes("re_your_")
  );
};

const publicEnvSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.string().url().default("http://localhost:3000"),
  NEXT_PUBLIC_SUPABASE_URL: z.string().default(""),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().default(""),
});

const serverEnvSchema = z.object({
  SUPABASE_SERVICE_ROLE_KEY: z.string().default(""),
  RESEND_API_KEY: z.string().default(""),
  CONTACT_TO_EMAIL: z.string().email().default("Letstalk@ohdesignstudio.com"),
  CONTACT_FROM_EMAIL: z
    .string()
    .min(3)
    .default("OH! Design Studio <onboarding@resend.dev>"),
});

export function getPublicEnv() {
  return publicEnvSchema.parse({
    NEXT_PUBLIC_SITE_URL:
      process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL || "",
    NEXT_PUBLIC_SUPABASE_ANON_KEY:
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "",
  });
}

export function getServerEnv() {
  return serverEnvSchema.parse({
    SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY || "",
    RESEND_API_KEY: process.env.RESEND_API_KEY || "",
    CONTACT_TO_EMAIL:
      process.env.CONTACT_TO_EMAIL || "Letstalk@ohdesignstudio.com",
    CONTACT_FROM_EMAIL:
      process.env.CONTACT_FROM_EMAIL ||
      "OH! Design Studio <onboarding@resend.dev>",
  });
}

export function isSupabaseConfigured(): boolean {
  const pub = getPublicEnv();
  return (
    !isPlaceholderValue(pub.NEXT_PUBLIC_SUPABASE_URL) &&
    !isPlaceholderValue(pub.NEXT_PUBLIC_SUPABASE_ANON_KEY) &&
    pub.NEXT_PUBLIC_SUPABASE_URL.startsWith("http")
  );
}

export function isSupabaseAdminConfigured(): boolean {
  const srv = getServerEnv();
  return isSupabaseConfigured() && !isPlaceholderValue(srv.SUPABASE_SERVICE_ROLE_KEY);
}

export function isResendConfigured(): boolean {
  const srv = getServerEnv();
  return (
    !isPlaceholderValue(srv.RESEND_API_KEY) &&
    srv.RESEND_API_KEY.startsWith("re_")
  );
}
