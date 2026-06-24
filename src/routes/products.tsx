import { useState } from 'react';
import { createRoute } from '@tanstack/react-router';
import { Route as RootRoute } from './__root';
import { useProductFilter } from '../features/Products/Hooks/useProductFilter';
import type { Product } from '../features/Products/types';
import ProductFilterBar from '../features/Products/Components/ProductFilterBar';
import ProductCard from '../features/Products/Components/ProductCard';
import Drawer from '../components/ui/Drawer';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { INVENTORY_LIMITS } from '../config/constants';

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: '/products',
  component: ProductsRoute,
});

// Mock inventory state database serving full-grain French calfskin products
const SAMPLE_INVENTORY: Product[] = [
  {
    id: 'w1',
    name: 'The Classic Bifold Wallet',
    category: 'wallets',
    price: 320,
    description: 'Hand-stitched full-grain French calfskin featuring four refined quick-access credit card slots and an elegant raw edges outline finish.',
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=600&q=80',
    sku: 'SW-WL-01',
    inStock: true
  },
  {
    id: 'b1',
    name: 'Atelier Dress Belt',
    category: 'belts',
    price: 280,
    description: 'Vegetable-tanned premium bridle leather strap featuring a heavy, solid brushed-brass hardware buckle framework.',
    image: 'https://images.unsplash.com/photo-1624222247344-550fb8ef9481?auto=format&fit=crop&w=600&q=80',
    sku: 'SW-BT-09',
    inStock: true
  },
  {
    id: 'g1',
    name: 'The Weekender Duffle Bag',
    category: 'bags',
    price: 1150,
    description: 'Expansive premium travel silhouette meticulously crafted from robust, durable pebbled luxury hide leather.',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80',
    sku: 'SW-BG-04',
    inStock: true
  },
  {
    id: 'w2',
    name: 'Minimalist Card Carrier',
    category: 'wallets',
    price: 190,
    description: 'Ultra-slim structural format designed specifically for streamlined pocket deployment. Accommodates up to six essentials.',
    image: 'https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?auto=format&fit=crop&w=600&q=80',
    sku: 'SW-WL-05',
    inStock: false // Triggers our "Awaiting Restock" modal overlay configuration
  },
   {
      id: 'w2',
      name: 'Minimalist Card Carrier',
      category: 'wallets',
      price: 190,
      image: 'https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?auto=format&fit=crop&w=600&q=80',
      description: 'Ultra-slim structural format designed specifically for streamlined pocket deployment. Accommodates up to six essentials.',
      sku: 'SW-WL-05',
      inStock: false // Triggers our "Awaiting Restock" modal overlay configuration
    },
    {
      id: 'g2',
      name: 'Atelier Daily Messenger Bag',
      category: 'bags',
      price: 740,
      image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80',
      description: 'Sleek commuter sizing built with an integrated padded laptop chamber and premium reinforced magnetic clasp points.',
      sku: 'SW-BG-12',
      inStock: true
    },
    {
      id: 'a1',
      name: 'Calfskin Passport Case',
      category: 'wallets',
      price: 145,
      image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80',
      description: 'Elegant dual-flap travel wallet engineered to protect vital documents with a soft micro-suede internal protective layer.',
      sku: 'SW-AC-02',
      inStock: true
    },
    {
      id: 'a2',
      name: 'Structured Key Organizer',
      category: 'wallets',
      price: 95,
      image: 'https://images.unsplash.com/photo-1508746829417-e6f548d8d6ed?auto=format&fit=crop&w=600&q=80',
      description: 'Premium silent structural design holding up to seven keys on a solid surgical stainless steel locking post system.',
      sku: 'SW-AC-07',
      inStock: true
    }
];

function ProductsRoute() {
  const { selectedCategory, setSelectedCategory, searchQuery, setSearchQuery, filteredProducts } = useProductFilter(SAMPLE_INVENTORY);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [monogramText, setMonogramText] = useState('');

  const handleOpenSpecifications = (product: Product) => {
    setSelectedProduct(product);
    setMonogramText(''); // Reset state machine variables upon switching card contextual sights
  };

  const handleConfirmStaging = () => {
    if (!selectedProduct) return;
    alert(
      `STAGING HANDSHAKE SUCCESSFUL:\n` +
      `Product: ${selectedProduct.name}\n` +
      `Monogramming: ${monogramText.toUpperCase() || 'NONE'}\n\n` +
      `Item processed seamlessly into application runtime layers.`
    );
    setSelectedProduct(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 pt-6">
      {/* Editorial Title Blocks */}
      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-light tracking-wide mt-1.5 text-[#1E1E1E]">The Core Collection</h1>
      </div>

      {/* Reactive Filter Pipeline Toolbar */}
      <ProductFilterBar 
        activeCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* Structured Visual Product Matrix Grid Grid */}
      {filteredProducts.length === 0 ? (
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

      {/* Multi-Purpose Detail Spec Sheet Overlay Drawer */}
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
              
              {/* Premium Luxury Monogram Customizer Module */}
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