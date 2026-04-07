import { cookies } from 'next/headers';
import { getDatabase, DbApiSession, DbAdminUser } from '@/lib/db';
import { generateSessionId } from './password';

const SESSION_COOKIE_NAME = 'portfolio_session';
const SESSION_DURATION_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

export interface SessionUser {
  id: number;
  username: string;
}

export async function createSession(userId: number): Promise<string> {
  const db = getDatabase();
  const sessionId = generateSessionId();
  const expiresAt = new Date(Date.now() + SESSION_DURATION_MS).toISOString();

  db.prepare(
    'INSERT INTO api_sessions (id, user_id, expires_at) VALUES (?, ?, ?)'
  ).run(sessionId, userId, expiresAt);

  // Set cookie
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, sessionId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    expires: new Date(expiresAt),
    path: '/',
  });

  return sessionId;
}

export async function getSession(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (!sessionId) {
    return null;
  }

  const db = getDatabase();

  // Clean up expired sessions first
  db.prepare("DELETE FROM api_sessions WHERE expires_at < datetime('now')").run();

  // Get session with user
  const session = db
    .prepare(`
      SELECT s.id, s.user_id, s.expires_at, u.username
      FROM api_sessions s
      JOIN admin_users u ON s.user_id = u.id
      WHERE s.id = ? AND s.expires_at > datetime('now')
    `)
    .get(sessionId) as (DbApiSession & { username: string }) | undefined;

  if (!session) {
    // Invalid session - return null without deleting cookie
    // (can only delete cookies in Route Handlers, not server components)
    return null;
  }

  return {
    id: session.user_id,
    username: session.username,
  };
}

export async function deleteSession(): Promise<void> {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (sessionId) {
    const db = getDatabase();
    db.prepare('DELETE FROM api_sessions WHERE id = ?').run(sessionId);
  }

  cookieStore.delete(SESSION_COOKIE_NAME);
}

export async function isValidSession(): Promise<boolean> {
  const session = await getSession();
  return session !== null;
}
