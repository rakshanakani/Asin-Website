/**
 * WearVibe — Orders Routes (MySQL)
 */
import express from 'express';
import pool from '../config/db.js';
import { requireAuth, optionalAuth } from '../middleware/auth.js';

const router = express.Router();

/* GET /api/orders — list current user's orders */
router.get('/', requireAuth, async (req, res) => {
  try {
    const [orders] = await pool.query(
      'SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC',
      [req.user.id]
    );

    for (const order of orders) {
      const [items] = await pool.query(
        'SELECT * FROM order_items WHERE order_id = ?',
        [order.id]
      );
      order.items = items.map((it) => ({
        key: `${it.product_id}-${it.size}-${it.color}`,
        id: it.product_id,
        name: it.product_name,
        image: it.product_image,
        size: it.size,
        color: it.color,
        quantity: it.quantity,
        price: Number(it.unit_price_inr),
      }));
      order.total = Number(order.total_inr);
      order.date = order.created_at;
    }

    res.json({ orders });
  } catch (err) {
    console.error('GET /api/orders error:', err.message);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

/* POST /api/orders — create a new order */
router.post('/', optionalAuth, async (req, res) => {
  const conn = await pool.getConnection();
  try {
    const {
      items = [],
      shipping = {},
      shippingMethod = 'standard',
      paymentMethod = 'card',
      subtotal = 0,
      shippingCost = 0,
      discount = 0,
      total = 0,
      email = '',
    } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Order must include at least one item' });
    }

    const orderId = `WV-${Date.now()}`;
    await conn.beginTransaction();

    await conn.query(
      `INSERT INTO orders (
        id, user_id, customer_email, shipping_name, shipping_address,
        shipping_apartment, shipping_city, shipping_state, shipping_zip,
        shipping_phone, shipping_method, payment_method,
        subtotal_inr, shipping_inr, discount_inr, total_inr, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Processing')`,
      [
        orderId,
        req.user?.id || null,
        email || req.user?.email || '',
        shipping.name || 'Customer',
        shipping.address || '',
        shipping.apartment || null,
        shipping.city || '',
        shipping.state || '',
        shipping.zip || '',
        shipping.phone || null,
        shippingMethod,
        paymentMethod,
        Number(subtotal),
        Number(shippingCost),
        Number(discount),
        Number(total),
      ]
    );

    for (const item of items) {
      await conn.query(
        `INSERT INTO order_items (
          order_id, product_id, product_name, product_image, size, color, quantity, unit_price_inr
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          orderId,
          item.id || null,
          item.name,
          item.image || '',
          item.size || 'M',
          item.color || 'Black',
          Number(item.quantity || 1),
          Number(item.price),
        ]
      );
    }

    await conn.commit();
    res.status(201).json({
      id: orderId,
      status: 'Processing',
      total: Number(total),
      date: new Date().toISOString(),
      items,
    });
  } catch (err) {
    await conn.rollback();
    console.error('POST /api/orders error:', err.message);
    res.status(500).json({ error: 'Failed to place order' });
  } finally {
    conn.release();
  }
});

export default router;
