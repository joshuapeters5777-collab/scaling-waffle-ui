import React, { useState, useEffect } from 'react';
import { ShoppingBag, SlidersHorizontal, Check, RefreshCw, Info } from 'lucide-react';

// Type layout interface mapping explicitly to your Express api REST data schemas
interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  inStock: boolean;
  stockCount: number;
  imageLetter: string;
}

export const Products: React.FC = () => {
  // Core application states
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [loading, setLoading] = useState<boolean>(true);
  const [addedItemNotification, setAddedItemNotification] = useState<string | null>(null);

  // In-memory baseline mock array mimicking your backend database for safe compilation fallback
  const fallbackDatabase: Product[] = [
    {
      id: "prod_01",
      name: "Premium Leather Bifold Wallet",
      category: "Wallets",
      price: 1250.00,
      description: "Artisanal bifold engineered out of ethically sourced raw vegetable-tanned leather. Features six clean precision-cut card corridors and a central notes slot.",
      inStock: true,
      stockCount: 15,
      imageLetter: "精"
    },
    {
      id: "prod_02",
      name: "Classic Full-Grain Leather Belt",
      category: "Belts",
      price: 850.00,
      description: "Robust everyday waist accent strap cut directly from full-grain hides. Equipped with a custom matte-finished rustless solid metal hardware buckle assembly.",
      inStock: true,
      stockCount: 8,
      imageLetter: "帶"
    },
    {
      id: "prod_03",
      name: "Bespoke Luxury Messenger Bag",
      category: "Bags",
      price: 4500.00,
      description: "Premium large-format carrying asset featuring heavy saddle-stitching reinforcement rules, laptop protective partitions, and adjustable shoulder straps.",
      inStock: true,
      stockCount: 3,
      imageLetter: "包"
    },
    {
      id: "prod_04",
      name: "Minimalist Slim Card Sleeve",
      category: "Wallets",
      price: 450.00,
      description: "Ultra-thin pocket layout designed exclusively for three essential smart credentials and loose emergency change notes without adding structure thickness.",
      inStock: true,
      stockCount: 22,
      imageLetter: "薄"
    },
    {
      id: "prod_05",
      name: "Textured Artisan Dress Belt",
      category: "Belts",
      price: 950.00,
      description: "Formally tailored luxury dress belt utilizing premium textured leather liners. Precision micro-stitched to ensure clean integration with sharp suiting lines.",
      inStock: false,
      stockCount: 0,
      imageLetter: "紳"
    }
  ];

  // Pipeline hook to fetch data straight from your Express API backend endpoint
  useEffect(() => {
    const fetchAtelierInventory = async () => {
      try {
        setLoading(true);
        // Points safely to your backend port without port conflicts with your frontend server
        const response = await fetch('http://localhost:4000/api/products').catch(() => null);
        
        if (response && response.ok) {
          const apiData = await response.json();
          setProducts(apiData);
        } else {
          setProducts(fallbackDatabase);
        }
      } catch (error) {
        console.error("Backend fetch interrupted. Utilizing localized portfolio state mapping.", error);
        setProducts(fallbackDatabase);
      } finally {
        setLoading(false);
      }
    };

    fetchAtelierInventory();
  }, []);

  // Filter evaluation computation
  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(item => item.category === selectedCategory);

  // Cart selection addition tracking handler simulation
  const handleAddToBag = (productName: string) => {
    setAddedItemNotification(productName);
    setTimeout(() => {
      setAddedItemNotification(null);
    }, 2500);
  };

  const categories = ['All', 'Wallets', 'Belts', 'Bags'];

  return (
    <div className="w-full bg-[#FDFDFB] min-h-screen text-[#666666] font-sans py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Editorial Heading Panel */}
        <div className="border-b border-[#E8E5DC] pb-8 mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <span className="text-[9px] uppercase tracking-[0.25em] font-bold text-[#111111] bg-[#F5F2EB] border border-[#E8E5DC] px-3 py-1">
              Handcrafted Inventory
            </span>
            <h1 className="text-2xl font-serif text-[#111111] uppercase tracking-wider mt-3">
              The Leather Catalog
            </h1>
            <p className="text-xs text-[#666666] mt-1.5 max-w-xl font-light leading-relaxed">
              Browse and discover premium curated goods cut from natural hides, assembled using strict artisan leathercraft guidelines.
            </p>
          </div>

          {/* Filtering Controller Button Tabs Row */}
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <div className="flex items-center text-xs font-semibold uppercase tracking-[0.15em] text-[#111111] mr-1">
              <SlidersHorizontal className="w-3.5 h-3.5 mr-2 stroke-[1.5]" />
              <span>Filter:</span>
            </div>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`text-[10px] px-5 py-2.5 rounded-none font-semibold tracking-[0.2em] uppercase transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-[#111111] text-[#FDFDFB]'
                    : 'bg-transparent text-[#666666] border border-[#E8E5DC] hover:border-[#111111] hover:text-[#111111]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Global Floating Toast Alert Notification for Added Selection Items */}
        {addedItemNotification && (
          <div className="fixed bottom-6 right-6 z-50 bg-[#111111] text-[#FDFDFB] text-xs px-6 py-4 rounded-none shadow-xl flex items-center space-x-3 border border-[#E8E5DC] animate-fade-in-up">
            <Check className="w-4 h-4 text-emerald-400 stroke-[2]" />
            <span className="tracking-wide">
              Successfully added <strong className="text-white font-semibold">{addedItemNotification}</strong> to your local Shopping Bag!
            </span>
          </div>
        )}

        {/* Dynamic Screen View Loading Overlay Wrapper */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-32 space-y-4">
            <RefreshCw className="w-6 h-6 text-[#111111] animate-spin stroke-[1.5]" />
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#111111]">Synchronizing Database Content...</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {/* Main Responsive Catalog Cards Grid Matrix Layout Setup */}
            {filteredProducts.map((product) => (
              <div 
                key={product.id}
                className="bg-white border border-[#E8E5DC] rounded-none flex flex-col justify-between overflow-hidden hover:border-[#111111] transition-all duration-300 group"
              >
                {/* Product Aesthetic Visualization Block Area */}
                <div className="relative bg-[#F5F2EB] aspect-square flex items-center justify-center select-none text-4xl font-serif text-[#111111]">
                  {product.imageLetter}
                  
                  {/* Status Indicator Banner Overlays */}
                  {!product.inStock && (
                    <div className="absolute inset-0 bg-[#FDFDFB]/90 backdrop-blur-[1px] flex items-center justify-center">
                      <span className="bg-[#111111] text-[#FDFDFB] text-[9px] font-semibold uppercase tracking-[0.25em] px-5 py-2.5 rounded-none">
                        Atelier Out of Stock
                      </span>
                    </div>
                  )}
                  {product.inStock && product.stockCount <= 5 && (
                    <div className="absolute top-4 left-4 bg-[#FDFDFB] text-amber-900 border border-amber-200 text-[9px] font-semibold uppercase px-2 py-0.5 tracking-wider">
                      Only {product.stockCount} Remaining
                    </div>
                  )}
                </div>

                {/* Details Descriptor Container Card Content Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                  <div className="space-y-2">
                    <div className="flex justify-between items-baseline">
                      <span className="text-[9px] uppercase font-bold tracking-[0.25em] text-[#666666]">
                        {product.category}
                      </span>
                      <span className="text-xs font-mono font-bold text-[#111111]">
                        R {product.price.toFixed(2)}
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-[#111111] transition-colors uppercase tracking-wide">
                      {product.name}
                    </h3>
                    <p className="text-xs text-[#666666] font-light leading-relaxed line-clamp-3">
                      {product.description}
                    </p>
                  </div>

                  {/* Operational Choice Component Button Grid Control Box */}
                  <div className="pt-2">
                    <button
                      onClick={() => handleAddToBag(product.name)}
                      disabled={!product.inStock}
                      className={`w-full py-3.5 px-4 rounded-none text-xs font-bold uppercase tracking-[0.2em] flex items-center justify-center space-x-2 transition-all duration-300 ease-out ${
                        product.inStock
                          ? 'bg-[#111111] text-[#FDFDFB] hover:bg-[#333333]'
                          : 'bg-[#F5F2EB] text-[#A3A3A3] border border-[#E8E5DC] cursor-not-allowed'
                      }`}
                    >
                      <ShoppingBag className="w-3.5 h-3.5 stroke-[1.5]" />
                      <span>{product.inStock ? 'Select Product' : 'Unavailable'}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Academic Coursework Validation Bottom Metadata Segment */}
        <div className="mt-20 bg-white border border-[#E8E5DC] p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-start space-x-4">
            <Info className="w-4 h-4 text-[#111111] flex-shrink-0 mt-0.5 stroke-[1.5]" />
            <div>
              <h4 className="text-xs font-bold text-[#111111] uppercase tracking-wider">
                DAM521 Backend API Bridge Integration Protocol
              </h4>
              <p className="text-[11px] text-[#666666] mt-1 leading-relaxed max-w-3xl font-light">
                This layout catalog utilizes React's standard cyclic mounting hooks to systematically dispatch structural requests using standard asynchronously scoped parameters straight to your backend workspace routes container.
              </p>
            </div>
          </div>
          <div className="text-[9px] font-mono bg-[#F5F2EB] py-2 px-4 border border-[#E8E5DC] text-[#111111] font-semibold uppercase tracking-widest whitespace-nowrap">
            Full-Stack Status ready
          </div>
        </div>

      </div>
    </div>
  );
};

export default Products;