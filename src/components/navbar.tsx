import React from "react";
import { Link } from "@tanstack/react-router";
import { ShoppingBag } from "lucide-react";

export function Navbar() {
  // Fixed route mappings to match standard type-safe TanStack Router configurations
  const nav = [
    { to: "/", label: "Home" },
    { to: "/products", label: "Collection" },
    { to: "/cart", label: "Cart" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--brand-border)] bg-[var(--brand-bg)]/85 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-12">
        
        {/* Brand Header Identity */}
        <Link 
          to="/" 
          className="font-serif text-2xl tracking-[0.18em] text-[var(--brand-ink)]"
        >
          SCALING&nbsp;WAFFLES
        </Link>

        {/* Center Inline Navigation Block */}
        <nav className="hidden items-center gap-10 md:flex">
          {nav.map((n, i) => (
            <Link
              key={i}
              to={n.to}
              // Base links are configured with explicit styles
              className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--brand-ink)] hover:text-[var(--brand-mute)] transition-colors"
              // activeProps appends or modifies the styling state dynamically when matching the active route path
              activeProps={{ 
                className: "text-[var(--brand-mute)] font-bold" 
              }}
              // ensures home link doesn't stay highlighted on sub-routes
              activeOptions={{ exact: n.to === '/' }} 
            >
              {n.label}
            </Link>
          ))}
        </nav>

        {/* Right Sided Shopping Bag Anchor Link */}
        <Link
          to="/cart"
          className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--brand-ink)] hover:text-[var(--brand-mute)] transition-colors"
          activeProps={{ 
            className: "text-[var(--brand-mute)]" 
          }}
        >
          <ShoppingBag className="h-4 w-4" strokeWidth={1.25} />
          <span>Cart</span>
        </Link>
      </div>
    </header>
  );
}

export default Navbar;