"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Variants } from "framer-motion";
import { 
  ArrowRight, Cpu, ShoppingBag, Layers, 
  Loader2, X, Plus, Minus, Trash2, 
  Eye, Info, Radio, Zap, Flame, Grid
} from "lucide-react";
import { createRoute, Link } from "@tanstack/react-router";
import { Route as RootRoute } from "./__root";

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: '/',
  component: Home,
});

interface CartItem {
  id: string;
  name: string;
  price: number;
  image_url: string;
  quantity: number;
}

export function Home() {
  const [products, setProducts] = useState<any[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  
  // Shopping Cart & Details Overlay Engine States
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any | null>(null); 

useEffect(() => {
  const leatherInventory = [
    {
      id: 'w1',
      name: 'The Classic Bifold Wallet',
      category: 'wallets',
      price: 320,
      image_url: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=600&q=80',
      description: 'Hand-stitched full-grain French calfskin featuring four refined quick-access credit card slots and an elegant raw edges outline finish.',
      sku: 'SW-WL-01',
      inStock: true
    },
    {
      id: 'b1',
      name: 'Atelier Dress Belt',
      category: 'belts',
      price: 280,
      image_url: 'https://images.unsplash.com/photo-1624222247344-550fb8ef9481?auto=format&fit=crop&w=600&q=80',
      description: 'Vegetable-tanned premium bridle leather strap featuring a heavy, solid brushed-brass hardware buckle framework.',
      sku: 'SW-BT-09',
      inStock: true
    },
    {
      id: 'g1',
      name: 'The Weekender Duffle Bag',
      category: 'bags',
      price: 1150,
      image_url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80',
      description: 'Expansive premium travel silhouette meticulously crafted from robust, durable pebbled luxury hide leather.',
      sku: 'SW-BG-04',
      inStock: true
    },
    {
      id: 'w2',
      name: 'Minimalist Card Carrier',
      category: 'wallets',
      price: 190,
      image_url: 'https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?auto=format&fit=crop&w=600&q=80',
      description: 'Ultra-slim structural format designed specifically for streamlined pocket deployment. Accommodates up to six essentials.',
      sku: 'SW-WL-05',
      inStock: false // Triggers our "Awaiting Restock" modal overlay configuration
    },
    {
      id: 'g2',
      name: 'Atelier Daily Messenger Bag',
      category: 'bags',
      price: 740,
      image_url: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80',
      description: 'Sleek commuter sizing built with an integrated padded laptop chamber and premium reinforced magnetic clasp points.',
      sku: 'SW-BG-12',
      inStock: true
    },
    {
      id: 'a1',
      name: 'Calfskin Passport Case',
      category: 'accessories',
      price: 145,
      image_url: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80',
      description: 'Elegant dual-flap travel wallet engineered to protect vital documents with a soft micro-suede internal protective layer.',
      sku: 'SW-AC-02',
      inStock: true
    },
    {
      id: 'a2',
      name: 'Structured Key Organizer',
      category: 'accessories',
      price: 95,
      image_url: 'https://images.unsplash.com/photo-1508746829417-e6f548d8d6ed?auto=format&fit=crop&w=600&q=80',
      description: 'Premium silent structural design holding up to seven keys on a solid surgical stainless steel locking post system.',
      sku: 'SW-AC-07',
      inStock: true
    }
  ];

  setProducts(leatherInventory);
  setLoadingProducts(false);
}, []);

  // Sync state with local storage safely on load
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("waffle_scale_cart");
      if (savedCart) {
        setCart(JSON.parse(savedCart));
      }
    } catch (e) {
      console.error("Failed to parse cached waffle engine array:", e);
    }
  }, []);

  // --- CART ENGINE LOGIC FUNCTIONS ---
  const addToCart = (product: any) => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => item.id === product.id);
      let newCart = [];
      const accuratePrice = typeof product.price === "string" ? parseFloat(product.price) : product.price;

      if (existingIndex > -1) {
        newCart = [...prevCart];
        newCart[existingIndex].quantity += 1;
      } else {
        newCart = [...prevCart, {
          id: product.id,
          name: product.name,
          price: accuratePrice,
          image_url: product.image_url,
          quantity: 1
        }];
      }
      localStorage.setItem("waffle_scale_cart", JSON.stringify(newCart));
      return newCart;
    });
    setSelectedProduct(null); 
    setIsCartOpen(true); 
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart((prevCart) => {
      const newCart = prevCart.map((item) => {
        if (item.id === id) {
          const nextQty = item.quantity + delta;
          return nextQty > 0 ? { ...item, quantity: nextQty } : item;
        }
        return item;
      });
      localStorage.setItem("waffle_scale_cart", JSON.stringify(newCart));
      return newCart;
    });
  };

  const removeFromCart = (id: string) => {
    setCart((prevCart) => {
      const newCart = prevCart.filter((item) => item.id !== id);
      localStorage.setItem("waffle_scale_cart", JSON.stringify(newCart));
      return newCart;
    });
  };

  const totalCartPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const totalCartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Animation variants
  const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  return (
    <div className="min-h-screen bg-brand-cream text-brand-dark selection:bg-brand-dark selection:text-brand-cream">
      
      {/* 1. HEADER NAVIGATION */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="fixed top-0 left-0 w-full z-40 flex items-center justify-between px-8 py-6 backdrop-blur-md bg-brand-cream/40 border-b border-brand-sand/30"
      >
        <Link to="/" className="text-xl font-bold tracking-widest uppercase">Scaling Waffle</Link>
        <nav className="hidden md:flex items-center space-x-12 text-xs font-medium tracking-widest uppercase text-brand-charcoal/80">
          <a href="#philosophy" className="hover:text-brand-dark transition-colors">Home</a>
          <Link to="/products" className="hover:text-brand-dark transition-colors">Collection</Link>
        </nav>
        <button 
          onClick={() => setIsCartOpen(true)}
          className="relative flex items-center space-x-2 bg-brand-dark text-brand-cream px-5 py-2.5 rounded-full text-xs font-medium tracking-wider uppercase hover:scale-105 transition-transform duration-300 cursor-pointer"
        >
          <ShoppingBag size={14} />
          <span>Cart</span>
          {totalCartItemsCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-brand-sand text-brand-dark w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold border border-brand-cream">
              {totalCartItemsCount}
            </span>
          )}
        </button>
      </motion.header>

      {/* 2. CINEMATIC HERO SECTION */}
      <section className="relative h-screen flex flex-col justify-center items-center px-6 pt-24 overflow-hidden">
        <div className="absolute inset-0 grid grid-cols-4 pointer-events-none opacity-20">
          <div className="border-r border-brand-sand"></div>
          <div className="border-r border-brand-sand"></div>
          <div className="border-r border-brand-sand"></div>
          <div></div>
        </div>

        <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="text-center z-10 space-y-8 max-w-4xl">
          <div className="overflow-hidden py-2">
            <motion.h1 variants={fadeInUp} className="text-6xl md:text-8xl font-light tracking-tighter leading-none uppercase">
              Scale Your <br /> <span className="font-serif italic font-normal text-brand-charcoal/80">Waffle</span> Production
            </motion.h1>
          </div>
          <motion.p variants={fadeInUp} className="text-base md:text-lg text-brand-charcoal/70 max-w-xl mx-auto font-light leading-relaxed">
           Traditional craftsmanship meets modern design. Handcrafting premium leather goods built to last, using full-grain French calfskin, robust materials, and elegant, timeless finishes.
          </motion.p>
          <motion.div variants={fadeInUp} className="pt-4">
            <Link to="/products" className="group relative inline-flex items-center justify-center bg-brand-dark text-brand-cream px-8 py-4 overflow-hidden rounded-md font-medium tracking-widest text-xs uppercase transition-all duration-300 hover:shadow-xl">
              <span className="mr-2">Explore Products Categories</span>
              <ArrowRight size={16} className="transform group-hover:translate-x-1.5 transition-transform duration-300" />
            </Link>
          </motion.div>
        </motion.div>
      </section>
              
{/* 3. CORE PHILOSOPHY TILES */}
<section id="philosophy" className="bg-brand-dark text-brand-cream py-32 px-8 relative scroll-mt-20">
  <div className="max-w-7xl mx-auto">
    <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-6">
      <div>
        <p className="text-xs tracking-[0.2em] text-brand-sand/50 uppercase mb-3">Our Core Promise</p>
        <h2 className="text-3xl md:text-5xl font-light uppercase tracking-tight">Crafted to Last.</h2>
      </div>
      <p className="text-sm text-brand-sand/70 max-w-sm font-light leading-relaxed">
        We make premium leather goods by hand, combining traditional craftsmanship with clean, modern styles for your daily life.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      
      {/* Tile 1: Hand-Stitched Craftsmanship */}
      <div className="bg-[#151515] p-10 rounded-xl border border-white/5 flex flex-col justify-between h-80 hover:border-brand-sand/30 transition-all duration-500 group">
        <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center text-brand-beige">
          <Cpu size={22} />
        </div>
        <div>
          <h3 className="text-lg font-medium uppercase tracking-wide mb-2 group-hover:text-brand-beige transition-colors">Premium Cut & Stitch</h3>
          <p className="text-xs text-brand-sand/60 font-light leading-relaxed">
            Every piece is cut individually from full-grain French calfskin and hand-stitched with care. This ensures clean lines, beautiful edges, and a perfect finish every time.
          </p>
        </div>
      </div>

      {/* Tile 2: Material Quality */}
      <div className="bg-[#151515] p-10 rounded-xl border border-white/5 flex flex-col justify-between h-80 hover:border-brand-sand/30 transition-all duration-500 group">
        <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center text-brand-beige">
          <Cpu size={22} />
        </div>
        <div>
          <h3 className="text-lg font-medium uppercase tracking-wide mb-2 group-hover:text-brand-beige transition-colors">Full-Grain Leather</h3>
          <p className="text-xs text-brand-sand/60 font-light leading-relaxed">
            We use only premium, vegetable-tanned leather and luxury hide materials. It naturally resists wear and tear while aging beautifully, building a unique look over time.
          </p>
        </div>
      </div>

      {/* Tile 3: Everyday Usability */}
      <div className="bg-[#151515] p-10 rounded-xl border border-white/5 flex flex-col justify-between h-80 hover:border-brand-sand/30 transition-all duration-500 group">
        <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center text-brand-beige">
          <Cpu size={22} />
        </div>
        <div>
          <h3 className="text-lg font-medium uppercase tracking-wide mb-2 group-hover:text-brand-beige transition-colors">Everyday Durability</h3>
          <p className="text-xs text-brand-sand/60 font-light leading-relaxed">
            Designed for real-world use. From heavy-duty brushed brass buckles to clean, quick-access pockets, our wallets and bags are built to protect your essentials for years to come.
          </p>
        </div>
      </div>

    </div>
  </div>
</section>

      {/* 4. PRODUCTS VIEWPORT CATALOG GRID */}
      <section id="shop" className="py-32 px-8 bg-brand-cream scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
            <div>
              <p className="text-xs tracking-[0.3em] text-brand-charcoal/50 uppercase mb-2">Production Category</p>
              <h2 className="text-3xl md:text-4xl font-light uppercase tracking-tight">Collection</h2>
            </div>
            <Link 
              to="/products" 
              className="group flex items-center space-x-2 text-xs font-semibold uppercase tracking-widest text-brand-dark border-b border-brand-dark pb-1 hover:opacity-70 transition-opacity cursor-pointer"
            >
              <span>View All Products</span>
              <ArrowRight size={14} className="transform group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>

          {loadingProducts ? (
            <div className="flex flex-col items-center justify-center py-24 space-y-4">
              <Loader2 size={32} className="animate-spin text-brand-charcoal/40" />
              <p className="text-xs uppercase tracking-widest text-brand-charcoal/40">Syncing live equipment grid...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
              {products.slice(0, 3).map((product) => {
                const productPrice = typeof product.price === "string" ? parseFloat(product.price) : product.price;
                return (
                  <div key={product.id} className="group relative flex flex-col space-y-4">
                    <div 
                      onClick={() => setSelectedProduct(product)}
                      className="w-full aspect-[4/5] bg-brand-beige overflow-hidden rounded-xl border border-brand-sand/30 relative cursor-pointer"
                    >
                      <img src={product.image_url} alt={product.name} className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700" />
                      <div className="absolute inset-0 bg-brand-dark/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <div className="bg-brand-cream/90 backdrop-blur-sm p-4 rounded-full text-brand-dark shadow-md scale-75 group-hover:scale-100 transition-transform duration-500">
                          <Eye size={18} />
                        </div>
                      </div>
                      <div className="absolute top-4 left-4 bg-brand-dark/80 text-brand-cream px-3 py-1 rounded-full text-[9px] uppercase font-bold tracking-widest backdrop-blur-sm">{product.category}</div>
                    </div>

                    <div className="flex justify-between items-start pt-2">
                      <div className="space-y-1 max-w-[75%] cursor-pointer" onClick={() => setSelectedProduct(product)}>
                        <h3 className="text-base font-medium uppercase tracking-wide text-brand-dark group-hover:text-brand-charcoal transition-colors">{product.name}</h3>
                        <p className="text-xs text-brand-charcoal/60 line-clamp-2 font-light leading-relaxed">{product.description}</p>
                      </div>
                      <span className="font-mono text-sm font-semibold text-brand-dark bg-brand-beige px-2.5 py-1 rounded">R{productPrice.toFixed(2)}</span>
                    </div>
                    
                    <button 
                      onClick={() => addToCart(product)}
                      className="w-full bg-brand-dark text-brand-cream text-center py-3.5 rounded-lg text-xs font-semibold uppercase tracking-widest opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 cursor-pointer shadow-md"
                    >
                      Add to Cart
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 5. INTERACTIVE PRODUCT DETAILS MODAL */}
      <AnimatePresence>
        {selectedProduct && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="fixed inset-0 bg-brand-dark/60 backdrop-blur-md z-50 flex items-center justify-center p-4 md:p-6"
            >
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 30 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                onClick={(e: React.MouseEvent<HTMLDivElement>) => e.stopPropagation()} 
                className="w-full max-w-4xl bg-brand-cream rounded-2xl border border-brand-sand shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 text-brand-dark relative max-h-[90vh] md:max-h-none overflow-y-auto"
              >
                <button 
                  onClick={() => setSelectedProduct(null)} 
                  className="absolute top-4 right-4 md:top-6 md:right-6 bg-brand-cream/80 backdrop-blur-sm border border-brand-sand/60 text-brand-dark p-2.5 rounded-full z-10 hover:bg-brand-dark hover:text-brand-cream transition-all duration-300 cursor-pointer"
                >
                  <X size={16} />
                </button>

                <div className="w-full bg-brand-beige relative aspect-square md:aspect-auto md:h-full min-h-[300px]">
                  <img src={selectedProduct.image_url} alt={selectedProduct.name} className="w-full h-full object-cover object-center" />
                  <div className="absolute bottom-4 left-4 bg-brand-dark text-brand-cream px-3 py-1 rounded text-[9px] uppercase font-bold tracking-widest">
                    {selectedProduct.category}
                  </div>
                </div>

                <div className="p-8 md:p-12 flex flex-col justify-between space-y-8 overflow-y-auto">
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <p className="text-[10px] tracking-[0.2em] font-semibold text-brand-charcoal/50 uppercase flex items-center gap-1.5">
                        <Radio size={12} className="text-brand-charcoal animate-pulse" /> 
                        Operational Scalability Node
                      </p>
                      <h2 className="text-2xl md:text-3xl font-light uppercase tracking-tight text-brand-dark leading-tight">
                        {selectedProduct.name}
                      </h2>
                    </div>

                    <div className="flex items-baseline space-x-3">
                      <span className="font-mono text-2xl font-bold text-brand-dark">
                        R{(typeof selectedProduct.price === "string" ? parseFloat(selectedProduct.price) : selectedProduct.price).toFixed(2)}
                      </span>
                      <span className="text-[10px] uppercase text-emerald-600 font-semibold tracking-wider bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
                        Hardware Ready
                      </span>
                    </div>

                    <div className="w-full h-[1px] bg-brand-sand/50" />

                    <div className="space-y-3">
                      <h4 className="text-[10px] uppercase tracking-widest font-semibold text-brand-charcoal/70 flex items-center gap-1.5">
                        <Info size={12} /> Architectural Blueprint Specs
                      </h4>
                      <p className="text-sm text-brand-charcoal/80 font-light leading-relaxed">
                        {selectedProduct.description}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-2">
                      <div className="bg-brand-beige/50 border border-brand-sand/40 p-3 rounded-lg flex items-center gap-2">
                        <Zap size={14} className="text-brand-charcoal/70" />
                        <div>
                          <p className="text-[9px] uppercase tracking-wider text-brand-charcoal/40">Thermal Recovery</p>
                          <p className="text-xs font-medium uppercase tracking-tight">Instantaneous</p>
                        </div>
                      </div>
                      <div className="bg-brand-beige/50 border border-brand-sand/40 p-3 rounded-lg flex items-center gap-2">
                        <Layers size={14} className="text-brand-charcoal/70" />
                        <div>
                          <p className="text-[9px] uppercase tracking-wider text-brand-charcoal/40">Mold Engineering</p>
                          <p className="text-xs font-medium uppercase tracking-tight">Atelier Level</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={() => addToCart(selectedProduct)}
                    className="w-full bg-brand-dark text-brand-cream text-center py-4 rounded-xl text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-brand-charcoal hover:shadow-xl hover:translate-y-[-1px] transition-all duration-300 cursor-pointer shadow-md mt-6"
                  >
                    <ShoppingBag size={14} />
                    <span>Integrate with System Basket</span>
                  </button>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 6. SLIDE-OUT SHOPPING CART PANEL */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 0.5 }} exit={{ opacity: 0 }} onClick={() => setIsCartOpen(false)} className="fixed inset-0 bg-black z-50 pointer-events-auto" />
            <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 25, stiffness: 200 }} className="fixed right-0 top-0 h-full w-full max-w-md bg-brand-cream border-l border-brand-sand z-50 p-8 flex flex-col justify-between shadow-2xl overflow-y-auto">
              <div>
                <div className="flex items-center justify-between mb-8 pb-4 border-b border-brand-sand/50">
                  <div>
                    <h2 className="text-lg font-medium uppercase tracking-widest text-brand-dark">Cart Items</h2>
                    <p className="text-[10px] text-brand-charcoal/50 uppercase tracking-wider">System Allocation</p>
                  </div>
                  <button onClick={() => setIsCartOpen(false)} className="text-brand-dark p-2 hover:bg-brand-beige rounded-full transition-colors cursor-pointer"><X size={18} /></button>
                </div>

                {cart.length === 0 ? (
                  <div className="text-center py-24 text-xs uppercase tracking-widest text-brand-charcoal/40 font-light">Your system hardware manifest is currently empty.</div>
                ) : (
                  <div className="space-y-6 max-h-[50vh] overflow-y-auto pr-2">
                    {cart.map((item) => (
                      <div key={item.id} className="flex items-center justify-between space-x-4 border-b border-brand-sand/20 pb-4">
                        <img src={item.image_url} alt={item.name} className="w-16 h-20 object-cover rounded bg-brand-beige border border-brand-sand/30" />
                        <div className="flex-1 space-y-1">
                          <h4 className="text-xs font-semibold uppercase tracking-wide text-brand-dark line-clamp-1">{item.name}</h4>
                          <p className="text-xs text-brand-charcoal/60 font-mono">R{item.price.toFixed(2)}</p>
                          <div className="flex items-center space-x-2 pt-1">
                            <button onClick={() => updateQuantity(item.id, -1)} className="p-1 bg-brand-beige hover:bg-brand-sand/40 rounded text-brand-dark"><Minus size={10} /></button>
                            <span className="text-xs font-mono px-2">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, 1)} className="p-1 bg-brand-beige hover:bg-brand-sand/40 rounded text-brand-dark"><Plus size={10} /></button>
                          </div>
                        </div>
                        <button onClick={() => removeFromCart(item.id)} className="text-brand-charcoal/40 hover:text-red-600 p-2 transition-colors"><Trash2 size={14} /></button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {cart.length > 0 && (
                <div className="pt-6 border-t border-brand-sand/60 space-y-6 bg-brand-cream">
                  <div className="flex justify-between items-center font-medium">
                    <span className="text-xs uppercase tracking-widest text-brand-charcoal/60">Total Cost</span>
                    <span className="font-mono text-base text-brand-dark bg-brand-beige px-3 py-1 rounded">R{totalCartPrice.toFixed(2)}</span>
                  </div>

                  <p className="text-[11px] text-brand-charcoal/60 uppercase tracking-wide leading-relaxed">
                    Review your scale components. Final validation commits item allocation models directly into active facility deployment sub-nodes.
                  </p>

                  <Link 
                    to="/checkout"
                    className="w-full bg-brand-dark text-brand-cream py-4 rounded-xl text-xs font-bold uppercase tracking-widest flex items-center justify-center space-x-2 cursor-pointer transition-transform active:scale-[0.99] text-center shadow-md hover:bg-brand-charcoal"
                  >
                    <span>Processed to Checkout</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}