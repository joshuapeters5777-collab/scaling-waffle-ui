import { Link } from '@tanstack/react-router';
import { ArrowRight, Compass, Shield, Award, Layers } from 'lucide-react';
import { Navbar } from '../../components/navbar';
import { Footer } from '../../components/footer';

export function Home() {
  return (
    <div className="flex flex-col min-h-screen w-full bg-stone-50 text-stone-900 font-sans">
      
      {/* Global Persistent Navigation Header */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-1">
        
        {/* Editorial Hero Section */}
        <section className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center space-y-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-stone-200 text-stone-800 text-sm font-medium">
            <Compass className="w-4 h-4" />
            <span>Introducing The Atelier Collection</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-stone-900">
            Handcrafted Utility. <br className="hidden md:block" />
            Artisanal Leather.
          </h1>

          <p className="max-w-2xl mx-auto text-lg text-stone-600 leading-relaxed">
            Meticulously precision-stitched accessories engineered out of full-grain leather hides. Designed to elevate daily carry requirements with a timeless aesthetic signature.
          </p>

          <div className="flex justify-center pt-4">
            {/* Make sure your TanStack Router has a '/products' route set up */}
            <Link 
              to="/products" 
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-medium text-white bg-stone-900 rounded-md hover:bg-stone-800 transition-colors"
            >
              Explore The Catalog
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </section>

        {/* Brand Ethos & Quality Highlights Grid */}
        <section className="py-24 bg-white px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-sm font-semibold text-stone-500 uppercase tracking-wider">The Atelier Process</h2>
              <p className="mt-2 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">Built to Endure a Lifetime</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {/* Proposition 1 */}
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="p-4 bg-stone-100 rounded-full text-stone-900">
                  <Shield className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold">Full-Grain Selection</h3>
                <p className="text-stone-600">We exclusively select the top tier of premium natural hides. Each component maintains its innate surface characteristics, maturing with a rich personal patina over continuous use.</p>
              </div>

              {/* Proposition 2 */}
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="p-4 bg-stone-100 rounded-full text-stone-900">
                  <Award className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold">Saddle-Stitched Assembly</h3>
                <p className="text-stone-600">Every wallet, belt, and luxury container configuration is constructed utilizing precise edge-finishing techniques and durability thread runs that prevent unraveling.</p>
              </div>

              {/* Proposition 3 */}
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="p-4 bg-stone-100 rounded-full text-stone-900">
                  <Layers className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold">Functional Minimalism</h3>
                <p className="text-stone-600">Stripping away unnecessary bulk to create sleek forms. Optimized compartment parameters ensure modern cards, credentials, and notes remain streamlined.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Collection Grid Preview Banner */}
        <section className="py-24 bg-stone-900 text-stone-50 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-sm font-semibold text-stone-400 uppercase tracking-wider">Featured Silhouette</h2>
              <p className="text-4xl font-bold tracking-tight">The Minimalist Bifold Core</p>
              <p className="text-lg text-stone-300 leading-relaxed">
                Engineered with exactly six dedicated card ports and a dedicated central cash storage slot. Refined lines guarantee it slips comfortably into front pockets without breaking structural lines.
              </p>
              <Link 
                to="/products" 
                className="inline-flex items-center gap-2 text-stone-50 hover:text-stone-300 transition-colors font-medium border-b border-stone-50 pb-1"
              >
                View Specifications <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Artistic Placeholder for Visual Composition Balance */}
            <div className="aspect-square bg-stone-800 rounded-2xl flex flex-col items-center justify-center p-8 text-center border border-stone-700">
              <Layers className="w-16 h-16 text-stone-600 mb-6" />
              <p className="text-xl font-medium text-stone-300">Atelier Silhouette Studio</p>
              <p className="text-stone-500 mt-2">Wallets • Belts • Leather Bags</p>
            </div>
          </div>
        </section>

        {/* DAM521 Coursework Implementation Review Card */}
        <section className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto bg-blue-50 border border-blue-200 rounded-xl p-6 text-blue-900">
            <h4 className="font-bold mb-2 flex items-center gap-2">
              <Shield className="w-5 h-5 text-blue-600"/> Portfolio System Context (DAM521)
            </h4>
            <p className="text-sm leading-relaxed text-blue-800">
              This frontend structure implements TanStack Router routing tree parameters, managing visual state, path trees, and color mappings matching client specs. It provides the initial landing framework before bridging into your containerized REST API endpoints.
            </p>
          </div>
        </section>

      </main>

      {/* Global Persistent Platform Baseline Footer */}
      <Footer />
      
    </div>
  );
}

// Note: If this file is also where you define your TanStack Route (like in your previous screenshot), 
// you can simply export the component like above, and attach it to your route definition at the top of the file!