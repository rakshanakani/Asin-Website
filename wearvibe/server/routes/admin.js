/**
 * WearVibe — Admin Panel API Routes
 * Protected by Supabase Auth + MySQL `role = 'admin'`
 */
import express from 'express';
import pool from '../config/db.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

router.use(requireAuth, requireAdmin);

/* GET /api/admin/stats */
router.get('/stats', async (req, res) => {
  try {
    const [[{ totalProducts }]] = await pool.query('SELECT COUNT(*) AS totalProducts FROM products');
    const [[{ womensProducts }]] = await pool.query("SELECT COUNT(*) AS womensProducts FROM products WHERE collection = 'Women'");
    const [[{ totalOrders }]] = await pool.query('SELECT COUNT(*) AS totalOrders FROM orders');
    const [[{ totalRevenue }]] = await pool.query('SELECT COALESCE(SUM(total_inr), 0) AS totalRevenue FROM orders');
    const [[{ totalUsers }]] = await pool.query('SELECT COUNT(*) AS totalUsers FROM users');

    res.json({
      totalProducts,
      womensProducts,
      totalOrders,
      totalRevenue: Number(totalRevenue),
      totalUsers,
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to load admin stats' });
  }
});

/* POST /api/admin/products */
router.post('/products', async (req, res) => {
  try {
    const {
      name,
      category,
      collection = 'Women',
      price,
      originalPrice = null,
      discount = 0,
      description,
      sizes = ['S', 'M', 'L'],
      colors = [{ name: 'Black', hex: '#0A0A0A' }],
      images = ['https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=750&fit=crop'],
      stock = 25,
      tags = ['new'],
    } = req.body;

    if (!name || !category || !price) {
      return res.status(400).json({ error: 'Name, category, and price are required' });
    }

    const slug = `${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`;
    const [result] = await pool.query(
      `INSERT INTO products (
        name, slug, category_name, collection, price_inr, original_price_inr,
        discount, description, sizes, colors, images, rating, review_count,
        stock, tags, popularity, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 4.8, 1, ?, ?, 80, CURDATE())`,
      [
        name,
        slug,
        category,
        collection,
        Number(price),
        originalPrice ? Number(originalPrice) : null,
        Number(discount || 0),
        description || `New ${name} from WearVibe ${collection} collection.`,
        JSON.stringify(sizes),
        JSON.stringify(colors),
        JSON.stringify(images),
        Number(stock),
        JSON.stringify(tags),
      ]
    );

    res.status(201).json({ id: result.insertId, slug, name, price: Number(price) });
  } catch (err) {
    console.error('POST /api/admin/products error:', err.message);
    res.status(500).json({ error: 'Failed to create product' });
  }
});

/* PUT /api/admin/products/:id */
router.put('/products/:id', async (req, res) => {
  try {
    const { name, price, stock, category, collection } = req.body;
    await pool.query(
      `UPDATE products SET
        name = COALESCE(?, name),
        price_inr = COALESCE(?, price_inr),
        stock = COALESCE(?, stock),
        category_name = COALESCE(?, category_name),
        collection = COALESCE(?, collection)
       WHERE id = ?`,
      [name || null, price ? Number(price) : null, stock !== undefined ? Number(stock) : null, category || null, collection || null, Number(req.params.id)]
    );
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update product' });
  }
});

/* DELETE /api/admin/products/:id */
router.delete('/products/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM products WHERE id = ?', [Number(req.params.id)]);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete product' });
  }
});

/* GET /api/admin/orders */
router.get('/orders', async (req, res) => {
  try {
    const [orders] = await pool.query('SELECT * FROM orders ORDER BY created_at DESC LIMIT 100');
    res.json({ orders });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

/* PATCH /api/admin/orders/:id/status */
router.patch('/orders/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    await pool.query('UPDATE orders SET status = ? WHERE id = ?', [status, req.params.id]);
    res.json({ ok: true, status });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update order status' });
  }
});

export default router;
