import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/button';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigationItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/website-services' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#fbfbfd]/80 backdrop-blur-xl border-b border-black/[0.06] shadow-[0_1px_0_rgba(0,0,0,0.04)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="flex items-center justify-between h-16 md:h-[68px]">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center space-x-2.5 group">
              <div className="w-8 h-8 bg-[#1d1d1f] rounded-lg flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                <span className="text-white font-semibold text-sm tracking-tight">SG</span>
              </div>
              <span className="text-lg md:text-xl font-semibold tracking-tight text-[#1d1d1f]">
                Soft Glitch Solutions
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-1">
              {navigationItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    isActive(item.path)
                      ? 'bg-[#1d1d1f] text-white'
                      : 'text-[#1d1d1f]/70 hover:text-[#1d1d1f] hover:bg-black/[0.04]'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          {/* CTA Button - Desktop */}
          <div className="hidden md:block">
            <Link to="/contact">
              <Button
                className="
                  rounded-full bg-[#1d1d1f] hover:bg-black text-white
                  px-5 py-2 text-sm font-medium
                  shadow-[0_2px_8px_rgba(0,0,0,0.08)]
                  transition-all duration-300 hover:shadow-[0_4px_16px_rgba(0,0,0,0.16)]
                "
              >
                Get Started
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="
                inline-flex items-center justify-center p-2 rounded-full
                text-[#1d1d1f] hover:bg-black/[0.04]
                focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#1d1d1f]/20
                transition-colors duration-200
              "
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isOpen && (
        <div className="md:hidden">
          <div className="px-4 pt-2 pb-4 space-y-1 bg-[#fbfbfd]/95 backdrop-blur-xl border-b border-black/[0.06] shadow-[0_8px_24px_rgba(0,0,0,0.04)]">
            {navigationItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-2.5 rounded-full text-base font-medium transition-colors duration-200 ${
                  isActive(item.path)
                    ? 'bg-[#1d1d1f] text-white'
                    : 'text-[#1d1d1f]/70 hover:text-[#1d1d1f] hover:bg-black/[0.04]'
                }`}
              >
                {item.name}
              </Link>
            ))}
            <div className="px-1 pt-2">
              <Link to="/contact" onClick={() => setIsOpen(false)}>
                <Button
                  className="
                    w-full rounded-full bg-[#1d1d1f] hover:bg-black text-white
                    py-2.5 text-sm font-medium
                    shadow-[0_2px_8px_rgba(0,0,0,0.08)]
                  "
                >
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;