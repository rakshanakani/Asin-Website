/**
 * WearVibe — 2,210+ Product Catalog (INR)
 * Includes:
 *  - 1,160+ Women's Collection (with 620+ Dresses across 6 Dress categories)
 *  - 1,050+ Men's & Unisex Streetwear Collection
 */
import generateCatalog, {
  ALL_CATEGORIES,
  DRESS_CATEGORIES,
} from '../../server/data/catalogGenerator.js';

const products = generateCatalog();

export const categories = ALL_CATEGORIES;
export const dressCategories = DRESS_CATEGORIES;
export const collections = ['All', 'Women', 'Men'];

export const allSizes = [
  'XS', 'S', 'M', 'L', 'XL', 'XXL',
  '5', '6', '7', '8', '9', '10', '11', '12',
  '26', '28', '30', '32', '34', '36', 'One Size',
];

export const allColors = [
  'Black', 'White', 'Cream', 'Dusty Rose', 'Emerald',
  'Cobalt', 'Sage', 'Terracotta', 'Charcoal', 'Lavender', 'Indigo', 'Orange',
];

export const sampleReviews = [
  { id: 1, user: 'Ananya S.', rating: 5, date: '2026-11-18', text: 'The fabric quality and drape on the midi dress are incredible. Worth every rupee!' },
  { id: 2, user: 'Rohan K.', rating: 5, date: '2026-11-15', text: 'Heavyweight hoodie feels super premium. Delivery in Bangalore took just 2 days.' },
  { id: 3, user: 'Meera P.', rating: 4, date: '2026-11-10', text: 'Love the wrap dress fit! True to size and the color looks even better in person.' },
  { id: 4, user: 'Kabir M.', rating: 5, date: '2026-11-05', text: 'WearVibe never misses. Ordered 3 tees and a pair of sneakers — 10/10.' },
];

export default products;
