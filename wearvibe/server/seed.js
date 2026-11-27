/**
 * WearVibe — MySQL Database Seeder
 * Creates schema from schema.sql and inserts 2,210+ products
 * (1,160+ Women's including 620+ Dresses + 1,050 Men's/Unisex).
 *
 * Run: npm run seed
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import generateCatalog, { ALL_CATEGORIES } from './data/catalogGenerator.js';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function seed() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    multipleStatements: true,
  });

  console.log('🔌 Connected to MySQL server');

  const schemaSql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
  await connection.query(schemaSql);
  console.log('✅ Schema created / verified (wearvibe_db)');

  await connection.query(`USE \`${process.env.DB_NAME || 'wearvibe_db'}\``);

  // Seed categories
  for (const catName of ALL_CATEGORIES) {
    const slug = catName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const colType =
      catName.includes('Dress') || catName === 'Tops & Crop Tees' || catName === 'Co-ord Sets'
        ? 'Women'
        : 'Unisex';
    await connection.query(
      `INSERT INTO categories (name, slug, collection_type)
       VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE name = VALUES(name)`,
      [catName, slug, colType]
    );
  }
  const [catRows] = await connection.query('SELECT id, name FROM categories');
  const catMap = Object.fromEntries(catRows.map((c) => [c.name, c.id]));

  // Seed 2,210+ products in batches of 250
  const catalog = generateCatalog();
  console.log(`📦 Seeding ${catalog.length} products into MySQL...`);

  const batchSize = 250;
  for (let i = 0; i < catalog.length; i += batchSize) {
    const batch = catalog.slice(i, i + batchSize);
    const values = batch.map((p) => [
      p.id,
      p.name,
      p.slug,
      catMap[p.category] || null,
      p.category,
      p.collection,
      p.price,
      p.originalPrice,
      p.discount,
      p.description,
      JSON.stringify(p.sizes),
      JSON.stringify(p.colors),
      JSON.stringify(p.images),
      p.rating,
      p.reviewCount,
      p.stock,
      JSON.stringify(p.tags),
      p.popularity,
      p.createdAt,
    ]);

    await connection.query(
      `INSERT INTO products (
         id, name, slug, category_id, category_name, collection,
         price_inr, original_price_inr, discount, description,
         sizes, colors, images, rating, review_count, stock,
         tags, popularity, created_at
       ) VALUES ?
       ON DUPLICATE KEY UPDATE
         price_inr = VALUES(price_inr),
         stock = VALUES(stock),
         collection = VALUES(collection)`,
      [values]
    );
  }

  console.log(`🎉 Successfully seeded ${catalog.length} products!`);
  await connection.end();
}

seed().catch((err) => {
  console.error('❌ Seed failed:', err.message);
  process.exit(1);
});
