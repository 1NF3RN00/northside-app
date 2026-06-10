import { z } from "zod";

const envSchema = z.object({
  MIDDLEWARE_API_URL: z.string().url(),
  MIDDLEWARE_API_KEY: z.string().min(1),
  MIDDLEWARE_WORKSPACE_ID: z.string().min(1),
});

export type MiddlewareEnv = z.infer<typeof envSchema>;

export function getMiddlewareEnv(): MiddlewareEnv {
  const parsed = envSchema.safeParse({
    MIDDLEWARE_API_URL: process.env.MIDDLEWARE_API_URL,
    MIDDLEWARE_API_KEY: process.env.MIDDLEWARE_API_KEY,
    MIDDLEWARE_WORKSPACE_ID: process.env.MIDDLEWARE_WORKSPACE_ID,
  });

  if (!parsed.success) {
    throw new Error(
      `Missing middleware env: ${parsed.error.issues.map((i) => i.path.join(".")).join(", ")}`,
    );
  }

  return parsed.data;
}
