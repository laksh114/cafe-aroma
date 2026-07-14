import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShoppingCart, Heart, Star, Coffee } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Menu = () => {
  const { addToCart } = useCart();
  const { user, toggleFavorite, API_URL } = useAuth();
  
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [addedItem, setAddedItem] = useState(null);

  const categories = [
    'All', 'Coffee', 'Tea', 'Cold Beverages', 'Shakes', 
    'Sandwiches', 'Burgers', 'Pizza', 'Pasta', 'Desserts', 'Cakes'
  ];

  useEffect(() => {
    const fetchMenu = async () => {
      setLoading(true);
      try {
        const catQuery = activeCategory !== 'All' ? `category=${encodeURIComponent(activeCategory)}` : '';
        const searchQueryStr = searchQuery ? `search=${encodeURIComponent(searchQuery)}` : '';
        const combined = [catQuery, searchQueryStr].filter(Boolean).join('&');
        
        const res = await fetch(`${API_URL}/menu?${combined}`);
        if (res.ok) {
          const data = await res.json();
          setItems(data);
        }
      } catch (err) {
        console.error('Error fetching menu items:', err);
      } finally {
        setLoading(false);
      }
    };

    const delayDebounce = setTimeout(() => {
      fetchMenu();
    }, 300);

    return () => clearTimeout(delayDebounce);
  }, [activeCategory, searchQuery, API_URL]);

  const handleAddToCart = (item) => {
    addToCart(item, 1);
    setAddedItem(item._id);
    setTimeout(() => {
      setAddedItem(null);
    }, 1200);
  };

  const handleToggleFavorite = async (itemId) => {
    if (!user) {
      alert('Please sign in to add items to your favorites.');
      return;
    }
    await toggleFavorite(itemId);
  };

  const isFavorite = (itemId) => {
    return user && user.favorites && user.favorites.includes(itemId);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 pt-8 space-y-12">
      
      {/* HEADER */}
      <section className="text-center max-w-xl mx-auto space-y-3">
        <span className="text-xs text-coffee-gold font-bold tracking-widest uppercase">Our Offerings</span>
        <h1 className="font-heading text-4xl font-black text-coffee-dark dark:text-coffee-cream">Cafe Aroma Menu</h1>
        <div className="h-1 w-16 bg-coffee-gold mx-auto rounded-full" />
        <p className="text-sm text-gray-500 dark:text-coffee-cream/75">
          Fresh ingredients, roasted specialty coffee, and culinary creations. Filter by category or search below.
        </p>
      </section>

      {/* SEARCH & FILTERS */}
      <section className="space-y-6">
        {/* Search Bar */}
        <div className="max-w-md mx-auto relative shadow-sm rounded-2xl overflow-hidden border border-coffee-brown/10 dark:border-coffee-brown/20 bg-white dark:bg-coffee-darkcard">
          <Search className="w-5 h-5 text-gray-400 absolute left-4 top-3.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search coffee, burgers, pastas..."
            className="w-full bg-transparent pl-12 pr-4 py-3.5 text-sm outline-none text-coffee-dark dark:text-coffee-cream focus:ring-1 focus:ring-coffee-gold"
          />
        </div>

        {/* Categories Carousel */}
        <div className="flex overflow-x-auto py-2 px-1 justify-start md:justify-center items-center space-x-2.5 no-scrollbar scroll-smooth">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold tracking-wide transition-all shrink-0 border duration-200 ${
                activeCategory === cat
                  ? 'bg-coffee-dark border-coffee-dark text-coffee-gold dark:bg-coffee-gold dark:border-coffee-gold dark:text-coffee-dark shadow-md'
                  : 'bg-white border-coffee-brown/10 text-coffee-dark/80 dark:bg-coffee-darkcard dark:border-coffee-brown/20 dark:text-coffee-cream/80 hover:border-coffee-gold/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* MENU ITEMS GRID */}
      <section className="relative min-h-[300px]">
        {loading ? (
          // Skeleton loader
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-coffee-card dark:bg-coffee-darkcard rounded-3xl h-96 animate-pulse border border-coffee-brown/5" />
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className="text-center py-20 space-y-4">
            <Coffee className="w-12 h-12 text-coffee-brown/30 mx-auto" />
            <h3 className="font-heading text-lg font-bold text-coffee-dark dark:text-coffee-cream">No Items Found</h3>
            <p className="text-sm text-gray-400">Try checking another category or refining your search words.</p>
          </div>
        ) : (
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {items.map((item) => (
                <motion.div
                  layout
                  key={item._id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className={`bg-coffee-card dark:bg-coffee-darkcard border rounded-3xl overflow-hidden shadow-sm group hover:shadow-lg transition-all duration-300 relative ${
                    item.isAvailable ? 'border-coffee-brown/10 dark:border-coffee-brown/20' : 'opacity-65 border-stone-200'
                  }`}
                >
                  {/* Item Image */}
                  <div className="h-48 overflow-hidden relative bg-stone-200">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Favorite Button */}
                    <button
                      onClick={() => handleToggleFavorite(item._id)}
                      className="absolute top-3 right-3 bg-white/80 dark:bg-black/60 p-2 rounded-full shadow-sm hover:scale-110 transition-transform duration-200"
                      aria-label="Add to favorites"
                    >
                      <Heart 
                        className={`w-4 h-4 transition-colors duration-200 ${
                          isFavorite(item._id) 
                            ? 'text-red-500 fill-red-500' 
                            : 'text-gray-500 dark:text-gray-400 hover:text-red-500'
                        }`} 
                      />
                    </button>
                    
                    {/* Category Label */}
                    <span className="absolute bottom-3 left-3 bg-coffee-dark/80 text-coffee-cream text-[10px] tracking-wider uppercase font-extrabold px-2.5 py-1 rounded-lg border border-coffee-gold/20">
                      {item.category}
                    </span>
                  </div>

                  {/* Item Content */}
                  <div className="p-5 space-y-3">
                    <div className="flex justify-between items-start">
                      <h3 className="font-heading font-extrabold text-base text-coffee-dark dark:text-coffee-cream tracking-wide group-hover:text-coffee-gold transition-colors line-clamp-1">
                        {item.name}
                      </h3>
                      <span className="font-bold text-coffee-dark dark:text-coffee-cream text-sm shrink-0 ml-2">
                        ₹{item.price}
                      </span>
                    </div>

                    <p className="text-xs text-gray-500 dark:text-coffee-cream/60 leading-relaxed line-clamp-2 h-8">
                      {item.description}
                    </p>

                    <div className="flex items-center space-x-1 text-coffee-gold text-xs">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span className="font-bold">{item.rating?.toFixed(1) || '5.0'}</span>
                      <span className="text-gray-400">({item.reviewsCount || 0})</span>
                    </div>

                    {/* Action Button */}
                    <div className="pt-2">
                      {item.isAvailable ? (
                        <button
                          onClick={() => handleAddToCart(item)}
                          className={`w-full py-2.5 rounded-xl text-xs font-bold tracking-wider transition-all duration-300 flex items-center justify-center space-x-2 border border-coffee-gold/10 ${
                            addedItem === item._id
                              ? 'bg-green-600 text-white border-green-600'
                              : 'bg-coffee-dark text-coffee-gold hover:bg-coffee-brown hover:text-white dark:bg-transparent dark:hover:bg-coffee-gold dark:hover:text-coffee-dark dark:border-coffee-gold'
                          }`}
                        >
                          <ShoppingCart className="w-3.5 h-3.5" />
                          <span>{addedItem === item._id ? 'Added!' : 'Add To Cart'}</span>
                        </button>
                      ) : (
                        <button
                          disabled
                          className="w-full py-2.5 bg-stone-100 border border-stone-200 text-gray-400 rounded-xl text-xs font-semibold cursor-not-allowed text-center"
                        >
                          Sold Out
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </section>

    </div>
  );
};

export default Menu;
