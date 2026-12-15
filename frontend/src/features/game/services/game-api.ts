import { z } from 'zod';

import type { WordChallenge } from '@/features/game/types';
import { env } from '@/shared/lib/env';

const apiEnvelopeSchema = z.object({
  success: z.boolean(),
  message: z.string(),
  statusCode: z.number(),
  data: z.unknown(),
});

const challengeSchema = z.object({
  length: z.number().int().min(3).max(8),
  hint: z.string(),
  word: z.string().min(1),
});

const apiBaseUrl = import.meta.env.DEV
  ? ''
  : env.VITE_API_URL.replace(/\/+$/, '');

export async function fetchWordChallenge(
  length: number
): Promise<WordChallenge & { answer: string }> {
  await initializeSession();

  const response = await fetch(
    `${apiBaseUrl}/api/v1/word?length=${encodeURIComponent(length)}`,
    { credentials: 'include' }
  );
  const payload = await readApiResponse(response);
  const challenge = challengeSchema.parse(payload.data);

  return {
    ...challenge,
    answer: await decryptWord(challenge.word),
  };
}

async function initializeSession(): Promise<void> {
  const path = '/api/v1/auth/init';
  const { signature, timestamp } = await createHmacSignature(path);
  const response = await fetch(`${apiBaseUrl}/api/v1/auth/init`, {
    credentials: 'include',
    headers: {
      'x-signature': signature,
      'x-timestamp': timestamp,
    },
  });
  const payload = await readApiResponse(response);
  if (payload.data !== null) {
    throw new Error('The session endpoint returned an unexpected response.');
  }
}

async function readApiResponse(response: Response) {
  let payload: unknown;
  try {
    payload = await response.json();
  } catch (error) {
    throw new Error('The API returned an invalid response.', { cause: error });
  }

  const parsed = apiEnvelopeSchema.safeParse(payload);
  if (!parsed.success) {
    throw new Error('The API response did not match the expected format.', {
      cause: parsed.error,
    });
  }
  if (!response.ok || !parsed.data.success) {
    throw new Error(
      parsed.data.message || `Request failed (${response.status}).`
    );
  }
  return parsed.data;
}

async function createHmacSignature(path: string) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(env.VITE_HMAC_SHARED_SECRET),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const timestamp = Date.now().toString();
  const message = `{}${timestamp}${path}`;
  const signature = await crypto.subtle.sign(
    'HMAC',
    key,
    encoder.encode(message)
  );
  const signatureHex = Array.from(new Uint8Array(signature), (byte) =>
    byte.toString(16).padStart(2, '0')
  ).join('');

  return { signature: signatureHex, timestamp };
}

async function decryptWord(encryptedWord: string): Promise<string> {
  const encoder = new TextEncoder();
  const keyHash = await crypto.subtle.digest(
    'SHA-256',
    encoder.encode(env.VITE_WORD_SECRET)
  );
  const key = await crypto.subtle.importKey(
    'raw',
    keyHash,
    { name: 'AES-GCM' },
    false,
    ['decrypt']
  );
  const encryptedBytes = Uint8Array.from(atob(encryptedWord), (character) =>
    character.charCodeAt(0)
  );
  if (encryptedBytes.length < 29) {
    throw new Error('The API returned an invalid encrypted word.');
  }

  const iv = encryptedBytes.subarray(0, 12);
  const tag = encryptedBytes.subarray(12, 28);
  const ciphertext = encryptedBytes.subarray(28);
  const ciphertextAndTag = new Uint8Array(ciphertext.length + tag.length);
  ciphertextAndTag.set(ciphertext);
  ciphertextAndTag.set(tag, ciphertext.length);

  const plaintext = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv },
    key,
    ciphertextAndTag
  );
  return new TextDecoder().decode(plaintext).toUpperCase();
}
