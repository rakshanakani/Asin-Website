/**
 * WearVibe — Auth & Admin Middleware
 * Verifies Supabase JWT and syncs user record in MySQL.
 */
import supabase from '../config/supabase.js';
import pool from '../config/db.js';

const adminEmails = (process.env.ADMIN_EMAILS || '')
  .split(',')
  .map((e) => e.trim().toLowerCase())
  .filter(Boolean);

/**
 * Upserts a Supabase user into MySQL `users` table and returns the DB row.
 */
export async function syncUserToMySQL(supaUser) {
  const email = (supaUser.email || '').toLowerCase();
  const fullName =
    supaUser.user_metadata?.full_name ||
    supaUser.user_metadata?.name ||
    email.split('@')[0] ||
    'WearVibe User';

  const isEnvAdmin = adminEmails.includes(email);

  await pool.query(
    `INSERT INTO users (id, email, full_name, role)
     VALUES (?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE
       email = VALUES(email),
       full_name = IF(full_name = '', VALUES(full_name), full_name),
       role = IF(? = 1, 'admin', role)`,
    [supaUser.id, email, fullName, isEnvAdmin ? 'admin' : 'customer', isEnvAdmin ? 1 : 0]
  );

  const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [
    supaUser.id,
  ]);
  return rows[0];
}

/**
 * Requires a valid Supabase Bearer token.
 */
export async function requireAuth(req, res, next) {
  try {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;

    if (!token) {
      return res.status(401).json({ error: 'Authentication required' });
    }

    if (!supabase) {
      return res.status(503).json({
        error: 'Supabase is not configured on the server (.env missing)',
      });
    }

    const { data, error } = await supabase.auth.getUser(token);
    if (error || !data?.user) {
      return res.status(401).json({ error: 'Invalid or expired session token' });
    }

    const dbUser = await syncUserToMySQL(data.user);
    req.user = dbUser;
    req.supabaseUser = data.user;
    next();
  } catch (err) {
    console.error('Auth middleware error:', err);
    res.status(500).json({ error: 'Authentication verification failed' });
  }
}

/**
 * Optional auth (attaches req.user if token is present, otherwise continues as guest).
 */
export async function optionalAuth(req, res, next) {
  try {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;
    if (token && supabase) {
      const { data } = await supabase.auth.getUser(token);
      if (data?.user) {
        req.user = await syncUserToMySQL(data.user);
      }
    }
  } catch {
    // Ignore optional auth failures
  }
  next();
}

/**
 * Requires admin role.
 */
export function requireAdmin(req, res, next) {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin privileges required' });
  }
  next();
}
