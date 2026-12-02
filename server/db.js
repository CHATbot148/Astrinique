/* ═══════════════════════════════════════════════════════════════════
   Database Configuration — PostgreSQL via node-postgres
   ═══════════════════════════════════════════════════════════════════ */

const { Pool } = require('pg');

if (!process.env.DATABASE_URL) {
  throw new Error('Missing required environment variable: DATABASE_URL');
}

const databaseUrl = new URL(process.env.DATABASE_URL);
['sslmode', 'sslcert', 'sslkey', 'sslrootcert'].forEach((key) => {
  databaseUrl.searchParams.delete(key);
});

const pool = new Pool({
  connectionString: databaseUrl.toString(),
  ssl: { rejectUnauthorized: true },
  max: 5,
  connectionTimeoutMillis: 10000,
  idleTimeoutMillis: 30000
});

pool.on('error', (error) => {
  console.error('[Database Pool Error]', error.message);
});

function toPostgresPlaceholders(sql) {
  let index = 0;
  return sql.replace(/\?/g, () => `$${++index}`);
}

function createStatement(query, sql) {
  const statement = toPostgresPlaceholders(sql);
  return {
    async get(...values) {
      const result = await query(statement, values);
      return result.rows[0] || null;
    },
    async all(...values) {
      const result = await query(statement, values);
      return result.rows;
    },
    async run(...values) {
      return query(statement, values);
    }
  };
}

async function transaction(callback) {
  const client = await pool.connect();
  let releaseError;
  try {
    await client.query('BEGIN');
    const tx = {
      prepare: (sql) => createStatement(client.query.bind(client), sql)
    };
    const result = await callback(tx);
    await client.query('COMMIT');
    return result;
  } catch (error) {
    try {
      await client.query('ROLLBACK');
    } catch (rollbackError) {
      releaseError = rollbackError;
      console.error('[Database Rollback Error]', rollbackError.message);
    }
    throw error;
  } finally {
    client.release(releaseError);
  }
}

module.exports = {
  prepare: (sql) => createStatement(pool.query.bind(pool), sql),
  query: (sql, values = []) => pool.query(sql, values),
  transaction,
  close: () => pool.end()
};
