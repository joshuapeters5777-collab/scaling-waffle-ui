import { useEffect, useState } from 'react';
import { createRoute, Link } from '@tanstack/react-router';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import { Route as RootRoute } from './__root';
import { useProductFilter } from '../features/Products/Hooks/useProductFilter';
import type { Product } from '../features/Products/types';
import ProductFilterBar from '../features/Products/Components/ProductFilterBar';
import ProductCard from '../features/Products/Components/ProductCard';
import Drawer from '../components/ui/Drawer';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { INVENTORY_LIMITS } from '../config/constants';
import { ENV } from '../config/env';
import { fetchProductsFromApi } from '../lib/api';
import { useCartState } from '../features/Cart/Hooks/useCartState';
import CartDrawer from '../features/Cart/Components/CartDrawer';

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: '/products',
  component: ProductsRoute,
});

function ProductsRoute() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);
  const [isSeeding, setIsSeeding] = useState(false);
  const [seedMessage, setSeedMessage] = useState<string | null>(null);
  const { selectedCategory, setSelectedCategory, searchQuery, setSearchQuery, filteredProducts } = useProductFilter(products);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [monogramText, setMonogramText] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const {
    cart,
    addToCart,
    updateQuantity,
    removeFromCart,
    totalCartPrice,
    totalCartItemsCount,
  } = useCartState();

  const loadProducts = async () => {
    setIsLoadingProducts(true);
    const fetchedProducts = await fetchProductsFromApi();
    setProducts(fetchedProducts);
    setIsLoadingProducts(false);
  };

  const seedProducts = async () => {
    setSeedMessage(null);
    setIsSeeding(true);

    try {
      const response = await fetch(`${ENV.VITE_API_BASE_URL}/seed-products`, {
        body: JSON.stringify({}),
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-email': ENV.VITE_ADMIN_EMAIL ?? 'joshuapeters5777@gmail.com',
        },
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result?.message || 'Seed request failed');
      }

      setSeedMessage(`Seed completed: ${result.message}`);
      await loadProducts();
    } catch (error) {
      setSeedMessage(`Seed failed: ${error instanceof Error ? error.message : String(error)}`);
    } finally {
      setIsSeeding(false);
    }
  };

  useEffect(() => {
    let isMounted = true;

    void (async () => {
      if (!isMounted) return;
      await loadProducts();
    })();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleOpenSpecifications = (product: Product) => {
    setSelectedProduct(product);
    setMonogramText('');
  };

  const handleConfirmStaging = () => {
    if (!selectedProduct) return;

    addToCart(selectedProduct);
    setSelectedProduct(null);
    setIsCartOpen(true);
  };

  return (
    <div className="bg-[#F8F7F4] text-[#4A4A4A] min-h-screen font-sans selection:bg-[#1E1E1E] selection:text-[#F8F7F4]">
      {/* Premium Dedicated Navigation Header */}
      <nav className="fixed top-0 inset-x-0 h-20 bg-[#FFFFFF]/80 backdrop-blur-md border-b border-[#EAE4D5] z-40 px-6 md:px-8 lg:px-12 transition-all duration-300">
        <div className="max-w-7xl mx-auto h-full flex items-center justify-between">
          {/* Brand Identity Label */}
          <Link to="/" className="text-sm font-semibold uppercase tracking-[0.35em] text-[#1E1E1E] transition-opacity hover:opacity-80">
            SCALING WAFFLES
          </Link>

          {/* Nav Links Mapped out to mimic identical site framework */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-[11px] uppercase tracking-[0.2em] text-[#4A4A4A] transition-colors hover:text-[#1E1E1E]">Home</Link>
            <Link to="/products" className="text-[11px] uppercase tracking-[0.2em] text-[#1E1E1E] font-semibold">Collection</Link>
          </div>

        </div>
      </nav>

      {/* Main Page Layout Wrapper */}
      <section className="relative overflow-hidden bg-[#F8F7F4] px-6 pt-36 pb-16 md:px-8 lg:px-12">
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#FFFFFF] to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col-reverse gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-[10px] tracking-[0.3em] text-[#4A4A4A]/60 uppercase mb-3 font-semibold">Production Catalog</p>
              <h1 className="text-4xl md:text-5xl font-light uppercase tracking-tight text-[#1E1E1E] font-serif">
                The Core Collection
              </h1>
              <p className="mt-4 max-w-xl text-xs md:text-sm text-[#4A4A4A]/80 leading-relaxed font-light">
                Browse our premium leather goods catalog, built with timeless craftsmanship and modern utility. Every piece is designed to age beautifully and perform reliably.
              </p>
            </div>

            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-3">
              <Link
                to="/"
                className="inline-flex items-center justify-center gap-3 rounded-full border border-[#1E1E1E] px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#1E1E1E] transition-all duration-300 bg-white hover:bg-[#1E1E1E] hover:text-[#FFFFFF]"
              >
                Back to Home
                <ArrowRight size={12} />
              </Link>

              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                className="relative inline-flex items-center justify-center gap-2 rounded-full border border-[#1E1E1E] bg-white px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#1E1E1E] transition-all duration-300 hover:bg-[#EAE4D5]"
              >
                <ShoppingBag size={16} />
                Cart
                {totalCartItemsCount > 0 && (
                  <span className="absolute -top-1 -right-2 rounded-full bg-[#1E1E1E] text-white text-[10px] w-5 h-5 flex items-center justify-center">
                    {totalCartItemsCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={seedProducts}
                disabled={isSeeding}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1E1E1E] px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#FFFFFF] transition-all duration-300 hover:bg-[#111111] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isSeeding ? 'Seeding…' : 'Seed Products'}
              </button>
            </div>
          </div>
          {seedMessage && (
            <div className="mt-4 p-3 bg-white border border-[#EAE4D5] rounded-xl max-w-xl">
              <p className="text-xs text-[#4A4A4A]/80 font-mono tracking-tight">
                {seedMessage}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Filtering Options Grid and Main Store Area Section */}
      <section className="max-w-7xl mx-auto px-6 pb-24 md:px-8 lg:px-12">
        <div className="mb-10">
          <ProductFilterBar
            activeCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />
        </div>

        {isLoadingProducts ? (
          <div className="text-center py-24 border border-dashed border-[#EAE4D5] rounded-2xl bg-[#FFFFFF] shadow-sm">
            <p className="text-xs tracking-widest text-[#4A4A4A]/60 font-light uppercase animate-pulse">Loading collection from the backend API…</p>
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-24 border border-dashed border-[#EAE4D5] rounded-2xl bg-[#FFFFFF] shadow-sm">
            <p className="text-xs tracking-wide text-[#4A4A4A]/60 font-light uppercase">No products found in the Supabase table. Seed products or check your backend.</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-24 border border-dashed border-[#EAE4D5] rounded-2xl bg-[#FFFFFF] shadow-sm">
            <p className="text-xs tracking-wide text-[#4A4A4A]/60 font-light uppercase">No matching archival pieces found for this filter.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={handleOpenSpecifications}
              />
            ))}
          </div>
        )}
      </section>

      {/* Drawer Configuration Specification Panel for Product Customization */}
      <Drawer
        isOpen={selectedProduct !== null}
        onClose={() => setSelectedProduct(null)}
        title="Product Specifications"
      >
        {selectedProduct && (
          <div className="flex flex-col h-full justify-between space-y-8">
            <div className="space-y-6">
              <div className="aspect-[4/5] bg-[#FFFFFF] border border-[#EAE4D5] overflow-hidden rounded-md">
                <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover mix-blend-multiply" />
              </div>
              <div>
                <h2 className="text-lg uppercase tracking-wider text-[#1E1E1E] font-serif">{selectedProduct.name}</h2>
                <p className="text-xs font-semibold text-[#1E1E1E] mt-1">${selectedProduct.price.toLocaleString()}</p>
                <p className="text-[9px] text-[#4A4A4A]/50 tracking-widest uppercase mt-0.5">{selectedProduct.sku}</p>
              </div>
              <p className="text-xs text-[#4A4A4A] leading-relaxed font-light">{selectedProduct.description}</p>

              <hr className="border-[#EAE4D5]" />

              <div className="space-y-3">
                <div className="flex justify-between items-baseline">
                  <span className="text-[10px] tracking-widest text-[#1E1E1E] uppercase font-semibold">Gold Leaf Monogramming</span>
                  <span className="text-[9px] text-[#4A4A4A]/40 uppercase tracking-widest">Complimentary</span>
                </div>
                <Input
                  label="Initials (Max 3 Characters)"
                  placeholder="e.g. O.A.B"
                  value={monogramText}
                  onChange={(e) => setMonogramText(e.target.value.toUpperCase())}
                  maxLength={INVENTORY_LIMITS.MAX_MONOGRAM_LENGTH}
                />
                <p className="text-[10px] text-[#4A4A4A]/60 italic font-light leading-snug">
                  Each structural imprint is pressed carefully by hand directly into the leather hide layout matrix using raw 24k metal foil flakes.
                </p>
              </div>
            </div>

            <Button variant="primary" className="w-full mt-auto py-3.5 text-[10px] tracking-[0.25em] uppercase" onClick={handleConfirmStaging}>
              Add to Cart
            </Button>
          </div>
        )}
      </Drawer>

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        updateQuantity={updateQuantity}
        removeFromCart={removeFromCart}
        totalCartPrice={totalCartPrice}
      />
    </div>
  );
}