import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PageId } from './data/restaurantData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { OrderModal } from './components/OrderModal';
import { HomePage } from './pages/HomePage';
import { PostersContactPage } from './pages/PostersContactPage';

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const [currentPage, setCurrentPage] = useState<PageId>(() => {
    if (typeof window !== 'undefined' && window.location.hash === '#posters') {
      return 'posters';
    }
    return 'home';
  });
  const [pendingSection, setPendingSection] = useState<string | null>(null);
  const [orderModalOpen, setOrderModalOpen] = useState(false);

  const handleNavigate = useCallback(
    (page: PageId, sectionId?: string) => {
      if (page !== currentPage) {
        setCurrentPage(page);
        setPendingSection(sectionId || 'top');
        window.history.replaceState(null, '', page === 'posters' ? '#posters' : '#home');
      } else {
        if (!sectionId || sectionId === 'top') {
          window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        } else {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
          }
        }
      }
    },
    [currentPage, prefersReducedMotion]
  );

  useEffect(() => {
    if (!pendingSection) return;
    const timeoutId = window.setTimeout(() => {
      if (pendingSection === 'top') {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      } else {
        const el = document.getElementById(pendingSection);
        if (el) {
          el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        }
      }
      setPendingSection(null);
    }, 80);
    return () => window.clearTimeout(timeoutId);
  }, [currentPage, pendingSection, prefersReducedMotion]);

  return (
    <div className="min-h-screen flex flex-col bg-[#080808] text-[#FFF5E1]">
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenOrderModal={() => setOrderModalOpen(true)}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          {currentPage === 'home' ? (
            <motion.div
              key="home"
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <HomePage
                onNavigate={handleNavigate}
                onOpenOrderModal={() => setOrderModalOpen(true)}
              />
            </motion.div>
          ) : (
            <motion.div
              key="posters"
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <PostersContactPage onNavigate={handleNavigate} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer onNavigate={handleNavigate} />

      <OrderModal
        isOpen={orderModalOpen}
        onClose={() => setOrderModalOpen(false)}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
