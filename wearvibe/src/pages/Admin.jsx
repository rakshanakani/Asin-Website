/**
 * WearVibe — Admin Panel
 * Manage 2,200+ products, view Women's & Dresses inventory, and update orders.
 */
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import localProducts, { categories } from '../data/products';
import api from '../services/api';
import { formatINR } from '../utils/currency';

export default function Admin() {
  const { user, isAdmin, orders: localOrders } = useAuth();
  const { addToast } = useToast();

  const [tab, setTab] = useState('overview');
  const [stats, setStats] = useState({
    totalProducts: localProducts.length,
    womensProducts: localProducts.filter((p) => p.collection === 'Women').length,
    totalOrders: localOrders.length,
    totalRevenue: localOrders.reduce((sum, o) => sum + Number(o.total || 0), 0),
    totalUsers: 1,
  });
  const [productsList, setProductsList] = useState(localProducts.slice(0, 50));
  const [ordersList, setOrdersList] = useState(localOrders);
  const [search, setSearch] = useState('');
  const [newProduct, setNewProduct] = useState({
    name: '',
    category: 'Midi Dresses',
    collection: 'Women',
    price: '1999',
    stock: '30',
    description: '',
  });

  useEffect(() => {
    if (!isAdmin) return;
    api.admin.stats().then((s) => setStats(s)).catch(() => null);
    api.admin.getOrders().then((r) => r?.orders && setOrdersList(r.orders)).catch(() => null);
  }, [isAdmin]);

  if (!user) {
    return (
      <div className="section-container py-20 text-center max-w-md mx-auto">
        <h1 className="section-title">Admin Panel</h1>
        <p className="text-brand-gray-500 mt-3">Please sign in with an Admin account to continue.</p>
        <Link to="/login" state={{ from: '/admin' }} className="btn-primary mt-6 rounded-xl">
          Go to Login
        </Link>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="section-container py-20 text-center max-w-lg mx-auto">
        <span className="badge-sale mb-3">Restricted</span>
        <h1 className="section-title">Admin Access Required</h1>
        <p className="text-brand-gray-600 mt-3 text-sm leading-relaxed">
          Signed in as <strong>{user.email}</strong> (role: <code>{user.role}</code>).
          To grant admin access, add your email to <code>ADMIN_EMAILS</code> in{' '}
          <code>server/.env</code> or update <code>role = &apos;admin&apos;</code> in MySQL{' '}
          <code>users</code> table.
        </p>
        <Link to="/shop" className="btn-secondary mt-6 rounded-xl">
          Back to Storefront
        </Link>
      </div>
    );
  }

  const handleCreateProduct = async (e) => {
    e.preventDefault();
    if (!newProduct.name.trim() || !newProduct.price) {
      addToast('Product name and price (INR) are required', 'error');
      return;
    }

    try {
      const created = await api.admin.createProduct(newProduct);
      setProductsList((prev) => [
        {
          id: created.id,
          name: newProduct.name,
          slug: created.slug,
          category: newProduct.category,
          collection: newProduct.collection,
          price: Number(newProduct.price),
          stock: Number(newProduct.stock),
          images: ['https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=750&fit=crop'],
        },
        ...prev,
      ]);
      setStats((s) => ({
        ...s,
        totalProducts: s.totalProducts + 1,
        womensProducts: newProduct.collection === 'Women' ? s.womensProducts + 1 : s.womensProducts,
      }));
      setNewProduct({ name: '', category: 'Midi Dresses', collection: 'Women', price: '1999', stock: '30', description: '' });
      addToast('Product added to MySQL catalog!', 'success');
    } catch {
      // Local fallback preview
      const item = {
        id: Date.now(),
        name: newProduct.name,
        slug: newProduct.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        category: newProduct.category,
        collection: newProduct.collection,
        price: Number(newProduct.price),
        stock: Number(newProduct.stock),
        images: ['https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=750&fit=crop'],
      };
      setProductsList((prev) => [item, ...prev]);
      addToast('Product added (local preview mode)', 'info');
    }
  };

  const handleDeleteProduct = async (id) => {
    await api.admin.deleteProduct(id).catch(() => null);
    setProductsList((prev) => prev.filter((p) => p.id !== id));
    addToast('Product removed', 'info');
  };

  const handleStatusChange = async (orderId, status) => {
    await api.admin.updateOrderStatus(orderId, status).catch(() => null);
    setOrdersList((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
    addToast(`Order ${orderId} marked ${status}`, 'success');
  };

  const filteredProducts = search.trim()
    ? localProducts
        .filter(
          (p) =>
            p.name.toLowerCase().includes(search.toLowerCase()) ||
            p.category.toLowerCase().includes(search.toLowerCase())
        )
        .slice(0, 50)
    : productsList;

  return (
    <div className="section-container py-8 md:py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <span className="badge-new mb-2">Admin Console</span>
          <h1 className="section-title">WearVibe Admin Panel</h1>
          <p className="text-sm text-brand-gray-500 mt-1">
            Connected to MySQL &amp; Supabase Auth ({user.email})
          </p>
        </div>

        <div className="flex gap-2">
          {['overview', 'products', 'orders'].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold capitalize transition-colors ${
                tab === t
                  ? 'bg-brand-black text-white'
                  : 'bg-brand-gray-100 hover:bg-brand-gray-200'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Catalog', value: stats.totalProducts.toLocaleString('en-IN') },
          { label: "Women's Collection", value: stats.womensProducts.toLocaleString('en-IN') },
          { label: 'Total Orders', value: stats.totalOrders },
          { label: 'Revenue (INR)', value: formatINR(stats.totalRevenue) },
        ].map((kpi) => (
          <div key={kpi.label} className="bg-brand-white border border-brand-gray-200 rounded-2xl p-5">
            <p className="text-xs uppercase tracking-wider text-brand-gray-500">{kpi.label}</p>
            <p className="font-heading text-2xl md:text-3xl font-extrabold mt-2">{kpi.value}</p>
          </div>
        ))}
      </div>

      {tab === 'overview' && (
        <div className="grid md:grid-cols-2 gap-6">
          <form onSubmit={handleCreateProduct} className="bg-brand-white border border-brand-gray-200 rounded-2xl p-6 space-y-4">
            <h2 className="font-heading text-lg font-bold">Add New Product</h2>
            <div>
              <label className="form-label">Product Name</label>
              <input
                value={newProduct.name}
                onChange={(e) => setNewProduct((p) => ({ ...p, name: e.target.value }))}
                className="form-input text-sm"
                placeholder="e.g. Satin Wrap Midi Dress"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="form-label">Collection</label>
                <select
                  value={newProduct.collection}
                  onChange={(e) => setNewProduct((p) => ({ ...p, collection: e.target.value }))}
                  className="form-input text-sm"
                >
                  <option value="Women">Women</option>
                  <option value="Men">Men</option>
                  <option value="Unisex">Unisex</option>
                </select>
              </div>
              <div>
                <label className="form-label">Category</label>
                <select
                  value={newProduct.category}
                  onChange={(e) => setNewProduct((p) => ({ ...p, category: e.target.value }))}
                  className="form-input text-sm"
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="form-label">Price (₹ INR)</label>
                <input
                  type="number"
                  value={newProduct.price}
                  onChange={(e) => setNewProduct((p) => ({ ...p, price: e.target.value }))}
                  className="form-input text-sm"
                />
              </div>
              <div>
                <label className="form-label">Stock</label>
                <input
                  type="number"
                  value={newProduct.stock}
                  onChange={(e) => setNewProduct((p) => ({ ...p, stock: e.target.value }))}
                  className="form-input text-sm"
                />
              </div>
            </div>
            <button type="submit" className="btn-primary w-full rounded-xl">
              Add Product
            </button>
          </form>

          <div className="bg-brand-white border border-brand-gray-200 rounded-2xl p-6">
            <h2 className="font-heading text-lg font-bold mb-4">Collection Breakdown</h2>
            <div className="space-y-3 text-sm">
              {categories.map((cat) => {
                const count = localProducts.filter((p) => p.category === cat).length;
                return (
                  <div key={cat} className="flex items-center justify-between py-1.5 border-b border-brand-gray-100 last:border-0">
                    <span className="font-medium">{cat}</span>
                    <span className="font-heading font-bold text-brand-orange">{count} items</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {tab === 'products' && (
        <div className="bg-brand-white border border-brand-gray-200 rounded-2xl p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <h2 className="font-heading text-lg font-bold">Product Inventory (Showing top 50)</h2>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products or dresses..."
              className="form-input text-sm sm:w-72"
            />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-brand-gray-200 text-left text-brand-gray-500">
                  <th className="py-3 pr-4">Product</th>
                  <th className="py-3 pr-4">Collection</th>
                  <th className="py-3 pr-4">Category</th>
                  <th className="py-3 pr-4">Price</th>
                  <th className="py-3 pr-4">Stock</th>
                  <th className="py-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-gray-100">
                {filteredProducts.map((p) => (
                  <tr key={p.id}>
                    <td className="py-3 pr-4 font-medium">{p.name}</td>
                    <td className="py-3 pr-4">{p.collection}</td>
                    <td className="py-3 pr-4">{p.category}</td>
                    <td className="py-3 pr-4 font-semibold">{formatINR(p.price)}</td>
                    <td className="py-3 pr-4">{p.stock}</td>
                    <td className="py-3">
                      <button
                        onClick={() => handleDeleteProduct(p.id)}
                        className="text-xs text-red-600 hover:underline font-medium"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'orders' && (
        <div className="bg-brand-white border border-brand-gray-200 rounded-2xl p-6">
          <h2 className="font-heading text-lg font-bold mb-5">Customer Orders</h2>
          {ordersList.length === 0 ? (
            <p className="text-sm text-brand-gray-500 py-8 text-center">No orders placed yet.</p>
          ) : (
            <div className="space-y-3">
              {ordersList.map((order) => (
                <div key={order.id} className="flex flex-wrap items-center justify-between gap-4 p-4 border border-brand-gray-200 rounded-xl">
                  <div>
                    <p className="font-heading font-bold">{order.id}</p>
                    <p className="text-xs text-brand-gray-500">
                      {order.customer_email || order.shipping?.name || 'Customer'} •{' '}
                      {formatINR(order.total_inr ?? order.total)}
                    </p>
                  </div>
                  <select
                    value={order.status || 'Processing'}
                    onChange={(e) => handleStatusChange(order.id, e.target.value)}
                    className="form-input text-xs py-1.5 w-auto"
                  >
                    {['Processing', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'].map((st) => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
