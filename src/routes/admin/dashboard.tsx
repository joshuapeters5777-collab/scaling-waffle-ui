import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { createRoute, useNavigate } from '@tanstack/react-router';
import { ArrowLeft, Boxes, Building2, Cpu, Edit3, LayoutGrid, Plus, ShieldCheck, Trash2, Warehouse } from 'lucide-react';
import { Route as AdminRoute } from '../admin';
import type { Product } from '../../features/Products/types';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { createAdminProduct, deleteAdminProduct, fetchAdminProducts, patchAdminProduct, getStoredAdminEmail, hasStoredAdminSession, loginAdmin, probeAdminApi, setStoredAdminAuth } from '../../features/Admin/adminApi';

export const Route = createRoute({
  getParentRoute: () => AdminRoute,
  path: '/dashboard',
  component: AdminDashboardRoute,
});

const emptyForm = {
  name: '',
  price: '',
  category: 'wallets',
  description: '',
  image: '',
  quantity: '0',
  inStock: true,
};

function AdminDashboardRoute() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [apiOnline, setApiOnline] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState('');
  const [loginInput, setLoginInput] = useState(getStoredAdminEmail());
  const [passwordInput, setPasswordInput] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(hasStoredAdminSession());
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) return;

    let isMounted = true;

    const load = async () => {
      setIsLoading(true);
      const [fetchedProducts, online] = await Promise.all([fetchAdminProducts(), probeAdminApi()]);
      if (!isMounted) return;
      setProducts(fetchedProducts);
      setApiOnline(online);
      setIsLoading(false);
    };

    void load();
    return () => {
      isMounted = false;
    };
  }, [isAuthenticated]);

  const metrics = useMemo(() => {
    const totalValue = products.reduce((acc, product) => acc + product.price * Math.max(product.quantity, 1), 0);
    const activeCount = products.length;
    const categoryBreakdown = products.reduce<Record<string, number>>((acc, product) => {
      acc[product.category] = (acc[product.category] ?? 0) + 1;
      return acc;
    }, {});

    return {
      totalValue,
      activeCount,
      categoryBreakdown,
    };
  }, [products]);

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextEmail = loginInput.trim();
    if (!nextEmail) {
      setFeedback('Enter the admin email configured on the backend.');
      return;
    }

    try {
      const response = await loginAdmin(nextEmail, passwordInput);
      setStoredAdminAuth(response.email, response.token);
      setIsAuthenticated(true);
      setFeedback('Signed in. You can manage inventory now.');
    } catch (error) {
      setFeedback(error instanceof Error ? error.message : 'Unable to sign in.');
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsCreating(true);
    setFeedback('');

    try {
      const payload = {
        ...form,
        price: Number(form.price),
        quantity: Number(form.quantity),
        inStock: Boolean(form.inStock),
      };

      if (!payload.name.trim() || !payload.description.trim() || Number.isNaN(payload.price)) {
        throw new Error('A valid name, description, and price are required.');
      }

      if (editingId) {
        const updated = await patchAdminProduct(editingId, payload);
        setProducts((current) => current.map((product) => (product.id === updated.id ? updated : product)));
        setFeedback('Product updated successfully.');
      } else {
        const created = await createAdminProduct(payload);
        setProducts((current) => [created, ...current]);
        setFeedback('Product added successfully.');
      }

      setForm(emptyForm);
      setEditingId(null);
    } catch (error) {
      setFeedback(error instanceof Error ? error.message : 'Unable to persist the product.');
    } finally {
      setIsCreating(false);
    }
  };

  const handleEdit = (product: Product) => {
    setEditingId(product.id);
    setForm({
      name: product.name,
      price: String(product.price),
      category: product.category,
      description: product.description,
      image: product.image,
      quantity: String(product.quantity),
      inStock: product.inStock,
    });
    setFeedback('');
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Archive this product from the inventory?')) return;

    try {
      await deleteAdminProduct(id);
      setProducts((current) => current.filter((product) => product.id !== id));
      setFeedback('Product archived.');
    } catch (error) {
      setFeedback(error instanceof Error ? error.message : 'Unable to archive the product.');
    }
  };

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-6 lg:flex-row lg:px-8">
      {!isAuthenticated ? (
        <div className="w-full rounded-none border border-[#EAE4D5] bg-[#FFFFFF] p-6">
          <p className="text-[10px] uppercase tracking-[0.35em] text-[#4A4A4A]/65">Admin access</p>
          <h1 className="mt-2 text-3xl font-light tracking-[0.2em] text-[#1E1E1E]">Sign in to the dashboard</h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#4A4A4A]">
            The backend validates admin access using the email address sent in the request header. Use the same email configured on the API server, which defaults to joshuapeters5777@gmail.com.
          </p>

          <form className="mt-6 max-w-md space-y-4" onSubmit={handleLogin}>
            <Input label="Admin email" value={loginInput} onChange={(event) => setLoginInput(event.target.value)} required />
            <Input label="Admin password" type="password" value={passwordInput} onChange={(event) => setPasswordInput(event.target.value)} required />
            <Button type="submit">Continue to dashboard</Button>
          </form>

          {feedback ? <p className="mt-4 text-[11px] uppercase tracking-[0.2em] text-[#4A4A4A]/70">{feedback}</p> : null}
        </div>
      ) : null}

      {isAuthenticated ? (
      <>
      <aside className="w-full rounded-none border border-[#EAE4D5] bg-[#F8F7F4] p-5 lg:sticky lg:top-24 lg:h-fit lg:w-72">
        <div className="flex items-center justify-between gap-3 border-b border-[#EAE4D5] pb-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.35em] text-[#4A4A4A]/65">Atelier Admin</p>
            <h2 className="mt-1 text-lg font-semibold tracking-[0.2em] text-[#1E1E1E]">Operations</h2>
          </div>
          <div className="rounded-full border border-[#EAE4D5] bg-[#FFFFFF] p-2">
            <Building2 size={18} className="text-[#4A4A4A]" />
          </div>
        </div>

        <nav className="mt-6 space-y-2 text-sm">
          <div className="flex items-center gap-3 rounded-none border border-[#EAE4D5] bg-[#FFFFFF] px-3 py-3 text-[#1E1E1E]">
            <LayoutGrid size={16} />
            <span className="uppercase tracking-[0.2em]">Overview Analytics</span>
          </div>
          <div className="flex items-center gap-3 rounded-none border border-[#EAE4D5] bg-[#FFFFFF] px-3 py-3 text-[#1E1E1E]">
            <Boxes size={16} />
            <span className="uppercase tracking-[0.2em]">Manage Products</span>
          </div>
          <div className="flex items-center gap-3 rounded-none border border-[#EAE4D5] bg-[#FFFFFF] px-3 py-3 text-[#1E1E1E]">
            <Cpu size={16} />
            <span className="uppercase tracking-[0.2em]">Infrastructure</span>
          </div>
        </nav>

        <div className="mt-8 rounded-none border border-[#EAE4D5] bg-[#FFFFFF] p-4">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#4A4A4A]/65">Return to storefront</p>
          <Button variant="secondary" className="mt-3" onClick={() => navigate({ to: '/' })}>
            <span className="flex items-center gap-2">
              <ArrowLeft size={14} />
              Public Atelier Storefront
            </span>
          </Button>
          <Button variant="text" className="mt-3 w-full justify-start px-0" onClick={() => { setStoredAdminAuth('', ''); setIsAuthenticated(false); setPasswordInput(''); setFeedback('Signed out.'); }}>
            Sign out
          </Button>
        </div>
      </aside>

      <section className="flex-1 space-y-6">
        <div className="rounded-none border border-[#EAE4D5] bg-[#FFFFFF] p-6">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.35em] text-[#4A4A4A]/65">Curated inventory control</p>
              <h1 className="mt-1 text-3xl font-light tracking-[0.2em] text-[#1E1E1E]">Admin Dashboard</h1>
            </div>
            <div className={`inline-flex items-center gap-2 border px-3 py-2 text-[10px] uppercase tracking-[0.28em] ${apiOnline ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : 'border-[#EAE4D5] bg-[#F8F7F4] text-[#4A4A4A]'}`}>
              <ShieldCheck size={14} />
              {apiOnline ? 'API sync healthy' : 'API sync offline'}
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="border border-[#EAE4D5] bg-[#F8F7F4] p-4">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#4A4A4A]/60">Total inventory value</p>
              {products.length === 0 ? (
                <p className="mt-3 text-sm uppercase tracking-[0.2em] text-[#4A4A4A]/60">No orders yet</p>
              ) : (
                <p className="mt-3 text-2xl font-semibold text-[#1E1E1E]">${metrics.totalValue.toLocaleString()}</p>
              )}
            </div>
            <div className="border border-[#EAE4D5] bg-[#F8F7F4] p-4">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#4A4A4A]/60">Active catalog count</p>
              {products.length === 0 ? (
                <p className="mt-3 text-sm uppercase tracking-[0.2em] text-[#4A4A4A]/60">No listings yet</p>
              ) : (
                <p className="mt-3 text-2xl font-semibold text-[#1E1E1E]">{metrics.activeCount}</p>
              )}
            </div>
            <div className="border border-[#EAE4D5] bg-[#F8F7F4] p-4">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#4A4A4A]/60">Category distribution</p>
              {products.length === 0 ? (
                <p className="mt-3 text-sm uppercase tracking-[0.2em] text-[#4A4A4A]/60">No categories yet</p>
              ) : (
                <div className="mt-3 flex flex-wrap gap-2">
                  {Object.entries(metrics.categoryBreakdown).map(([category, count]) => (
                    <span key={category} className="border border-[#EAE4D5] bg-[#FFFFFF] px-2 py-1 text-[10px] uppercase tracking-[0.2em] text-[#4A4A4A]">
                      {category}: {count}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-none border border-[#EAE4D5] bg-[#FFFFFF] p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#4A4A4A]/60">Inventory control</p>
                <h2 className="text-xl font-semibold tracking-[0.18em] text-[#1E1E1E]">Live product table</h2>
              </div>
              <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#4A4A4A]/70">
                <Warehouse size={14} />
                Port 4000 / Supabase
              </div>
            </div>

            {isLoading ? (
              <div className="mt-6 border border-dashed border-[#EAE4D5] p-8 text-center text-sm uppercase tracking-[0.2em] text-[#4A4A4A]/60">
                Syncing inventory stream...
              </div>
            ) : (
              <div className="mt-6 overflow-x-auto">
                <table className="min-w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#EAE4D5] text-[10px] uppercase tracking-[0.3em] text-[#4A4A4A]/70">
                      <th className="px-3 py-3">Item</th>
                      <th className="px-3 py-3">Status</th>
                      <th className="px-3 py-3">Category</th>
                      <th className="px-3 py-3">Price</th>
                      <th className="px-3 py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product) => (
                      <tr key={product.id} className="border-b border-[#EAE4D5] align-middle">
                        <td className="px-3 py-3">
                          <div className="flex items-center gap-3">
                            <img src={product.image} alt={product.name} className="h-12 w-12 object-cover" />
                            <div>
                              <p className="text-sm font-medium text-[#1E1E1E]">{product.name}</p>
                              <p className="text-[10px] uppercase tracking-[0.2em] text-[#4A4A4A]/60">{product.id}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-3 py-3 text-[11px] uppercase tracking-[0.2em]">
                          <span className={`inline-flex border px-2 py-1 ${product.inStock ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : 'border-[#EAE4D5] bg-[#F8F7F4] text-[#4A4A4A]'}`}>
                            {product.inStock ? 'In stock' : 'Restock'}
                          </span>
                        </td>
                        <td className="px-3 py-3 text-[11px] uppercase tracking-[0.2em] text-[#4A4A4A]">{product.category}</td>
                        <td className="px-3 py-3 text-sm font-semibold text-[#1E1E1E]">${product.price.toLocaleString()}</td>
                        <td className="px-3 py-3">
                          <div className="flex items-center gap-2">
                            <button onClick={() => handleEdit(product)} className="rounded-none border border-[#EAE4D5] bg-[#F8F7F4] p-2 text-[#4A4A4A]" aria-label="Edit product">
                              <Edit3 size={14} />
                            </button>
                            <button onClick={() => handleDelete(product.id)} className="rounded-none border border-[#EAE4D5] bg-[#F8F7F4] p-2 text-[#4A4A4A]" aria-label="Delete product">
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="rounded-none border border-[#EAE4D5] bg-[#FFFFFF] p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#4A4A4A]/60">Product editor</p>
                <h2 className="text-xl font-semibold tracking-[0.18em] text-[#1E1E1E]">{editingId ? 'Edit inventory item' : 'Add new product'}</h2>
              </div>
              <div className="rounded-full border border-[#EAE4D5] bg-[#F8F7F4] p-2">
                <Plus size={16} className="text-[#4A4A4A]" />
              </div>
            </div>

            <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
              <Input label="Name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required />
              <Input label="Price" type="number" step="0.01" value={form.price} onChange={(event) => setForm({ ...form, price: event.target.value })} required />
              <Input label="Category" value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })} required />
              <Input label="Description" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} required />
              <Input label="Image URL" value={form.image} onChange={(event) => setForm({ ...form, image: event.target.value })} />
              <Input label="Stock Quantity" type="number" value={form.quantity} onChange={(event) => setForm({ ...form, quantity: event.target.value })} />
              <label className="flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-[#4A4A4A]">
                <input type="checkbox" checked={form.inStock} onChange={(event) => setForm({ ...form, inStock: event.target.checked })} />
                Available for sale
              </label>

              {feedback ? <p className="text-[11px] uppercase tracking-[0.2em] text-[#4A4A4A]/70">{feedback}</p> : null}

              <div className="flex gap-3">
                <Button type="submit" isLoading={isCreating} className="w-full md:w-auto">
                  {editingId ? 'Update item' : 'Create item'}
                </Button>
                <Button variant="secondary" type="button" className="w-full md:w-auto" onClick={() => { setForm(emptyForm); setEditingId(null); setFeedback(''); }}>
                  Clear
                </Button>
              </div>
            </form>
          </div>
        </div>
      </section>
      </>
      ) : null}
    </div>
  );
}
