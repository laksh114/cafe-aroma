import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Coffee, ShoppingCart, User, Menu, X, Sun, Moon, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = ({ onOpenAuthModal }) => {
  const { user, logout } = useAuth();
  const { cartItems } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('theme') === 'dark' || 
      (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'About', path: '/about' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Reviews', path: '/reviews' },
    { name: 'Contact', path: '/contact' }
  ];

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-40 bg-white/85 dark:bg-[#18100F]/90 backdrop-blur-md border-b border-coffee-brown/10 dark:border-coffee-brown/20 transition-all duration-300 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="bg-coffee-dark dark:bg-coffee-brown text-coffee-gold p-2 rounded-xl relative overflow-visible transition-transform duration-300 group-hover:scale-105 border border-coffee-gold/20">
              <Coffee className="w-6 h-6" />
              {/* Micro-steam decoration */}
              <span className="absolute -top-1 left-4 w-0.5 h-3 bg-coffee-gold/40 rounded-full animate-steam-slow"></span>
              <span className="absolute -top-2 left-5 w-0.5 h-4 bg-orange-200/50 rounded-full animate-steam-medium"></span>
            </div>
            <span className="font-heading text-xl sm:text-2xl font-bold tracking-wider text-coffee-dark dark:text-coffee-cream">
              Cafe <span className="text-coffee-gold">Aroma</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-semibold tracking-wide transition-colors duration-200 hover:text-coffee-gold ${
                  isActive(link.path)
                    ? 'text-coffee-gold border-b-2 border-coffee-gold pb-1'
                    : 'text-coffee-dark/80 dark:text-coffee-cream/80'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/reservation"
              className="bg-coffee-dark text-coffee-cream border border-coffee-gold/30 hover:border-coffee-gold px-4 py-2 rounded-xl text-sm font-bold tracking-wide transition-all duration-300 hover:bg-coffee-brown hover:text-white"
            >
              Book Table
            </Link>
          </div>

          {/* User Controls & Toggle */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Dark/Light mode */}
            <button
              onClick={toggleTheme}
              className="p-2 text-coffee-dark dark:text-coffee-cream hover:bg-stone-100 dark:hover:bg-zinc-800 rounded-xl transition-all duration-200"
              aria-label="Toggle Theme"
            >
              {isDark ? <Sun className="w-5 h-5 text-coffee-gold" /> : <Moon className="w-5 h-5 text-coffee-medium" />}
            </button>

            {/* Shopping Cart */}
            <Link
              to="/cart"
              className="p-2 text-coffee-dark dark:text-coffee-cream hover:bg-stone-100 dark:hover:bg-zinc-800 rounded-xl relative transition-all duration-200"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-coffee-gold text-coffee-dark font-extrabold text-[10px] w-5 h-5 rounded-full flex items-center justify-center animate-pulse shadow-sm">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* User Account / Auth */}
            {user ? (
              <div className="flex items-center space-x-4">
                {user.role === 'admin' ? (
                  <Link
                    to="/admin"
                    className="text-xs bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30 px-3 py-1.5 rounded-lg font-bold hover:bg-amber-500/25 transition-all"
                  >
                    Admin Panel
                  </Link>
                ) : (
                  <Link
                    to="/profile"
                    className="text-xs bg-coffee-brown/10 text-coffee-dark dark:text-coffee-cream border border-coffee-brown/20 px-3 py-1.5 rounded-lg font-bold hover:bg-coffee-brown/20 transition-all"
                  >
                    My Dashboard
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-1 p-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-xl transition-all text-sm font-semibold"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <Link
                to="/otp-login"
                className="flex items-center space-x-1 px-4 py-2 border border-coffee-brown/30 dark:border-coffee-brown/50 text-coffee-dark dark:text-coffee-cream rounded-xl text-sm font-bold hover:bg-stone-100 dark:hover:bg-zinc-800 transition-all duration-200"
              >
                <User className="w-4 h-4" />
                <span>Sign In</span>
              </Link>
            )}
          </div>

          {/* Mobile Buttons */}
          <div className="flex items-center space-x-3 lg:hidden">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-1.5 text-coffee-dark dark:text-coffee-cream rounded-lg transition-colors"
            >
              {isDark ? <Sun className="w-5 h-5 text-coffee-gold" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Cart Icon */}
            <Link to="/cart" className="p-1.5 text-coffee-dark dark:text-coffee-cream relative">
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-coffee-gold text-coffee-dark font-black text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Hamburger Menu Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-1.5 text-coffee-dark dark:text-coffee-cream"
              aria-label="Toggle Navigation Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="lg:hidden border-t border-coffee-brown/10 dark:border-coffee-brown/20 bg-white dark:bg-[#18100F] transition-all duration-300">
          <div className="px-2 pt-2 pb-6 space-y-2 sm:px-3 text-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                  isActive(link.path)
                    ? 'bg-coffee-gold/20 text-coffee-gold'
                    : 'text-coffee-dark hover:bg-stone-50 dark:text-coffee-cream dark:hover:bg-zinc-800/50'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/reservation"
              onClick={() => setIsOpen(false)}
              className="block mx-3 my-2 bg-coffee-dark text-coffee-cream border border-coffee-gold/20 py-2.5 rounded-xl text-base font-bold tracking-wide"
            >
              Book Table
            </Link>

            <div className="border-t border-coffee-brown/10 dark:border-coffee-brown/20 pt-4 mx-3">
              {user ? (
                <div className="space-y-2">
                  <div className="text-sm text-gray-500 mb-2">Logged in as {user.username}</div>
                  {user.role === 'admin' ? (
                    <Link
                      to="/admin"
                      onClick={() => setIsOpen(false)}
                      className="block w-full bg-amber-500/20 text-amber-700 dark:text-amber-400 py-2 rounded-xl text-sm font-bold"
                    >
                      Admin Dashboard
                    </Link>
                  ) : (
                    <Link
                      to="/profile"
                      onClick={() => setIsOpen(false)}
                      className="block w-full bg-coffee-brown/10 text-coffee-dark dark:text-coffee-cream py-2 rounded-xl text-sm font-bold"
                    >
                      My Dashboard
                    </Link>
                  )}
                  <button
                    onClick={handleLogout}
                    className="block w-full bg-red-50 text-red-600 dark:bg-red-950/20 dark:text-red-400 py-2 rounded-xl text-sm font-bold"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <Link
                  to="/otp-login"
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center bg-coffee-cream text-coffee-dark border border-coffee-brown/30 py-2.5 rounded-xl text-base font-bold"
                >
                  Sign In
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
