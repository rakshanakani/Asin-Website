/**
 * WearVibe — Products & Categories Routes
 */
import express from 'express';
import pool from '../config/db.js';
import { DRESS_CATEGORIES } from '../data/catalogGenerator.js';

const router = express.Router();

function parseProductRow(row) {
  const safeJson = (val, fallback) => {
    if (Array.isArray(val) || (typeof val === 'object' && val !== null)) return val;
    try {
      return JSON.parse(val);
    } catch {
      return fallback;
    }
  };
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    category: row.category_name,
    collection: row.collection,
    price: Number(row.price_inr),
    originalPrice: row.original_price_inr ? Number(row.original_price_inr) : null,
    discount: Number(row.discount || 0),
    description: row.description,
    sizes: safeJson(row.sizes, []),
    colors: safeJson(row.colors, []),
    images: safeJson(row.images, []),
    rating: Number(row.rating),
    reviewCount: Number(row.review_count),
    stock: Number(row.stock),
    tags: safeJson(row.tags, []),
    popularity: Number(row.popularity),
    createdAt: row.created_at,
  };
}

/* GET /api/products — paginated, filtered, sorted */
router.get('/', async (req, res) => {
  try {
    const {
      q = '',
      collection = '',
      category = '',
      dressesOnly = '',
      size = '',
      color = '',
      sale = '',
      minPrice = 0,
      maxPrice = 999999,
      sort = 'newest',
      page = 1,
      limit = 24,
    } = req.query;

    const where = ['price_inr >= ? AND price_inr <= ?'];
    const params = [Number(minPrice) || 0, Number(maxPrice) || 999999];

    if (q.trim()) {
      where.push('(name LIKE ? OR category_name LIKE ? OR description LIKE ?)');
      const like = `%${q.trim()}%`;
      params.push(like, like, like);
    }

    if (collection && collection !== 'All') {
      where.push('collection = ?');
      params.push(collection);
    }

    if (dressesOnly === 'true') {
      where.push(`category_name IN (${DRESS_CATEGORIES.map(() => '?').join(',')})`);
      params.push(...DRESS_CATEGORIES);
    } else if (category) {
      const cats = category.split(',').map((c) => c.trim()).filter(Boolean);
      if (cats.length > 0) {
        where.push(`category_name IN (${cats.map(() => '?').join(',')})`);
        params.push(...cats);
      }
    }

    if (sale === 'true') {
      where.push('discount > 0');
    }

    if (size) {
      const sizes = size.split(',').map((s) => s.trim()).filter(Boolean);
      if (sizes.length > 0) {
        where.push(`(${sizes.map(() => 'JSON_CONTAINS(sizes, JSON_QUOTE(?))').join(' OR ')})`);
        params.push(...sizes);
      }
    }

    if (color) {
      const colors = color.split(',').map((c) => c.trim()).filter(Boolean);
      if (colors.length > 0) {
        where.push(`(${colors.map(() => 'colors LIKE ?').join(' OR ')})`);
        params.push(...colors.map((c) => `%"${c}"%`));
      }
    }

    const whereSql = where.length ? `WHERE ${where.join(' AND ')}` : '';

    let orderSql = 'ORDER BY created_at DESC, id DESC';
    if (sort === 'price-low') orderSql = 'ORDER BY price_inr ASC';
    else if (sort === 'price-high') orderSql = 'ORDER BY price_inr DESC';
    else if (sort === 'popularity') orderSql = 'ORDER BY popularity DESC, review_count DESC';

    const pageNum = Math.max(1, Number(page) || 1);
    const pageSize = Math.min(100, Math.max(1, Number(limit) || 24));
    const offset = (pageNum - 1) * pageSize;

    const [[{ total }]] = await pool.query(
      `SELECT COUNT(*) AS total FROM products ${whereSql}`,
      params
    );

    const [rows] = await pool.query(
      `SELECT * FROM products ${whereSql} ${orderSql} LIMIT ? OFFSET ?`,
      [...params, pageSize, offset]
    );

    res.json({
      items: rows.map(parseProductRow),
      total,
      page: pageNum,
      totalPages: Math.ceil(total / pageSize),
    });
  } catch (err) {
    console.error('GET /api/products error:', err.message);
    res.status(500).json({ error: 'Failed to load products' });
  }
});

/* GET /api/products/:slug */
router.get('/:slug', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM products WHERE slug = ? LIMIT 1', [
      req.params.slug,
    ]);
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(parseProductRow(rows[0]));
  } catch (err) {
    res.status(500).json({ error: 'Failed to load product' });
  }
});

export default router;
