import http from 'http';

import app from './app.js';
import { env } from './shared/config/env.js';

const PORT = env.PORT || 3000;
const server = http.createServer(app);

server.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});

export default app;
