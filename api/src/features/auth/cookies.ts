import type { CookieOptions, Response } from 'express';

import { env } from '../../shared/config/env.js';

type CookieConfig = {
  name: string;
  options: CookieOptions;
};

const { NODE_ENV, AUTH_COOKIE_NAME } = env;
const IS_PROD = NODE_ENV === 'production';

const COOKIE_CONFIG: CookieConfig = {
  name: AUTH_COOKIE_NAME,
  options: {
    httpOnly: true,
    secure: IS_PROD,
    sameSite: IS_PROD ? 'strict' : 'lax',
    maxAge: 60 * 60 * 1000,
  },
};

export const setSessionCookie = (res: Response, token: string) => {
  const { name, options } = COOKIE_CONFIG;
  res.cookie(name, token, options);
};

export const clearSessionCookies = (res: Response) => {
  const { name, options } = COOKIE_CONFIG;
  res.clearCookie(name, options);
};
