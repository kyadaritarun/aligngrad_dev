const env = require('./src/config/env');
const { initDB } = require('./src/config/database');
const app = require('./app');

async function start() {
  await initDB();
  app.listen(env.PORT, () => {
    console.log(`[learn-admin] API listening on http://localhost:${env.PORT}`);
  });
}

start().catch((err) => {
  console.error('[learn-admin] Startup failed:', err);
  process.exit(1);
});
