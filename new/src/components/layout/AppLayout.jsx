import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import MobileBottomNav from './MobileBottomNav';
import Footer from '../ui/Footer';
import UsernameUpdateModal from '@/components/streaming/UsernameUpdateModal';

/**
 * AppLayout — wraps all app pages with the glass Navbar, responsive MobileBottomNav,
 * and consistent safe-area padding so fixed bars never occlude page CTAs.
 */
export default function AppLayout() {
  const location = useLocation();
  const isLoginPage = location.pathname === '/login';
  const isStudioFullScreen =
    location.pathname.startsWith('/studio/') || location.pathname === '/studio';

  if (isLoginPage) {
    return (
      <div className="flex flex-col min-h-dvh bg-[var(--bg-canvas)] text-[var(--text-main)]">
        <main className="flex-1 flex flex-col min-h-dvh">
          <Outlet />
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-dvh bg-[var(--bg-canvas)] text-[var(--text-main)]">
      <Navbar />

      {/* Main content — clears fixed Navbar (h-16 sm:h-20) and MobileBottomNav (pb-24 on <lg) */}
      <main className="flex-1 w-full max-w-full min-w-0 overflow-x-clip pt-16 sm:pt-20 pb-24 lg:pb-0">
        <Outlet />
      </main>

      {!isStudioFullScreen && <Footer />}
      {!isStudioFullScreen && <MobileBottomNav />}

      <UsernameUpdateModal />
    </div>
  );
}
