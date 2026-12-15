import { Router } from 'express';

import {
  baseController,
  healthController,
} from './base.controller.js';

const router = Router();

router.get('/', baseController);

router.get('/health', healthController);

export { router as baseRouter };
