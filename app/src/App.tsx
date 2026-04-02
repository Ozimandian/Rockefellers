import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import StarfieldIntro from './components/StarfieldIntro';
import Navbar from './components/Navbar';
import AuthModal from './components/AuthModal';
import Home from './pages/Home';
import Courses from './pages/Courses';
import Terms from './pages/Terms';
import Tips from './pages/Tips';
import Achievements from './pages/Achievements';
import AdminPanel from './pages/AdminPanel';
import { useAuthStore } from './store/authStore';
import { useAdminStore } from './store/adminStore';

function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [currentPage, setCurrentPage] = useState('home');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  useAuthStore();
  const { isAdmin, logout: adminLogout } = useAdminStore();

  // Check if user has already seen intro
  useEffect(() => {
    const hasSeenIntro = sessionStorage.getItem('hasSeenIntro');
    if (hasSeenIntro) {
      setShowIntro(false);
    }
  }, []);

  const handleEnter = () => {
    sessionStorage.setItem('hasSeenIntro', 'true');
    setShowIntro(false);
  };

  const handleAdminLogin = () => {
    setCurrentPage('admin');
  };

  const handleAdminLogout = () => {
    adminLogout();
    setCurrentPage('home');
  };

  const renderPage = () => {
    // If admin is logged in, show admin panel
    if (isAdmin) {
      return <AdminPanel onLogout={handleAdminLogout} />;
    }

    switch (currentPage) {
      case 'home':
        return <Home onPageChange={setCurrentPage} />;
      case 'courses':
        return <Courses />;
      case 'terms':
        return <Terms />;
      case 'tips':
        return <Tips />;
      case 'achievements':
        return <Achievements onPageChange={setCurrentPage} />;
      default:
        return <Home onPageChange={setCurrentPage} />;
    }
  };

  // If admin is logged in, don't show navbar
  if (isAdmin) {
    return (
      <div className="min-h-screen bg-black text-white">
        <div className="scanlines" />
        <AnimatePresence>
          {!showIntro && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              {renderPage()}
            </motion.div>
          )}
        </AnimatePresence>
        <AnimatePresence>
          {showIntro && (
            <motion.div
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <StarfieldIntro onEnter={handleEnter} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Scanlines overlay */}
      <div className="scanlines" />

      {/* Intro Screen */}
      <AnimatePresence>
        {showIntro && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <StarfieldIntro onEnter={handleEnter} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main App */}
      <AnimatePresence>
        {!showIntro && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {/* Navbar */}
            <Navbar
              onAuthClick={() => setIsAuthModalOpen(true)}
              currentPage={currentPage}
              onPageChange={setCurrentPage}
            />

            {/* Page Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPage}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                {renderPage()}
              </motion.div>
            </AnimatePresence>

            {/* Auth Modal */}
            <AuthModal
              isOpen={isAuthModalOpen}
              onClose={() => setIsAuthModalOpen(false)}
              onAdminLogin={handleAdminLogin}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
