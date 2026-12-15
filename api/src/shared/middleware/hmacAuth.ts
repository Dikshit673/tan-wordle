import crypto from 'crypto';

import { env } from '../config/env.js';
import { asyncHandler } from '../http/asyncHandler.js';
import { throwApiError } from '../http/sendResponse.js';

const { HMAC_SHARED_SECRET } = env;
const MAX_AGE_MS = 3 * 10 * 1000;

export const hmacAuth = asyncHandler(async (req, _, next) => {
  const signature = req.headers['x-signature'] as string;
  const timestamp = req.headers['x-timestamp'] as string;

  // console.log(req.headers);

  if (!signature || !timestamp)
    return throwApiError(401, 'Missing signature headers');

  // replay protection
  const now = Date.now();
  if (Math.abs(now - Number(timestamp)) > MAX_AGE_MS)
    return throwApiError(401, 'Expired timestamp');

  const secret = HMAC_SHARED_SECRET;
  const body = JSON.stringify(req.body || {});
  const url = req.originalUrl || '';
  const msg = body + timestamp + url;

  console.log({ msg, secret, body, timestamp, url });

  const expectedHex = crypto
    .createHmac('sha256', secret)
    .update(msg)
    .digest('hex');

  console.log({ providedHex: signature, expectedHex });

  // compare hex strings using timingSafeEqual
  const provided = Buffer.from(signature, 'hex');
  const expected = Buffer.from(expectedHex, 'hex');
  console.log({ provided, expected });
  console.log(!crypto.timingSafeEqual(provided, expected));

  if (
    provided.length !== expected.length ||
    !crypto.timingSafeEqual(provided, expected)
  )
    return throwApiError(401, 'Invalid signature');

  next();
});
