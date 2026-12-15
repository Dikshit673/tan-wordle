import { Router } from 'express';

import { hmacAuth } from '../../shared/middleware/hmacAuth.js';
import { sessionInit } from './auth.controller.js';

const router = Router();

router.get('/init', hmacAuth, sessionInit);

export { router as authRouter };
