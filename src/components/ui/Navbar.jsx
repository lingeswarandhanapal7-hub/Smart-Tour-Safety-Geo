import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Menu, X, Globe, Moon, Sun, Bell, LogOut } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { PulseIndicator } from './Cards';

const NAV_LINKS = [
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'Incidents', href: '/incidents' },
  { label: 'Admin', href: '/admin' },
];

export function NeonNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isAuthenticated, logout, theme, toggleTheme, language, setLanguage } = useStore();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[rgba(15,23,42,0.95)] backdrop-blur-xl border-b border-[rgba(56,189,248,0.15)] shadow-lg shadow-[rgba(56,189,248,0.05)]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <motion.div
                className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#38BDF8] to-[#0284C7] flex items-center justify-center glow-pulse"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <Shield size={20} className="text-white" />
              </motion.div>
              <div>
                <span className="text-white font-bold text-base">SafeTrack</span>
                <span className="text-[#38BDF8] text-xs ml-1 font-medium">AI</span>
              </div>
            </Link>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-2">
              {isAuthenticated
                ? NAV_LINKS.map((link) => (
                    <Link key={link.href} to={link.href}>
                      <motion.span
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer ${
                          location.pathname === link.href
                            ? 'text-[#38BDF8] bg-[rgba(56,189,248,0.1)]'
                            : 'text-[#94A3B8] hover:text-[#E2E8F0] hover:bg-[rgba(255,255,255,0.05)]'
                        }`}
                        whileHover={{ y: -1 }}
                      >
                        {link.label}
                      </motion.span>
                    </Link>
                  ))
                : null}
            </div>

            {/* Right Actions */}
            <div className="hidden md:flex items-center gap-3">
              {/* Language */}
              <button
                onClick={() => setLanguage(language === 'EN' ? 'TH' : 'EN')}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[#94A3B8] hover:text-[#38BDF8] transition-colors text-sm"
              >
                <Globe size={16} />
                <span>{language}</span>
              </button>

              {/* Theme toggle */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={toggleTheme}
                className="w-9 h-9 rounded-lg flex items-center justify-center text-[#94A3B8] hover:text-[#38BDF8] hover:bg-[rgba(56,189,248,0.1)] transition-all"
              >
                {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              </motion.button>

              {isAuthenticated ? (
                <>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-[#94A3B8] hover:text-[#38BDF8] hover:bg-[rgba(56,189,248,0.1)] transition-all relative"
                  >
                    <Bell size={18} />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#EF4444] rounded-full" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    onClick={handleLogout}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[rgba(239,68,68,0.3)] text-[#EF4444] text-sm hover:bg-[rgba(239,68,68,0.1)] transition-all"
                  >
                    <LogOut size={15} /> Logout
                  </motion.button>
                </>
              ) : (
                <>
                  <Link to="/login">
                    <motion.button
                      whileHover={{ scale: 1.04 }}
                      className="px-4 py-2 rounded-lg text-sm text-[#E2E8F0] hover:text-[#38BDF8] transition-colors"
                    >
                      Login
                    </motion.button>
                  </Link>
                  <Link to="/register">
                    <motion.button
                      whileHover={{ scale: 1.04, y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      className="btn-primary px-5 py-2 rounded-xl text-sm"
                    >
                      Get Started
                    </motion.button>
                  </Link>
                </>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden text-[#94A3B8] hover:text-[#38BDF8] transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-16 left-0 right-0 z-40 glass border-b border-[rgba(56,189,248,0.15)] md:hidden"
          >
            <div className="px-4 py-4 space-y-2">
              {isAuthenticated
                ? NAV_LINKS.map((link) => (
                    <Link
                      key={link.href}
                      to={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="block px-4 py-2.5 rounded-lg text-[#94A3B8] hover:text-[#E2E8F0] hover:bg-[rgba(255,255,255,0.05)] transition-all"
                    >
                      {link.label}
                    </Link>
                  ))
                : null}
              {!isAuthenticated && (
                <div className="flex gap-3 pt-2">
                  <Link to="/login" onClick={() => setMenuOpen(false)} className="flex-1 text-center px-4 py-2.5 rounded-lg border border-[rgba(56,189,248,0.3)] text-[#38BDF8] text-sm">Login</Link>
                  <Link to="/register" onClick={() => setMenuOpen(false)} className="flex-1 text-center btn-primary px-4 py-2.5 rounded-xl text-sm">Register</Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
