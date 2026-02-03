
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Contact', path: '/contact' },
  ];

  // Close menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  // Prevent scrolling when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMenuOpen]);

  return (
    <>
      <header className="flex items-center justify-between border-b border-solid border-white/10 px-4 md:px-10 py-4 sticky top-0 bg-background-dark/80 backdrop-blur-md z-50">
        <Link to="/" className="flex items-center gap-3 md:gap-4 text-white hover:opacity-90 transition-opacity">
          <div className="size-6 text-primary">
            <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <path clipRule="evenodd" d="M24 0.757355L47.2426 24L24 47.2426L0.757355 24L24 0.757355ZM21 35.7574V12.2426L9.24264 24L21 35.7574Z" fill="currentColor" fillRule="evenodd" />
            </svg>
          </div>
          <h2 className="text-white text-lg md:text-xl font-bold leading-tight tracking-[-0.015em]">NxTGen Media</h2>
        </Link>
        
        <div className="flex flex-1 justify-end gap-4 md:gap-8 items-center">
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-9">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  location.pathname === link.path ? 'text-primary' : 'text-white/70'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>
          
          <div className="hidden sm:block">
            <Link to="/contact">
              <button className="flex min-w-[100px] cursor-pointer items-center justify-center rounded-lg h-10 px-5 bg-primary text-white text-sm font-bold transition-all hover:brightness-110 active:scale-95">
                Get Started
              </button>
            </Link>
          </div>

          {/* Hamburger Toggle */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-white hover:bg-white/10 rounded-lg transition-colors z-[60]"
            aria-label="Toggle menu"
          >
            <span className="material-symbols-outlined !text-3xl">
              {isMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </header>

      {/* Mobile Drawer Overlay - Moved outside header context */}
      <div 
        className={`fixed inset-0 bg-black/80 backdrop-blur-sm z-[90] transition-opacity duration-300 lg:hidden ${
          isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsMenuOpen(false)}
      />

      {/* Mobile Sidebar Drawer - Solid Background, high Z-Index */}
      <aside 
        className={`fixed top-0 right-0 h-full w-[280px] bg-background-dark border-l border-white/10 shadow-[-10px_0_30px_rgba(0,0,0,0.5)] z-[100] transform transition-transform duration-300 ease-in-out lg:hidden flex flex-col ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between p-6 border-b border-white/5">
          <span className="text-white font-bold text-lg">Menu</span>
          <button 
            onClick={() => setIsMenuOpen(false)}
            className="p-2 text-white/50 hover:text-white transition-colors"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="flex flex-col h-full pt-4 px-6 pb-8">
          <nav className="flex flex-col gap-1 mb-auto">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`py-4 text-xl font-bold transition-colors border-b border-white/5 last:border-0 ${
                  location.pathname === link.path ? 'text-primary' : 'text-white/70 hover:text-white'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>
          
          <div className="flex flex-col gap-4 mt-8">
            <Link to="/contact">
              <button className="w-full flex items-center justify-center rounded-xl h-14 bg-primary text-white text-base font-bold shadow-lg shadow-primary/20">
                Get Started
              </button>
            </Link>
            <div className="flex flex-col items-center gap-2">
              <p className="text-white/30 text-[10px] uppercase tracking-widest font-bold">Next Gen Digital performance</p>
              <p className="text-white/20 text-xs">© 2024 NxTGen Media</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Navbar;
