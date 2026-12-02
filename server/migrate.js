const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const { Pool } = require('pg');

if (!process.env.DATABASE_MIGRATION_URL) {
  throw new Error('Missing required environment variable: DATABASE_MIGRATION_URL');
}

const pool = new Pool({
  connectionString: process.env.DATABASE_MIGRATION_URL,
  ssl: { rejectUnauthorized: true },
  max: 1,
  connectionTimeoutMillis: 10000
});

async function migrate() {
  const migrationDir = path.join(__dirname, 'migrations');
  const migrations = fs.readdirSync(migrationDir)
    .filter((file) => /^\d+_.+\.sql$/.test(file))
    .sort();

  await pool.query(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      version TEXT PRIMARY KEY,
      applied_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `);

  for (const file of migrations) {
    const version = file.replace(/\.sql$/, '');
    const { rows } = await pool.query(
      'SELECT 1 FROM schema_migrations WHERE version = $1',
      [version]
    );
    if (rows.length) continue;

    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      await client.query(fs.readFileSync(path.join(migrationDir, file), 'utf8'));
      await client.query(
        'INSERT INTO schema_migrations (version) VALUES ($1) ON CONFLICT (version) DO NOTHING',
        [version]
      );
      await client.query('COMMIT');
      console.log(`Applied database migration ${version}`);
    } catch (error) {
      try {
        await client.query('ROLLBACK');
      } catch (rollbackError) {
        console.error('[Migration Rollback Error]', rollbackError.message);
      }
      throw error;
    } finally {
      client.release();
    }
  }
}

migrate()
  .catch((error) => {
    console.error('[Database Migration Error]', error.message);
    process.exitCode = 1;
  })
  .finally(() => pool.end());
