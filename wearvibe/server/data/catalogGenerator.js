/**
 * WearVibe — Deterministic 2,150+ Product Catalog Generator
 * Generates:
 *  - 1,100+ Women's Collection items (including 600+ Dresses across 6 dress categories)
 *  - 1,050+ Men's & Unisex Streetwear items
 * All prices in INR (₹).
 */

const CATEGORY_IMAGES = {
  'Midi Dresses': [
    'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=750&fit=crop',
    'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&h=750&fit=crop',
    'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&h=750&fit=crop',
  ],
  'Maxi Dresses': [
    'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&h=750&fit=crop',
    'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600&h=750&fit=crop',
    'https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?w=600&h=750&fit=crop',
  ],
  'Bodycon Dresses': [
    'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600&h=750&fit=crop',
    'https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=600&h=750&fit=crop',
    'https://images.unsplash.com/photo-1612336307429-8a898d10e223?w=600&h=750&fit=crop',
  ],
  'Wrap Dresses': [
    'https://images.unsplash.com/photo-1618932260643-eee4a2f652a6?w=600&h=750&fit=crop',
    'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=600&h=750&fit=crop',
    'https://images.unsplash.com/photo-1550639525-c97d455acf70?w=600&h=750&fit=crop',
  ],
  'Shirt Dresses': [
    'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600&h=750&fit=crop',
    'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=600&h=750&fit=crop',
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=750&fit=crop',
  ],
  'Streetwear Dresses': [
    'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600&h=750&fit=crop',
    'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&h=750&fit=crop',
    'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=600&h=750&fit=crop',
  ],
  'Tops & Crop Tees': [
    'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600&h=750&fit=crop',
    'https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=600&h=750&fit=crop',
    'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=600&h=750&fit=crop',
  ],
  'Co-ord Sets': [
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=750&fit=crop',
    'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&h=750&fit=crop',
    'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=600&h=750&fit=crop',
  ],
  'T-Shirts': [
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=750&fit=crop',
    'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&h=750&fit=crop',
    'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&h=750&fit=crop',
  ],
  Hoodies: [
    'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&h=750&fit=crop',
    'https://images.unsplash.com/photo-1578768079470-f0e7e3303b34?w=600&h=750&fit=crop',
    'https://images.unsplash.com/photo-1611312449408-fcece27cdbb7?w=600&h=750&fit=crop',
  ],
  Jeans: [
    'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&h=750&fit=crop',
    'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&h=750&fit=crop',
    'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&h=750&fit=crop',
  ],
  Sneakers: [
    'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=600&h=750&fit=crop',
    'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&h=750&fit=crop',
    'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600&h=750&fit=crop',
  ],
  Accessories: [
    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=750&fit=crop',
    'https://images.unsplash.com/photo-1588850561407-ed78c334e67a?w=600&h=750&fit=crop',
    'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600&h=750&fit=crop',
  ],
};

const COLOR_PALETTE = [
  { name: 'Black', hex: '#0A0A0A' },
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Cream', hex: '#FFFDD0' },
  { name: 'Dusty Rose', hex: '#D4A5A5' },
  { name: 'Emerald', hex: '#10B981' },
  { name: 'Cobalt', hex: '#2563EB' },
  { name: 'Sage', hex: '#84A98C' },
  { name: 'Terracotta', hex: '#E07A5F' },
  { name: 'Charcoal', hex: '#36454F' },
  { name: 'Lavender', hex: '#B4A7D6' },
  { name: 'Indigo', hex: '#3F51B5' },
  { name: 'Orange', hex: '#FF6B35' },
];

const ADJECTIVES = [
  'Vibe', 'Urban', 'Velvet', 'Satin', 'Ribbed', 'Relaxed', 'Oversized',
  'Luxe', 'Essential', 'Studio', 'Brooklyn', 'Monochrome', 'Neon',
  'Pleated', 'Ruffled', 'Tailored', 'Drop-Shoulder', 'Heritage', 'Aura',
  'Street', 'Minimal', 'Sculpted', 'Breezy', 'Crisp', 'Midnight',
];

const FABRICS = [
  '100% organic combed cotton',
  'breathable linen-cotton blend',
  'silky satin-finish modal',
  '400 GSM heavyweight french terry',
  'premium stretch rib-knit',
  'Japanese selvedge denim',
  'lightweight georgette crepe',
];

const WOMEN_BLUEPRINTS = [
  { category: 'Midi Dresses', count: 120, basePrice: 1899, sizes: ['XS', 'S', 'M', 'L', 'XL'] },
  { category: 'Maxi Dresses', count: 110, basePrice: 2499, sizes: ['XS', 'S', 'M', 'L', 'XL'] },
  { category: 'Bodycon Dresses', count: 100, basePrice: 1599, sizes: ['XS', 'S', 'M', 'L'] },
  { category: 'Wrap Dresses', count: 100, basePrice: 2199, sizes: ['XS', 'S', 'M', 'L', 'XL'] },
  { category: 'Shirt Dresses', count: 90, basePrice: 1999, sizes: ['XS', 'S', 'M', 'L', 'XL'] },
  { category: 'Streetwear Dresses', count: 100, basePrice: 1799, sizes: ['XS', 'S', 'M', 'L', 'XL'] },
  { category: 'Tops & Crop Tees', count: 160, basePrice: 999, sizes: ['XS', 'S', 'M', 'L', 'XL'] },
  { category: 'Co-ord Sets', count: 120, basePrice: 2699, sizes: ['XS', 'S', 'M', 'L'] },
  { category: 'Hoodies', count: 80, basePrice: 2299, sizes: ['XS', 'S', 'M', 'L', 'XL'] },
  { category: 'Jeans', count: 70, basePrice: 2499, sizes: ['26', '28', '30', '32', '34'] },
  { category: 'Sneakers', count: 60, basePrice: 3999, sizes: ['5', '6', '7', '8', '9'] },
  { category: 'Accessories', count: 50, basePrice: 799, sizes: ['One Size'] },
];

