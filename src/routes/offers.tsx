import { createRoute, Link } from '@tanstack/react-router';
import { ArrowLeft } from 'lucide-react';
import { Route as RootRoute } from './__root';

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: '/offers',
  component: OffersPage,
});

function OffersPage() {
  return (
    <div className="min-h-screen bg-brand-cream text-brand-dark px-6 py-12 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-5xl rounded-[2rem] border border-brand-sand/60 bg-white p-8 shadow-2xl">
        <div className="flex items-center justify-between gap-4 pb-6 border-b border-brand-sand/30">
          <div>
            <p className="text-[10px] uppercase tracking-[0.35em] text-brand-charcoal/50">Available offers</p>
            <h1 className="mt-3 text-3xl font-semibold uppercase tracking-tight text-brand-dark">Available offers</h1>
          </div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-brand-dark px-4 py-3 text-[10px] uppercase tracking-[0.35em] font-semibold text-brand-dark transition hover:bg-brand-sand/20"
          >
            <ArrowLeft size={14} /> Back home
          </Link>
        </div>

        <div className="mt-8 space-y-8">
          <section className="rounded-3xl border border-emerald-100 bg-emerald-50/80 p-6 shadow-sm">
            <h2 className="text-xl font-semibold uppercase tracking-[0.15em] text-emerald-900">Service guarantee</h2>
            <p className="mt-4 text-sm leading-relaxed text-brand-dark/85">
              We want you to feel confident when you shop. These offers are designed to make every order smoother, more affordable, and easier to manage.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-brand-dark/85 list-disc list-inside">
              <li>Free standard shipping on eligible orders.</li>
              <li>Free Click &amp; Collect on all orders.</li>
              <li>Get a R20 credit for qualifying late deliveries.</li>
              <li>Free shipping is usually available for orders over R650 from a single seller.</li>
              <li>Minimum order: R200.</li>
            </ul>
          </section>

          <section className="rounded-3xl border border-emerald-100 bg-emerald-50/80 p-6 shadow-sm">
            <h2 className="text-xl font-semibold uppercase tracking-[0.15em] text-emerald-900">VAT & duties included</h2>
            <p className="mt-4 text-sm leading-relaxed text-brand-dark/85">
              Import VAT and duties for shipments to South Africa are included in the payment price when applicable, so no additional customs charges are required separately. Enjoy faster and more convenient delivery.
            </p>
          </section>

          <section className="rounded-3xl border border-emerald-100 bg-emerald-50/80 p-6 shadow-sm">
            <h2 className="text-xl font-semibold uppercase tracking-[0.15em] text-emerald-900">Price adjustment</h2>
            <p className="mt-4 text-sm leading-relaxed text-brand-dark/85">
              Items purchased from us are eligible for price adjustment if the selling price decreases within 30 days. You can request a refund for the difference under the order details section.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-brand-dark/85">
              Certain promotional or sold-out items may not qualify. Shipping fees and other exclusions may apply, and we reserve the right to review each request carefully.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
