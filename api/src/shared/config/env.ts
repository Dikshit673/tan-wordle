import dotenv from 'dotenv';
import z from 'zod';

dotenv.config();

export const envSchema = z.object({
  // Application settings
  NODE_ENV: z.enum(['development', 'production']).default('production'),
  PORT: z.coerce.number().default(5000),

  // Encryption and authentication
  WORD_SECRET: z.string(),
  JWT_SECRET: z.string(),
  AUTH_COOKIE_NAME: z.string(),
  TRUSTED_CLIENT_ID: z.string(),
  HMAC_SHARED_SECRET: z.string(),

  // URLs
  CLIENT_URL: z.url(),
});

export type envType = z.infer<typeof envSchema>;

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error(
    '❌ Invalid environment variables:\n',
    z.treeifyError(parsed.error)
  );
  process.exit(1);
}

const env = parsed.data;

export { env };
