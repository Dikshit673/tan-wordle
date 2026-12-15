import { issueJwtToken } from '../../shared/auth/tokens.js';
import { env } from '../../shared/config/env.js';
import { asyncHandler } from '../../shared/http/asyncHandler.js';
import { sendApiResponse } from '../../shared/http/sendResponse.js';
import { setSessionCookie } from './cookies.js';

const { TRUSTED_CLIENT_ID } = env;

export const sessionInit = asyncHandler(async (_req, res) => {
  const user = { clientId: TRUSTED_CLIENT_ID };
  const sessionToken = issueJwtToken(user);
  setSessionCookie(res, sessionToken);
  return sendApiResponse(res, 200, 'Session initialized', null);
});
