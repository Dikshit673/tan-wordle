import 'dotenv/config';

import http from 'http';

import app from './app.js';
import { env } from './shared/config/env.js';

// Only run the HTTP server locally; Vercel handles requests via the exported app
if (!process.env['VERCEL']) {
  const PORT = env.PORT || 3000;
  const server = http.createServer(app);

  server.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
  });
}

export default app;
