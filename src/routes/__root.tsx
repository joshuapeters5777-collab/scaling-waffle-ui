import { createRootRoute, Outlet } from '@tanstack/react-router';
import Navbar from '../features/Layout/navbar';
import Footer from '../features/Layout/footer';

// Initialize the global root configuration route structure targeting our master layout frame
export const Route = createRootRoute({
  component: RootComponent,
});

export function RootComponent({ children }: { children?: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#F8F7F4] text-[#4A4A4A] flex flex-col selection:bg-[#EAE4D5] selection:text-[#1E1E1E]">
      
      {/* 1. Global Shared Layout Header Layer */}
      <Navbar />

      {/* 2. Dynamic View Window Slot */}
      {/* TanStack Router dynamically mounts active child route components right here */}
      <main className="flex-grow w-full pt-24 pb-16">
        {children ?? <Outlet />}
      </main>

      {/* 3. Global Shared Layout Footer Layer */}
      <Footer />

      {/* 4. Automated Troubleshooting Dashboard panel */}
      {/* Devtools overlay renders in development mode and strips out automatically during development engine builds */}
    </div>
  );
}