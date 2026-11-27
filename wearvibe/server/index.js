/**
 * WearVibe — Express Backend Server
 * Connects MySQL database + Supabase Auth JWT verification.
 */
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { testDbConnection } from './config/db.js';
import productsRouter from './routes/products.js';
import favoritesRouter from './routes/favorites.js';
import ordersRouter from './routes/orders.js';
import authRouter from './routes/auth.js';
import adminRouter from './routes/admin.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:3000',
    credentials: true,
  })
);
app.use(express.json());

app.get('/api/health', async (req, res) => {
  const dbOk = await testDbConnection();
  res.json({
    status: 'ok',
    mysql: dbOk ? 'connected' : 'disconnected',
    supabaseConfigured: Boolean(process.env.SUPABASE_URL),
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/products', productsRouter);
app.use('/api/favorites', favoritesRouter);
app.use('/api/orders', ordersRouter);
app.use('/api/auth', authRouter);
app.use('/api/admin', adminRouter);

app.listen(PORT, async () => {
  const dbOk = await testDbConnection();
  console.log(`🚀 WearVibe API running on http://localhost:${PORT}`);
  console.log(`🗄️  MySQL status: ${dbOk ? 'Connected' : 'Not connected (configure server/.env)'}`);
});
