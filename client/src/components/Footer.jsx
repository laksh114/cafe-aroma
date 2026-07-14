import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Coffee, Mail, Phone, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubsubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubsubscribed(true);
    setEmail('');
    setTimeout(() => {
      setSubsubscribed(false);
    }, 4000);
  };

  return (
    <footer className="bg-coffee-dark text-white border-t border-coffee-gold/20 pt-16 pb-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        
        {/* About Brand */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <div className="bg-coffee-brown text-coffee-gold p-1.5 rounded-lg border border-coffee-gold/20">
              <Coffee className="w-5 h-5" />
            </div>
            <span className="font-heading text-xl font-bold tracking-wider text-coffee-cream">
              Cafe <span className="text-coffee-gold">Aroma</span>
            </span>
          </div>
          <p className="text-sm text-coffee-cream/75 leading-relaxed">
            Brewing happiness in every cup. Indulge in our freshly roasted beans, artisanal bakes, and warm community vibes.
          </p>
          <div className="flex space-x-3.5 pt-2">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="bg-coffee-brown/40 p-2 rounded-xl text-coffee-cream hover:bg-coffee-gold hover:text-coffee-dark transition-all duration-300">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="bg-coffee-brown/40 p-2 rounded-xl text-coffee-cream hover:bg-coffee-gold hover:text-coffee-dark transition-all duration-300">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="bg-coffee-brown/40 p-2 rounded-xl text-coffee-cream hover:bg-coffee-gold hover:text-coffee-dark transition-all duration-300">
              <Twitter className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-4">
          <h4 className="font-heading text-lg font-bold text-coffee-gold tracking-wide">Quick Navigation</h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link to="/menu" className="text-coffee-cream/80 hover:text-coffee-gold transition-colors">Our Menu</Link>
            </li>
            <li>
              <Link to="/about" className="text-coffee-cream/80 hover:text-coffee-gold transition-colors">Our Story</Link>
            </li>
            <li>
              <Link to="/gallery" className="text-coffee-cream/80 hover:text-coffee-gold transition-colors">Gallery</Link>
            </li>
            <li>
              <Link to="/reviews" className="text-coffee-cream/80 hover:text-coffee-gold transition-colors">Customer Reviews</Link>
            </li>
            <li>
              <Link to="/reservation" className="text-coffee-cream/80 hover:text-coffee-gold transition-colors">Table Reservation</Link>
            </li>
          </ul>
        </div>

        {/* Contact info & Opening hours */}
        <div className="space-y-4">
          <h4 className="font-heading text-lg font-bold text-coffee-gold tracking-wide">Lounge Details</h4>
          <ul className="space-y-3 text-sm text-coffee-cream/80">
            <li className="flex items-center space-x-2.5">
              <MapPin className="w-4 h-4 text-coffee-gold shrink-0" />
              <span>123 Coffee Street, Downtown Lounge</span>
            </li>
            <li className="flex items-center space-x-2.5">
              <Phone className="w-4 h-4 text-coffee-gold shrink-0" />
              <span>+1 (234) 567-890</span>
            </li>
            <li className="flex items-center space-x-2.5">
              <Mail className="w-4 h-4 text-coffee-gold shrink-0" />
              <span>hello@cafearoma.com</span>
            </li>
            <li className="border-t border-coffee-brown/30 pt-3 mt-3">
              <span className="block text-xs text-coffee-gold font-bold tracking-wider uppercase mb-1">Opening Hours</span>
              <span>Mon - Sun: 8:00 AM - 11:00 PM</span>
            </li>
          </ul>
        </div>

        {/* Newsletter Subscription */}
        <div className="space-y-4">
          <h4 className="font-heading text-lg font-bold text-coffee-gold tracking-wide">Aroma Newsletter</h4>
          <p className="text-sm text-coffee-cream/75 leading-relaxed">
            Subscribe to get exclusive recipes, discounts, and invitations to coffee tasting events.
          </p>
          <form onSubmit={handleSubscribe} className="space-y-2">
            <div className="flex">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="bg-coffee-brown/30 border border-coffee-brown/50 rounded-l-xl px-4 py-2.5 text-sm w-full outline-none focus:border-coffee-gold text-white placeholder-coffee-cream/40"
              />
              <button
                type="submit"
                className="bg-coffee-gold hover:bg-yellow-600 text-coffee-dark px-4 rounded-r-xl text-sm font-bold transition-colors shrink-0"
              >
                Join
              </button>
            </div>
            {subscribed && (
              <p className="text-xs text-green-400 font-semibold animate-pulse">
                ✓ Thank you for subscribing! Enjoy 10% off using code WELCOME10!
              </p>
            )}
          </form>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-coffee-brown/20 mt-12 pt-8 text-center text-xs text-coffee-cream/50">
        <p>&copy; {new Date().getFullYear()} Cafe Aroma. All rights reserved. Designed for luxurious coffee experiences.</p>
      </div>
    </footer>
  );
};

export default Footer;
