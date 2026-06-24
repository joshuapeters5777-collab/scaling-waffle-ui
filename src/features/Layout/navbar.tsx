// Using plain anchors here (no router) for a lightweight dev preview; replace with router `Link` when router is initialized.
import { ShoppingBag } from "lucide-react";

export function Navbar() {
  // Fixed route mappings to match standard type-safe TanStack Router configurations
  const nav = [
    { to: "/", label: "Home" },
    { to: "/products", label: "Collection" },
    { to: "/cart", label: "Cart" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--brand-border)] bg-[var(--brand-bg)]/85 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-12">
        
        {/* Brand Header Identity */}
        <a 
          href="/" 
          className="font-serif text-2xl tracking-[0.18em] text-[var(--brand-ink)]"
        >
          SCALING&nbsp;WAFFLES
        </a>

        {/* Center Inline Navigation Block */}
        <nav className="hidden items-center gap-10 md:flex">
          {nav.map((n, i) => (
            <a
              key={i}
              href={n.to}
              className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--brand-ink)] hover:text-[var(--brand-mute)] transition-colors"
            >
              {n.label}
            </a>
          ))}
        </nav>

        {/* Right Sided Shopping Bag Anchor Link */}
        <a
          href="/cart"
          className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--brand-ink)] hover:text-[var(--brand-mute)] transition-colors"
        >
          <ShoppingBag className="h-4 w-4" strokeWidth={1.25} />
          <span>Cart</span>
        </a>
      </div>
    </header>
  );
}

export default Navbar;