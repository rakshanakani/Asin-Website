/**
 * WearVibe — Favorites Routes (MySQL + Supabase Auth)
 */
import express from 'express';
import pool from '../config/db.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

/* GET /api/favorites — get logged-in user's favorite products */
router.get('/', requireAuth, async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT p.id, p.name, p.slug, p.category_name AS category, p.collection,
              p.price_inr AS price, p.original_price_inr AS originalPrice, p.images
       FROM favorites f
       JOIN products p ON p.id = f.product_id
       WHERE f.user_id = ?
       ORDER BY f.created_at DESC`,
      [req.user.id]
    );

    const items = rows.map((r) => {
      const imgs = typeof r.images === 'string' ? JSON.parse(r.images) : r.images;
      return {
        id: r.id,
        name: r.name,
        slug: r.slug,
        category: r.category,
        collection: r.collection,
        price: Number(r.price),
        originalPrice: r.originalPrice ? Number(r.originalPrice) : null,
        image: imgs?.[0] || '',
      };
    });

    res.json({ items });
  } catch (err) {
    console.error('GET /api/favorites error:', err.message);
    res.status(500).json({ error: 'Failed to fetch favorites' });
  }
});

/* POST /api/favorites/:productId — add product to favorites */
router.post('/:productId', requireAuth, async (req, res) => {
  try {
    const productId = Number(req.params.productId);
    await pool.query(
      'INSERT IGNORE INTO favorites (user_id, product_id) VALUES (?, ?)',
      [req.user.id, productId]
    );
    res.status(201).json({ ok: true, productId });
  } catch (err) {
    res.status(500).json({ error: 'Failed to add favorite' });
  }
});

/* DELETE /api/favorites/:productId — remove product from favorites */
router.delete('/:productId', requireAuth, async (req, res) => {
  try {
    const productId = Number(req.params.productId);
    await pool.query(
      'DELETE FROM favorites WHERE user_id = ? AND product_id = ?',
      [req.user.id, productId]
    );
    res.json({ ok: true, productId });
  } catch (err) {
    res.status(500).json({ error: 'Failed to remove favorite' });
  }
});

export default router;
