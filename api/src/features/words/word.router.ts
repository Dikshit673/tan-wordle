import { Router } from 'express';

import { sessionAuth } from '../../shared/middleware/sessionAuth.js';
import { getWord } from './word.controller.js';

const router = Router();

router.get('/', sessionAuth, getWord);

export { router as wordRouter };
