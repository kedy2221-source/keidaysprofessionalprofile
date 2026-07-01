import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Pencil } from 'lucide-react';
const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isPortfolioOpen, setIsPortfolioOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsPortfolioOpen(false);
  }, [location]);

  const isAdmin = location.pathname === '/admin';

  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const navLinks = [
    { label: 'Home', action: () => scrollTo('#home') },
    { label: 'About', action: () => scrollTo('#about') },
    { label: 'Experience', action: () => scrollTo('#experience') },
    { label: 'Education', action: () => scrollTo('#education') },
    { label: 'Research', action: () => scrollTo('#research') },
    {
      label: 'Portfolio',
      dropdown: [
        { label: 'Academic Work', action: () => scrollTo('#research') },
        { label: 'Kimi K AI Projects', action: () => scrollTo('#kimi-portfolio') },
        { label: 'UX & Digital', action: () => scrollTo('#skills') },
      ]
    },
    { label: 'Contact', action: () => scrollTo('#contact') },
  ];

  if (isAdmin) return null;

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        isScrolled ? 'bg-adf-black/95 backdrop-blur-xl border-b border-white/10' : 'bg-transparent'
      }`}>
        <div className="w-full px-6 md:px-12 lg:px-20">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-lg bg-adf-gold flex items-center justify-center">
                <span className="text-adf-black font-bold text-lg font-display">KA</span>
              </div>
              <div className="hidden sm:block">
                <span className="font-display font-bold text-lg tracking-tight block leading-tight group-hover:text-adf-gold transition-colors">
                  Keiday Ali
                </span>
                <span className="text-xs text-adf-gray tracking-wider font-body">
                  Researcher & Communication Professional
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <div key={link.label} className="relative">
                  {link.dropdown ? (
                    <div className="relative" onMouseEnter={() => setIsPortfolioOpen(true)} onMouseLeave={() => setIsPortfolioOpen(false)}>
                      <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-white/70 hover:text-white transition-colors">
                        {link.label}
                        <ChevronDown className={`w-4 h-4 transition-transform ${isPortfolioOpen ? 'rotate-180' : ''}`} />
                      </button>
                      <div className={`absolute top-full left-0 w-56 pt-2 transition-all duration-300 ${
                        isPortfolioOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
                      }`}>
                        <div className="bg-adf-black/95 backdrop-blur-xl border border-white/10 rounded-xl overflow-hidden shadow-adf-lg">
                          {link.dropdown.map((item) => (
                            <button key={item.label} onClick={item.action}
                              className="block w-full text-left px-4 py-3 text-sm text-white/70 hover:bg-white/5 hover:text-white transition-colors font-body">
                              {item.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <button onClick={link.action}
                      className="px-4 py-2 text-sm font-medium text-white/70 hover:text-white transition-colors font-body">
                      {link.label}
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Right Side */}
            <div className="flex items-center gap-3">
              <a href="#/admin" className="hidden lg:flex items-center gap-1.5 px-3 py-2 text-xs text-white/40 hover:text-adf-gold transition-colors font-body border border-white/10 hover:border-adf-gold/30 rounded-lg">
                <Pencil className="w-3 h-3" /> Edit
              </a>
              <a href="#contact" className="hidden lg:block px-5 py-2 bg-adf-gold text-adf-black font-semibold text-sm rounded-lg hover:bg-adf-gold-light transition-colors font-body">
                Get in Touch
              </a>
              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 hover:bg-white/5 rounded-lg transition-colors" aria-label="Toggle menu">
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 z-[99] bg-adf-black transition-transform duration-500 lg:hidden ${
        isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
      }`} style={{ top: '80px' }}>
        <div className="flex flex-col p-6 gap-2 overflow-auto h-full pb-20">
          {navLinks.map((link) => (
            <div key={link.label}>
              {link.dropdown ? (
                <>
                  <div className="px-4 py-3 text-lg font-medium text-white/50 font-body">{link.label}</div>
                  {link.dropdown.map((item) => (
                    <button key={item.label} onClick={() => { item.action(); setIsMobileMenuOpen(false); }}
                      className="block w-full text-left px-8 py-3 text-lg text-white/70 hover:text-white font-body">
                      {item.label}
                    </button>
                  ))}
                </>
              ) : (
                <button onClick={() => { link.action?.(); setIsMobileMenuOpen(false); }}
                  className="block w-full text-left px-4 py-3 text-lg font-medium text-white hover:text-adf-gold font-body">
                  {link.label}
                </button>
              )}
            </div>
          ))}
          <div className="mt-4 pt-4 border-t border-white/10 space-y-3">
            <a href="#/admin" onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-2 px-4 py-3 text-lg text-white/70 hover:text-adf-gold font-body">
              <Pencil className="w-4 h-4" /> Edit Content
            </a>
            <a href="#contact" onClick={() => setIsMobileMenuOpen(false)}
              className="block w-full px-6 py-4 bg-adf-gold text-adf-black font-semibold text-center rounded-lg font-body">
              Get in Touch
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navigation;
