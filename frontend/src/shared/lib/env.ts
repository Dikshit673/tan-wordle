import { z } from 'zod';

const envSchema = z.object({
  VITE_API_URL: z.url(),
  VITE_HMAC_SHARED_SECRET: z.string().min(1),
  VITE_WORD_SECRET: z.string().min(1),
});

export const env = envSchema.parse(import.meta.env);
