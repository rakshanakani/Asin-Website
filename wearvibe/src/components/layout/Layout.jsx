/**
 * WearVibe — Layout Wrapper
 * Wraps all pages with AnimatedBackground, Header, Footer, MobileNav, and scroll-to-top.
 */
import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import MobileNav from './MobileNav';
import AnimatedBackground from '../ui/AnimatedBackground';

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <div className="relative flex flex-col min-h-screen">
      <AnimatedBackground />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <MobileNav />
    </div>
  );
}
