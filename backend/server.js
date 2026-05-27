const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
app.use(cors());
app.use(express.json());

// ─── In-Memory Data ───────────────────────────────────────────────────────────

const products = [
  {
    id: '1', name: 'Rose Vibrator', category: 'vibrators',
    price: 49.99, originalPrice: 69.99,
    description: 'Whisper-quiet, 10-speed rose-shaped vibrator with petal suction. Waterproof & rechargeable.',
    features: ['10 vibration modes', 'USB rechargeable', 'Waterproof IPX7', 'Body-safe silicone'],
    images: ['https://placehold.co/600x600/f9a8d4/ffffff?text=Rose+Vibe'],
    rating: 4.8, reviews: 1240, inStock: true, tags: ['bestseller', 'sale'],
  },
  {
    id: '2', name: 'Dual Stimulator', category: 'vibrators',
    price: 89.99, originalPrice: null,
    description: 'Premium dual-ended stimulator with flexible design. 12 patterns for internal and external pleasure.',
    features: ['12 vibration patterns', 'Flexible body', 'USB rechargeable', 'Body-safe silicone'],
    images: ['https://placehold.co/600x600/c4b5fd/ffffff?text=Dual+Stimulator'],
    rating: 4.6, reviews: 876, inStock: true, tags: ['new'],
  },
  {
    id: '3', name: 'Luxury Wand Massager', category: 'massagers',
    price: 119.99, originalPrice: 149.99,
    description: 'Professional-grade wand with 20 intensity levels. The gold standard in personal massage.',
    features: ['20 intensity levels', 'Corded power', 'Broad head design', 'Velvet-touch grip'],
    images: ['https://placehold.co/600x600/86efac/ffffff?text=Wand+Massager'],
    rating: 4.9, reviews: 2100, inStock: true, tags: ['bestseller', 'sale'],
  },
  {
    id: '4', name: 'Couples Ring Set', category: 'couples',
    price: 29.99, originalPrice: null,
    description: 'Stretchy vibrating ring set for couples. 3 sizes included for a perfect fit.',
    features: ['3 sizes included', 'Vibrating motor', 'Body-safe TPE', 'Battery powered'],
    images: ['https://placehold.co/600x600/fde68a/ffffff?text=Couples+Ring'],
    rating: 4.4, reviews: 542, inStock: true, tags: ['new'],
  },
  {
    id: '5', name: 'Prostate Massager', category: 'anal',
    price: 74.99, originalPrice: 99.99,
    description: 'Ergonomically curved for precision. 9 vibration modes with remote control.',
    features: ['9 vibration modes', 'Remote control', 'Angled tip', 'Body-safe silicone'],
    images: ['https://placehold.co/600x600/a5f3fc/ffffff?text=P+Massager'],
    rating: 4.7, reviews: 389, inStock: true, tags: ['sale'],
  },
  {
    id: '6', name: 'Suction Air Stimulator', category: 'vibrators',
    price: 64.99, originalPrice: null,
    description: 'Contactless air-pulse technology for intense stimulation. 5 suction + 5 vibration modes.',
    features: ['5 suction modes', '5 vibration modes', 'Contactless technology', 'Waterproof'],
    images: ['https://placehold.co/600x600/fca5a5/ffffff?text=Air+Stimulator'],
    rating: 4.5, reviews: 712, inStock: true, tags: ['new', 'bestseller'],
  },
  {
    id: '7', name: 'Bondage Starter Kit', category: 'bdsm',
    price: 44.99, originalPrice: 59.99,
    description: 'Beginner-friendly kit with soft restraints, blindfold and feather tickler.',
    features: ['Soft cuffs x2', 'Silk blindfold', 'Feather tickler', 'Satin carry pouch'],
    images: ['https://placehold.co/600x600/d8b4fe/ffffff?text=Bondage+Kit'],
    rating: 4.3, reviews: 215, inStock: true, tags: ['sale'],
  },
  {
    id: '8', name: 'Premium Lubricant 150ml', category: 'accessories',
    price: 19.99, originalPrice: null,
    description: 'Water-based, long-lasting personal lubricant. Toy-safe, condom-safe, pH balanced.',
    features: ['150ml bottle', 'Water-based', 'Toy & condom safe', 'pH balanced'],
    images: ['https://placehold.co/600x600/bbf7d0/ffffff?text=Lubricant'],
    rating: 4.6, reviews: 1800, inStock: true, tags: ['bestseller'],
  },
];

const orders = [];
const carts = {};

// ─── Routes ───────────────────────────────────────────────────────────────────

// Products
app.get('/api/products', (req, res) => {
  const { category, tag, search, sort } = req.query;
  let result = [...products];

  if (category && category !== 'all') result = result.filter(p => p.category === category);
  if (tag) result = result.filter(p => p.tags.includes(tag));
  if (search) {
    const q = search.toLowerCase();
    result = result.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
  }
  if (sort === 'price_asc') result.sort((a, b) => a.price - b.price);
  if (sort === 'price_desc') result.sort((a, b) => b.price - a.price);
  if (sort === 'rating') result.sort((a, b) => b.rating - a.rating);
  if (sort === 'reviews') result.sort((a, b) => b.reviews - a.reviews);

  res.json(result);
});

app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === req.params.id);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(product);
});

// Cart
app.get('/api/cart/:sessionId', (req, res) => {
  const cart = carts[req.params.sessionId] || { items: [] };
  res.json(cart);
});

app.post('/api/cart/:sessionId/add', (req, res) => {
  const { productId, quantity = 1 } = req.body;
  const product = products.find(p => p.id === productId);
  if (!product) return res.status(404).json({ error: 'Product not found' });

  if (!carts[req.params.sessionId]) carts[req.params.sessionId] = { items: [] };
  const cart = carts[req.params.sessionId];
  const existing = cart.items.find(i => i.productId === productId);

  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.items.push({ productId, quantity, product });
  }

  res.json(cart);
});

app.put('/api/cart/:sessionId/update', (req, res) => {
  const { productId, quantity } = req.body;
  const cart = carts[req.params.sessionId];
  if (!cart) return res.status(404).json({ error: 'Cart not found' });

  if (quantity <= 0) {
    cart.items = cart.items.filter(i => i.productId !== productId);
  } else {
    const item = cart.items.find(i => i.productId === productId);
    if (item) item.quantity = quantity;
  }

  res.json(cart);
});

app.delete('/api/cart/:sessionId', (req, res) => {
  delete carts[req.params.sessionId];
  res.json({ success: true });
});

// Orders
app.post('/api/orders', (req, res) => {
  const { sessionId, customer, shipping } = req.body;
  const cart = carts[sessionId];
  if (!cart || cart.items.length === 0) return res.status(400).json({ error: 'Cart is empty' });

  const total = cart.items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const order = {
    id: uuidv4().slice(0, 8).toUpperCase(),
    customer,
    shipping,
    items: cart.items,
    total: total.toFixed(2),
    status: 'confirmed',
    createdAt: new Date().toISOString(),
  };

  orders.push(order);
  delete carts[sessionId];

  res.status(201).json(order);
});

app.get('/api/orders/:id', (req, res) => {
  const order = orders.find(o => o.id === req.params.id);
  if (!order) return res.status(404).json({ error: 'Order not found' });
  res.json(order);
});

// ─── Start ────────────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
