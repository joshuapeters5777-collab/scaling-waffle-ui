import { useEffect, useState } from 'react';
import { createRoute, Link, useNavigate } from '@tanstack/react-router';
import { Route as RootRoute } from './__root';
import { useProductFilter } from '../features/Products/Hooks/useProductFilter';
import { useCartState } from '../features/Cart/Hooks/useCartState';
import type { Product } from '../features/Products/types';
import ProductFilterBar from '../features/Products/Components/ProductFilterBar';
import ProductCard from '../features/Products/Components/ProductCard';
import Drawer from '../components/ui/Drawer';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { INVENTORY_LIMITS } from '../config/constants';
import { fetchProductsFromSupabase, SUPABASE_IS_CONFIGURED } from '../lib/supabase';

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: '/products',
  component: ProductsRoute,
});

function ProductsRoute() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);
  const { selectedCategory, setSelectedCategory, searchQuery, setSearchQuery, filteredProducts } = useProductFilter(products);
  const [searchInput, setSearchInput] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [monogramText, setMonogramText] = useState('');
  const navigate = useNavigate();
  const { addToCart } = useCartState();

  useEffect(() => {
    let isMounted = true;

    const loadProducts = async () => {
      setIsLoadingProducts(true);
      const fetchedProducts = await fetchProductsFromSupabase();

      if (isMounted) {
        setProducts(fetchedProducts);
        setIsLoadingProducts(false);
      }
    };

    void loadProducts();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const query = new URLSearchParams(window.location.search).get('query') ?? '';
    if (query !== searchQuery) {
      setSearchQuery(query);
    }
  }, [searchQuery, setSearchQuery]);

  useEffect(() => {
    setSearchInput(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    if (searchQuery) {
      params.set('query', searchQuery);
    } else {
      params.delete('query');
    }
    const searchString = params.toString();
    const expectedRoute = `/products${searchString ? `?${searchString}` : ''}`;
    if (window.location.pathname + window.location.search !== expectedRoute) {
      navigate({ to: expectedRoute, replace: true });
    }
  }, [searchQuery, navigate]);

  const handleOpenSpecifications = (product: Product) => {
    setSelectedProduct(product);
    setMonogramText('');
  };

  const handleConfirmStaging = () => {
    if (!selectedProduct) return;
    addToCart({
      ...selectedProduct,
      selectedMonogram: monogramText.trim() ? monogramText.toUpperCase() : undefined,
    });
    setSelectedProduct(null);
    setMonogramText('');
  };

  return (
    <div className="max-w-7xl mx-auto px-6 pt-6">
      <div className="mb-10 space-y-4">
        <h1 className="text-3xl md:text-4xl font-light tracking-wide mt-1.5 text-[#1E1E1E]">The Core Collection</h1>
      </div>

      <div className="mb-8 flex justify-start">
        <Link
          to="/"
          className="inline-flex items-center justify-center rounded-full border border-[#EAE4D5] bg-[#F8F7F4] px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-[#1E1E1E] transition-colors hover:bg-[#F2F2F2]"
        >
          Back to Home
        </Link>
      </div>

      <ProductFilterBar
        activeCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        searchQuery={searchInput}
        onSearchChange={setSearchInput}
        onSearchSubmit={() => setSearchQuery(searchInput)}
      />

      {!SUPABASE_IS_CONFIGURED ? (
        <div className="text-center py-20 border border-red-200 bg-red-50 rounded-md">
          <p className="text-sm tracking-wide text-red-700 font-semibold uppercase">
            Supabase environment is not configured.
          </p>
          <p className="mt-2 text-xs text-red-600">
            Add <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> to <code>scaling-waffle-ui/.env.local</code>, then restart the frontend.
          </p>
        </div>
      ) : isLoadingProducts ? (
        <div className="text-center py-20 border border-dashed border-[#EAE4D5]">
          <p className="text-sm tracking-wide text-[#4A4A4A]/60 font-light uppercase">Loading collection from Supabase…</p>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-[#EAE4D5]">
          <p className="text-sm tracking-wide text-[#4A4A4A]/60 font-light uppercase">No matching archival pieces found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={handleOpenSpecifications}
            />
          ))}
        </div>
      )}

      <Drawer
        isOpen={selectedProduct !== null}
        onClose={() => setSelectedProduct(null)}
        title="Product Specifications"
      >
        {selectedProduct && (
          <div className="flex flex-col h-full justify-between space-y-8">
            <div className="space-y-6">
              <div className="aspect-[4/5] bg-[#FFFFFF] border border-[#EAE4D5] overflow-hidden">
                <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover mix-blend-multiply" />
              </div>
              <div>
                <h2 className="text-xl font-serif-editorial tracking-wide">{selectedProduct.name}</h2>
                <p className="text-sm font-semibold text-[#1E1E1E] mt-1">${selectedProduct.price.toLocaleString()}</p>
                <p className="text-[10px] text-[#4A4A4A]/60 tracking-widest uppercase mt-0.5">{selectedProduct.sku}</p>
              </div>
              <p className="text-xs text-[#4A4A4A] leading-relaxed font-light">{selectedProduct.description}</p>

              <hr className="border-[#EAE4D5]" />

              <div className="space-y-2">
                <div className="flex justify-between items-baseline">
                  <span className="text-[11px] tracking-widest text-[#1E1E1E] uppercase font-semibold">Gold Leaf Monogramming</span>
                  <span className="text-[10px] text-[#4A4A4A]/40 uppercase">Complimentary</span>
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

            <Button variant="primary" className="w-full mt-auto" onClick={handleConfirmStaging}>
              Send to Cart
            </Button>
          </div>
        )}
      </Drawer>
    </div>
  );
}