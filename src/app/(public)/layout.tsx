import Navbar from '@/components/public/Navbar';
import Footer from '@/components/public/Footer';
import { Toaster } from '@/components/ui/sonner';

/**
 * Public layout — wraps all public-facing pages with
 * the sticky Navbar and the branded Footer.
 */
export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      {/* pt-[65px] accounts for the fixed navbar height (1px accent + 64px nav) */}
      <main className="flex-1 pt-[65px]">{children}</main>
      <Footer />
      <Toaster richColors position="top-right" />
    </div>
  );
}