const MEN_UNISEX_BLUEPRINTS = [
  { category: 'T-Shirts', count: 260, basePrice: 999, sizes: ['S', 'M', 'L', 'XL', 'XXL'] },
  { category: 'Hoodies', count: 240, basePrice: 2499, sizes: ['S', 'M', 'L', 'XL', 'XXL'] },
  { category: 'Jeans', count: 200, basePrice: 2799, sizes: ['28', '30', '32', '34', '36'] },
  { category: 'Sneakers', count: 180, basePrice: 4499, sizes: ['7', '8', '9', '10', '11', '12'] },
  { category: 'Accessories', count: 170, basePrice: 899, sizes: ['One Size'] },
];

function buildBatch(blueprints, collection, startId) {
  const items = [];
  let id = startId;

  for (const bp of blueprints) {
    const imgs = CATEGORY_IMAGES[bp.category] || CATEGORY_IMAGES['T-Shirts'];
    const singular = bp.category.endsWith('es')
      ? bp.category.slice(0, -2)
      : bp.category.endsWith('s')
      ? bp.category.slice(0, -1)
      : bp.category;

    for (let i = 0; i < bp.count; i++) {
      const adj1 = ADJECTIVES[(id + i) % ADJECTIVES.length];
      const adj2 = ADJECTIVES[(id * 3 + i) % ADJECTIVES.length];
      const edition = Math.floor(i / ADJECTIVES.length) + 1;
      const name =
        adj1 === adj2
          ? `${adj1} ${singular} Ed.${edition} #${id}`
          : `${adj1} ${adj2} ${singular} #${id}`;
      const slug = name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

      const priceOffset = ((i * 150) % 1200) - 200;
      const price = Math.max(499, Math.round((bp.basePrice + priceOffset) / 50) * 50 - 1);
      const hasDiscount = i % 4 === 0;
      const discount = hasDiscount ? 15 + ((i * 5) % 20) : 0;
      const originalPrice = hasDiscount
        ? Math.round(price / (1 - discount / 100))
        : null;

      const c1 = COLOR_PALETTE[(id + i) % COLOR_PALETTE.length];
      const c2 = COLOR_PALETTE[(id + i + 3) % COLOR_PALETTE.length];
      const c3 = COLOR_PALETTE[(id + i + 6) % COLOR_PALETTE.length];
      const colors = [c1, c2, c3].filter(
        (c, idx, arr) => arr.findIndex((x) => x.name === c.name) === idx
      );

      const rotatedImgs = [
        imgs[i % imgs.length],
        imgs[(i + 1) % imgs.length],
        imgs[(i + 2) % imgs.length],
      ];

      const tags = [];
      if (i % 5 === 0) tags.push('new');
      if (i % 6 === 0) tags.push('trending');
      if (hasDiscount) tags.push('sale');

      const day = String((id % 28) + 1).padStart(2, '0');
      const month = String(((id % 11) + 1)).padStart(2, '0');

      items.push({
        id,
        name,
        slug,
        category: bp.category,
        collection,
        price,
        originalPrice,
        discount,
        description: `Elevated ${collection.toLowerCase()} ${bp.category.toLowerCase()} crafted from ${
          FABRICS[id % FABRICS.length]
        }. Engineered for bold everyday comfort and effortless street style.`,
        sizes: bp.sizes,
        colors,
        images: rotatedImgs,
        rating: Number((4.2 + ((id % 8) * 0.1)).toFixed(1)),
        reviewCount: 18 + ((id * 7) % 290),
        stock: 12 + ((id * 3) % 85),
        tags,
        popularity: 50 + ((id * 11) % 50),
        createdAt: `2026-${month}-${day}`,
      });

      id++;
    }
  }

  return { items, nextId: id };
}

export function generateCatalog() {
  const women = buildBatch(WOMEN_BLUEPRINTS, 'Women', 1);
  const men = buildBatch(MEN_UNISEX_BLUEPRINTS, 'Men', women.nextId);
  return [...women.items, ...men.items];
}

export const ALL_CATEGORIES = [
  ...new Set([
    ...WOMEN_BLUEPRINTS.map((b) => b.category),
    ...MEN_UNISEX_BLUEPRINTS.map((b) => b.category),
  ]),
];

export const DRESS_CATEGORIES = [
  'Midi Dresses',
  'Maxi Dresses',
  'Bodycon Dresses',
  'Wrap Dresses',
  'Shirt Dresses',
  'Streetwear Dresses',
];

export default generateCatalog;
