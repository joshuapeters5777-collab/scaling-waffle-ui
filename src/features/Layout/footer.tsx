import React from "react";
// Using simple anchor links for dev preview; replace with router Link later.

export const Footer: React.FC = () => {
  return (
    <footer className="mt-32 border-t border-[var(--brand-border)] bg-[var(--brand-bg)]">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-12">
        <div className="grid gap-12 md:grid-cols-4">
          
          {/* Brand Signature & Concept Description */}
          <div className="md:col-span-2">
            <h3 className="font-serif text-2xl tracking-[0.15em] text-[var(--brand-ink)] uppercase">
              SCALING WAFFLES
            </h3>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-[var(--brand-mute)] font-light tracking-wide uppercase">
              Meticulously precision-stitched accessories engineered out of full-grain leather hides. Designed to elevate daily carry requirements with a timeless aesthetic signature.
            </p>
          </div>

          {/* Site Directory Links */}
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[var(--brand-ink)]">
              Explore
            </p>
            <ul className="mt-5 space-y-3 text-xs tracking-wider uppercase font-light text-[var(--brand-mute)]">
              <li>
                <a href="/" className="hover:text-[var(--brand-ink)] transition-colors duration-300">
                  Home
                </a>
              </li>
              <li>
                <a href="/products" className="hover:text-[var(--brand-ink)] transition-colors duration-300">
                  Collection
                </a>
              </li>
              <li>
                <a href="/cart" className="hover:text-[var(--brand-ink)] transition-colors duration-300">
                  Cart
                </a>
              </li>
            </ul>
          </div>

          {/* Atelier Contact Details */}
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[var(--brand-ink)]">
              Atelier
            </p>
            <ul className="mt-5 space-y-3 text-xs tracking-wider uppercase font-light text-[var(--brand-mute)]">
              <li>14 Maison Lane</li>
              <li>Brussels, BE</li>
              <li>hello@scalingwaffles.co</li>
            </ul>
          </div>
        </div>

        {/* Baseline Copyright & Academic Metadata Strip */}
        <div className="mt-16 flex flex-col items-start justify-between gap-3 border-t border-[var(--brand-border)] pt-6 text-[9px] uppercase tracking-[0.25em] text-[var(--brand-mute)] md:flex-row md:items-center">
          <span className="font-light">
            © {new Date().getFullYear()} Scaling Waffles — All rights reserved.
          </span>
          <span className="font-mono font-semibold text-[var(--brand-ink)]">
            DAM521 Verified System
          </span>
        </div>
        
      </div>
    </footer>
  );
};

export default Footer;