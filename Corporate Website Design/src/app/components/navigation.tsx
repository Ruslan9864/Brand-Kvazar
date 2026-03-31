import { motion, useScroll, useTransform } from 'motion/react';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const backgroundColor = useTransform(
    scrollY,
    [0, 100],
    ['rgba(10, 10, 15, 0)', 'rgba(10, 10, 15, 0.95)']
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Method', href: '#method' },
    { label: 'Products', href: '#products' },
    { label: 'Technical Feed', href: '#feed' },
    { label: 'Contact', href: '#contact' }
  ];

  return (
    <motion.nav
      style={{ backgroundColor }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'border-b border-[var(--grid-line)]' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-8 py-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#"
            className="flex items-center gap-3 group"
            whileHover={{ x: 2 }}
            transition={{ duration: 0.2 }}
          >
            <div className="w-8 h-8 border border-[var(--star-white)] flex items-center justify-center">
              <div className="w-1 h-1 bg-[var(--star-white)]" />
            </div>
            <div>
              <div 
                style={{ 
                  fontSize: '1.25rem',
                  fontWeight: 300,
                  letterSpacing: '0.05em'
                }}
              >
                ASTRA
              </div>
              <div 
                className="opacity-40"
                style={{ fontSize: '9px', letterSpacing: '0.15em' }}
              >
                KVAZAR
              </div>
            </div>
          </motion.a>

          {/* Desktop navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link, index) => (
              <motion.a
                key={index}
                href={link.href}
                className="opacity-60 hover:opacity-100 transition-opacity"
                style={{ 
                  fontSize: '0.9375rem',
                  letterSpacing: '0.02em'
                }}
                whileHover={{ y: -1 }}
                transition={{ duration: 0.2 }}
              >
                {link.label}
              </motion.a>
            ))}

            <motion.a
              href="#contact"
              className="px-6 py-2 border border-[var(--star-white)] hover:bg-[var(--star-white)] hover:text-[var(--space-black)] transition-all duration-300"
              style={{ 
                fontSize: '0.9375rem',
                letterSpacing: '0.02em'
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Start Engagement
            </motion.a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 opacity-60 hover:opacity-100 transition-opacity"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" strokeWidth={1.5} />
            ) : (
              <Menu className="w-6 h-6" strokeWidth={1.5} />
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden pt-6 pb-4 border-t border-[var(--grid-line)] mt-6"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="opacity-60 hover:opacity-100 transition-opacity py-2"
                  style={{ 
                    fontSize: '1rem',
                    letterSpacing: '0.02em'
                  }}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                className="px-6 py-3 border border-[var(--star-white)] text-center hover:bg-[var(--star-white)] hover:text-[var(--space-black)] transition-all duration-300 mt-2"
                style={{ 
                  fontSize: '1rem',
                  letterSpacing: '0.02em'
                }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Start Engagement
              </a>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}
