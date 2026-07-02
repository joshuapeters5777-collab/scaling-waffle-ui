// Using plain anchors here (no router) for a lightweight dev preview; replace with router `Link` when router is initialized.

export function Navbar() {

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
        {/* Navbar links hidden in checkout flow */}

        {/* Removed collection and cart links per request */}
      </div>
    </header>
  );
}

export default Navbar;