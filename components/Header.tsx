
import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Globe, Heart } from 'lucide-react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle hash scrolling after navigation
  useEffect(() => {
    if (location.hash === '#how-to-help') {
      const element = document.getElementById('how-to-help');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'The Problem', path: '/problem' },
    { name: 'Impacts', path: '/impacts' },
    { name: 'Solutions', path: '/solutions' },
    { name: 'Take Action', path: '/action' },
    { name: 'Sources', path: '/sources' },
  ];

  const handleDonateClick = (e: React.MouseEvent) => {
    if (location.pathname === '/action') {
      e.preventDefault();
      document.getElementById('how-to-help')?.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white border-b border-gray-100 ${
        isScrolled ? 'shadow-md py-2' : 'shadow-sm py-4'
      }`}
    >
      <div className="container mx-auto px-4 xl:px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2 group shrink-0">
          <Globe className="w-7 h-7 md:w-8 md:h-8 text-nature-green group-hover:rotate-12 transition-transform duration-300" />
          <span className="text-lg md:text-xl font-bold serif uppercase tracking-widest text-nature-green whitespace-nowrap">
            Clean India
          </span>
        </Link>

        {/* Desktop Nav - Optimized for all pages */}
        <nav className="hidden lg:flex items-center xl:space-x-6 space-x-4">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-xs xl:text-sm font-black tracking-widest uppercase transition-all hover:text-nature-green relative py-2 ${
                location.pathname === link.path ? 'text-nature-green' : 'text-gray-700'
              }`}
            >
              {link.name}
              {location.pathname === link.path && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-nature-green rounded-full"></span>
              )}
            </Link>
          ))}
          <Link
            to="/action#how-to-help"
            onClick={handleDonateClick}
            className="bg-nature-green text-white px-6 py-3 rounded-full text-xs font-black hover:bg-teal-700 transition-all transform hover:scale-110 shadow-lg active:scale-95 uppercase tracking-[0.15em] ml-4 flex items-center space-x-2 animate-pulse hover:animate-none"
          >
            <Heart className="w-3.5 h-3.5 fill-current" />
            <span>DONATE NOW</span>
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden p-2 text-nature-green"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white absolute top-full left-0 right-0 border-t shadow-2xl animate-fade-in max-h-[90vh] overflow-y-auto">
          <nav className="flex flex-col p-6 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-base font-bold uppercase tracking-wider py-3 px-4 rounded-lg transition-colors ${
                  location.pathname === link.path ? 'bg-nature-green/10 text-nature-green' : 'text-gray-800 hover:bg-gray-50'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4">
              <Link
                to="/action#how-to-help"
                onClick={handleDonateClick}
                className="bg-nature-green text-white text-center py-4 rounded-xl font-black text-lg shadow-lg block uppercase tracking-widest flex items-center justify-center space-x-2"
              >
                <Heart className="w-5 h-5 fill-current" />
                <span>DONATE NOW</span>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
