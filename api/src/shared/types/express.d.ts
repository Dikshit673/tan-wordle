import type { User } from './user.js';

declare module 'express' {
  interface Request {
    user?: User;
  }
}

export {};
