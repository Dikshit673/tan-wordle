import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import { rateLimit } from 'express-rate-limit';
import path from 'path';

import { authRouter } from './features/auth/auth.router.js';
import { baseRouter } from './features/base/base.router.js';
import { wordRouter } from './features/words/word.router.js';
import { env } from './shared/config/env.js';

const { PORT, CLIENT_URL } = env;
const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 20,
  message: 'Too many requests',
});

const app = express();

app.use(limiter);
app.use(express.json());
app.use(cookieParser());
app.use(express.static(path.join(process.cwd(), 'public')));
app.use(
  cors({
    origin: CLIENT_URL,
    methods: ['GET'],
    credentials: true,
  })
);

// routes
app.use(baseRouter);
app.use('/api/v1/auth', authRouter);
app.use('/api/v1/word', wordRouter);

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
