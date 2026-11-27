/**
 * WearVibe — Auth Sync Route
 * Syncs Supabase Auth user with MySQL `users` table & returns role.
 */
import express from 'express';
import pool from '../config/db.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

/* POST /api/auth/sync */
router.post('/sync', requireAuth, async (req, res) => {
  res.json({ user: req.user });
});

/* PATCH /api/auth/profile */
router.patch('/profile', requireAuth, async (req, res) => {
  try {
    const { full_name, phone } = req.body;
    await pool.query(
      'UPDATE users SET full_name = COALESCE(?, full_name), phone = COALESCE(?, phone) WHERE id = ?',
      [full_name || null, phone || null, req.user.id]
    );
    const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [req.user.id]);
    res.json({ user: rows[0] });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update profile' });
  }
});

export default router;
