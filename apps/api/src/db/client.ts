import { Pool } from 'pg';
import { drizzle } from 'drizzle-orm/node-postgres';

export function connectPostgres(connectionString: string) {
  const pool = new Pool({ connectionString });
  const client = drizzle(pool); // Drizzle will use the pg Pool
  return { pool, client };
}

