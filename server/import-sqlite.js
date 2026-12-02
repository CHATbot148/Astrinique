const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env.local') });

const { DatabaseSync } = require('node:sqlite');
const { Pool } = require('pg');

if (!process.env.DATABASE_URL) {
  throw new Error('Missing required environment variable: DATABASE_URL');
}

const sourcePath = path.join(__dirname, 'data', 'astrinique.db');
const source = new DatabaseSync(sourcePath, { readOnly: true });
const databaseUrl = new URL(process.env.DATABASE_URL);
['sslmode', 'sslcert', 'sslkey', 'sslrootcert'].forEach((key) => {
  databaseUrl.searchParams.delete(key);
});

const pool = new Pool({
  connectionString: databaseUrl.toString(),
  ssl: { rejectUnauthorized: true },
  max: 1,
  connectionTimeoutMillis: 10000
});

function isActive(row) {
  return !row.used && Date.parse(row.expires_at) > Date.now();
}

async function importRecords() {
  const users = source.prepare('SELECT * FROM users').all();
  const activeCodes = source.prepare('SELECT * FROM verification_codes')
    .all()
    .filter(isActive);
  const activeResets = source.prepare('SELECT * FROM password_resets')
    .all()
    .filter(isActive);
  const contacts = source.prepare('SELECT * FROM contacts').all();
  const client = await pool.connect();

  try {
    await client.query('BEGIN');
    const existing = await client.query(`
      SELECT
        (SELECT COUNT(*) FROM users) AS users,
        (SELECT COUNT(*) FROM verification_codes) AS verification_codes,
        (SELECT COUNT(*) FROM password_resets) AS password_resets,
        (SELECT COUNT(*) FROM contacts) AS contacts
    `);
    if (Object.values(existing.rows[0]).some((count) => Number(count) > 0)) {
      throw new Error('Target tables are not empty; refusing to import duplicate or conflicting records.');
    }

    for (const user of users) {
      await client.query(
        `INSERT INTO users
          (id, name, email, password_hash, google_id, avatar_url, phone, company, location, bio,
           email_verified, created_at, updated_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11,
                 COALESCE($12::timestamptz, CURRENT_TIMESTAMP),
                 COALESCE($13::timestamptz, CURRENT_TIMESTAMP))`,
        [
          user.id, user.name, user.email, user.password_hash, user.google_id, user.avatar_url,
          user.phone || '', user.company || '', user.location || '', user.bio || '',
          user.email_verified ? 1 : 0, user.created_at || null, user.updated_at || null
        ]
      );
    }

    for (const code of activeCodes) {
      await client.query(
        `INSERT INTO verification_codes
          (id, user_id, email, purpose, code_hash, expires_at, used, created_at)
         VALUES ($1, $2, $3, $4, $5, $6, 0, COALESCE($7::timestamptz, CURRENT_TIMESTAMP))`,
        [code.id, code.user_id, code.email, code.purpose, code.code_hash, code.expires_at, code.created_at || null]
      );
    }

    for (const reset of activeResets) {
      await client.query(
        `INSERT INTO password_resets (id, user_id, token, expires_at, used, created_at)
         VALUES ($1, $2, $3, $4, 0, COALESCE($5::timestamptz, CURRENT_TIMESTAMP))`,
        [reset.id, reset.user_id, reset.token, reset.expires_at, reset.created_at || null]
      );
    }

    for (const contact of contacts) {
      await client.query(
        `INSERT INTO contacts
          (id, name, email, phone, project, budget, timeline, description, status, created_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, COALESCE($10::timestamptz, CURRENT_TIMESTAMP))`,
        [
          contact.id, contact.name, contact.email, contact.phone, contact.project, contact.budget,
          contact.timeline, contact.description, contact.status || 'new', contact.created_at || null
        ]
      );
    }

    await client.query('COMMIT');
    console.log(`Imported ${users.length} users, ${activeCodes.length} active verification codes, ${activeResets.length} active password resets, and ${contacts.length} contacts.`);
    console.log('Existing sessions were not imported; users will need to sign in again.');
  } catch (error) {
    try {
      await client.query('ROLLBACK');
    } catch (rollbackError) {
      console.error('[SQLite Import Rollback Error]', rollbackError.message);
    }
    throw error;
  } finally {
    client.release();
  }
}

importRecords()
  .catch((error) => {
    console.error('[SQLite Import Error]', error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    source.close();
    await pool.end();
  });
