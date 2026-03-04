import { drizzle } from 'drizzle-orm/node-postgres';
import { getPostgresClient } from './client';

const jwtPartRegex = /^[A-Za-z0-9_-]+$/;

function assertJwtFormat(jwt: string) {
  const parts = jwt.split('.');
  if (parts.length !== 3 || parts.some((part) => part.length === 0)) {
    throw new Error('INVALID_JWT_FORMAT');
  }
  if (!parts.every((part) => jwtPartRegex.test(part))) {
    throw new Error('INVALID_JWT_FORMAT');
  }
}

export async function withAuthDb<T>(
  jwt: string,
  callback: (db: ReturnType<typeof drizzle>) => Promise<T>
): Promise<T> {
  const client = await getPostgresClient();

  try {
    assertJwtFormat(jwt);
    await client.query(
      `select set_config('request.jwt.claims', $1, true)`,
      [jwt]
    );

    const db = drizzle(client);
    return await callback(db);
  } finally {
    client.release();
  }
}