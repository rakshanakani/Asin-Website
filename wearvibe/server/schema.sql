-- ============================================================
-- WearVibe — MySQL Database Schema
-- Properly structured relational tables for Users, Categories,
-- Products, Favorites, Orders, and Order Items.
-- ============================================================

CREATE DATABASE IF NOT EXISTS wearvibe_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE wearvibe_db;

-- 1. Users (synced with Supabase Auth UUIDs)
CREATE TABLE IF NOT EXISTS users (
  id VARCHAR(64) PRIMARY KEY COMMENT 'Supabase Auth user UUID',
  email VARCHAR(255) NOT NULL UNIQUE,
  full_name VARCHAR(150) NOT NULL DEFAULT '',
  phone VARCHAR(30) DEFAULT NULL,
  role ENUM('customer', 'admin') NOT NULL DEFAULT 'customer',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_users_email (email),
  INDEX idx_users_role (role)
) ENGINE=InnoDB;

-- 2. Categories
CREATE TABLE IF NOT EXISTS categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  slug VARCHAR(120) NOT NULL UNIQUE,
  collection_type ENUM('Women', 'Men', 'Unisex') NOT NULL DEFAULT 'Unisex',
  description VARCHAR(255) DEFAULT NULL,
  image_url VARCHAR(500) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_categories_collection (collection_type)
) ENGINE=InnoDB;

-- 3. Products (2000+ products, prices in INR)
CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) NOT NULL UNIQUE,
  category_id INT DEFAULT NULL,
  category_name VARCHAR(100) NOT NULL,
  collection ENUM('Women', 'Men', 'Unisex') NOT NULL DEFAULT 'Unisex',
  price_inr DECIMAL(10, 2) NOT NULL,
  original_price_inr DECIMAL(10, 2) DEFAULT NULL,
  discount INT NOT NULL DEFAULT 0,
  description TEXT NOT NULL,
  sizes JSON NOT NULL,
  colors JSON NOT NULL,
  images JSON NOT NULL,
  rating DECIMAL(3, 2) NOT NULL DEFAULT 4.50,
  review_count INT NOT NULL DEFAULT 0,
  stock INT NOT NULL DEFAULT 25,
  tags JSON NOT NULL,
  popularity INT NOT NULL DEFAULT 50,
  created_at DATE NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_products_category FOREIGN KEY (category_id)
    REFERENCES categories(id) ON DELETE SET NULL,
  INDEX idx_products_collection (collection),
  INDEX idx_products_category (category_name),
  INDEX idx_products_price (price_inr),
  INDEX idx_products_popularity (popularity),
  INDEX idx_products_created (created_at)
) ENGINE=InnoDB;

-- 4. Favorites (Wishlist synced per authenticated user)
CREATE TABLE IF NOT EXISTS favorites (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id VARCHAR(64) NOT NULL,
  product_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_favorites_user FOREIGN KEY (user_id)
    REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_favorites_product FOREIGN KEY (product_id)
    REFERENCES products(id) ON DELETE CASCADE,
  UNIQUE KEY uniq_user_favorite (user_id, product_id),
  INDEX idx_favorites_user (user_id)
) ENGINE=InnoDB;

-- 5. Orders
CREATE TABLE IF NOT EXISTS orders (
  id VARCHAR(40) PRIMARY KEY,
  user_id VARCHAR(64) DEFAULT NULL,
  customer_email VARCHAR(255) NOT NULL,
  shipping_name VARCHAR(150) NOT NULL,
  shipping_address VARCHAR(255) NOT NULL,
  shipping_apartment VARCHAR(120) DEFAULT NULL,
  shipping_city VARCHAR(100) NOT NULL,
  shipping_state VARCHAR(100) NOT NULL,
  shipping_zip VARCHAR(20) NOT NULL,
  shipping_phone VARCHAR(30) DEFAULT NULL,
  shipping_method ENUM('standard', 'express') NOT NULL DEFAULT 'standard',
  payment_method ENUM('card', 'upi', 'paypal', 'cod') NOT NULL DEFAULT 'card',
  subtotal_inr DECIMAL(10, 2) NOT NULL,
  shipping_inr DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
  discount_inr DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
  total_inr DECIMAL(10, 2) NOT NULL,
  status ENUM('Processing', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled') NOT NULL DEFAULT 'Processing',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_orders_user FOREIGN KEY (user_id)
    REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_orders_user (user_id),
  INDEX idx_orders_status (status),
  INDEX idx_orders_created (created_at)
) ENGINE=InnoDB;

-- 6. Order Items
CREATE TABLE IF NOT EXISTS order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id VARCHAR(40) NOT NULL,
  product_id INT DEFAULT NULL,
  product_name VARCHAR(255) NOT NULL,
  product_image VARCHAR(500) DEFAULT NULL,
  size VARCHAR(30) NOT NULL,
  color VARCHAR(60) NOT NULL,
  quantity INT NOT NULL DEFAULT 1,
  unit_price_inr DECIMAL(10, 2) NOT NULL,
  CONSTRAINT fk_order_items_order FOREIGN KEY (order_id)
    REFERENCES orders(id) ON DELETE CASCADE,
  CONSTRAINT fk_order_items_product FOREIGN KEY (product_id)
    REFERENCES products(id) ON DELETE SET NULL,
  INDEX idx_order_items_order (order_id)
) ENGINE=InnoDB;
