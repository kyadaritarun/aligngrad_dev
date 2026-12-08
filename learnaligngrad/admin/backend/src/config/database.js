const fs = require('fs');
const path = require('path');
const { Pool } = require('pg');
const env = require('./env');
const { seedCatalog } = require('../db/seed');

let pool = null;

function quoteIdentifier(name) {
  return `"${String(name).replace(/"/g, '""')}"`;
}

function quoteSearchPath(schema) {
  const identifier = quoteIdentifier(schema);
  return identifier.replace(/\\/g, '\\\\').replace(/ /g, '\\ ');
}

function buildPoolConfig(databaseUrl) {
  const url = new URL(databaseUrl);
  const schema = url.searchParams.get('schema') || env.DB_SCHEMA || 'learn_aligngrad';
  url.searchParams.delete('schema');
  return {
    schema,
    config: {
      connectionString: url.toString(),
      max: env.DB_POOL_MAX,
      connectionTimeoutMillis: env.DB_POOL_TIMEOUT * 1000,
      idleTimeoutMillis: 30000,
      options: `-c search_path=${quoteSearchPath(schema)}`
    }
  };
}

function getDB() {
  if (pool) return pool;
  if (!env.DATABASE_URL) {
    throw new Error('[learn-admin] DATABASE_URL is not configured.');
  }
  const { config } = buildPoolConfig(env.DATABASE_URL);
  pool = new Pool(config);
  pool.on('error', (err) => {
    console.error('[learn-admin] PostgreSQL idle client error:', err.message);
  });
  return pool;
}

async function initDB() {
  const db = getDB();
  const { schema } = buildPoolConfig(env.DATABASE_URL);
  const client = await db.connect();
  try {
    await client.query(`CREATE SCHEMA IF NOT EXISTS ${quoteIdentifier(schema)}`);
    await client.query(`SET search_path TO ${quoteIdentifier(schema)}`);
    const schemaSql = fs.readFileSync(path.resolve(__dirname, '../db/schema.sql'), 'utf8');
    await client.query(schemaSql);
    await seedCatalog(client);
    console.log(`[learn-admin] PostgreSQL ready (schema: ${schema})`);
  } finally {
    client.release();
  }
}

module.exports = { getDB, initDB, buildPoolConfig };
