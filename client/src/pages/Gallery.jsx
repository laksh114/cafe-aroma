import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Gallery = () => {
  const { API_URL } = useAuth();
  const [activeTab, setActiveTab] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [images, setImages] = useState([
    {
      title: 'Latte Art Masterpiece',
      category: 'Coffee',
      url: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=600',
      desc: 'Our barista pouring a perfect rosetta onto a velvet latte cup.'
    },
    {
      title: 'Espresso Extraction',
      category: 'Coffee',
      url: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&q=80&w=600',
      desc: 'Double shot of Arabica pulling thick golden crema.'
    },
    {
      title: 'Truffle Mushroom Fettuccine',
      category: 'Food',
      url: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&q=80&w=600',
      desc: 'Fresh handmade pasta in wild porcini cream sauce.'
    },
    {
      title: 'Aroma Mahogany Bar',
      category: 'Interior',
      url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=600',
      desc: 'Our signature lounge bar crafted from rich polished mahogany.'
    },
    {
      title: 'Red Velvet Royale Slice',
      category: 'Food',
      url: 'https://images.unsplash.com/photo-1616260887585-1355cd52422a?auto=format&fit=crop&q=80&w=600',
      desc: 'Moist red velvet sponge with smooth cream cheese frosting.'
    },
    {
      title: 'Barista Siphon Workshop',
      category: 'Events',
      url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=600',
      desc: 'Monthly coffee-brewing workshops led by our master baristas.'
    },
    {
      title: 'Cozy Library Lounge',
      category: 'Interior',
      url: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&q=80&w=600',
      desc: 'Soft couches, warm lights, and custom books for remote working.'
    },
    {
      title: 'Acoustic Guitar Night',
      category: 'Events',
      url: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&q=80&w=600',
      desc: 'Weekly live acoustic performance supporting local musicians.'
    }
  ]);

  const categories = ['All', 'Coffee', 'Food', 'Interior', 'Events'];

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const res = await fetch(`${API_URL}/gallery`);
        if (res.ok) {
          const data = await res.json();
          if (data && data.length > 0) {
            setImages(data);
          }
        }
      } catch (err) {
        console.error('Error fetching gallery items:', err);
      }
    };
    fetchGallery();
  }, []);

  const filteredImages = activeTab === 'All' 
    ? images 
    : images.filter(img => img.category === activeTab);

  const handlePrev = (e) => {
    e.stopPropagation();
    setLightboxIndex(prev => (prev === 0 ? filteredImages.length - 1 : prev - 1));
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setLightboxIndex(prev => (prev === filteredImages.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 pt-8 space-y-12">
      
      {/* HEADER */}
      <section className="text-center max-w-xl mx-auto space-y-3">
        <span className="text-xs text-coffee-gold font-bold tracking-widest uppercase">Atmosphere</span>
        <h1 className="font-heading text-4xl font-black text-coffee-dark dark:text-coffee-cream">Photo Gallery</h1>
        <div className="h-1 w-16 bg-coffee-gold mx-auto rounded-full" />
        <p className="text-sm text-gray-500 dark:text-coffee-cream/70">
          Step inside Cafe Aroma. Browse our curated selection of coffee creations, artisanal dishes, cozy interiors, and community events.
        </p>
      </section>

      {/* FILTER TABS */}
      <section className="flex justify-center items-center space-x-2 overflow-x-auto pb-4 no-scrollbar">
        {categories.map(tab => (
          <button
            key={tab}
            onClick={() => {
              setActiveTab(tab);
              setLightboxIndex(null);
            }}
            className={`px-5 py-2.5 rounded-full text-xs font-bold tracking-wide transition-all border duration-200 ${
              activeTab === tab
                ? 'bg-coffee-dark border-coffee-dark text-coffee-gold dark:bg-coffee-gold dark:border-coffee-gold dark:text-coffee-dark shadow-sm'
                : 'bg-white border-coffee-brown/10 text-coffee-dark/80 dark:bg-coffee-darkcard dark:border-coffee-brown/20 dark:text-coffee-cream/80 hover:border-coffee-gold/40'
            }`}
          >
            {tab}
          </button>
        ))}
      </section>

      {/* MASONRY IMAGE GRID */}
      <section className="relative">
        <motion.div 
          layout
          className="masonry-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((img, idx) => {
              // Find index in overall list of this active selection
              return (
                <motion.div
                  layout
                  key={img.title}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setLightboxIndex(idx)}
                  className="relative rounded-2xl overflow-hidden shadow-sm hover:shadow-md cursor-pointer group border border-coffee-brown/10 dark:border-coffee-brown/20 aspect-square"
                >
                  <img
                    src={img.url}
                    alt={img.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-white">
                    <div className="absolute top-4 right-4 bg-coffee-gold text-coffee-dark p-2 rounded-full transform translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 delay-75">
                      <ZoomIn className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] text-coffee-gold font-bold tracking-widest uppercase mb-1">
                      {img.category}
                    </span>
                    <h4 className="font-heading font-bold text-sm tracking-wide line-clamp-1">
                      {img.title}
                    </h4>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* LIGHTBOX SLIDESHOW MODAL */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 lightbox-overlay backdrop-blur-sm"
          >
            {/* Close Button */}
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 text-white/70 hover:text-white bg-white/10 p-2.5 rounded-full hover:scale-105 transition-all"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left Nav */}
            <button
              onClick={handlePrev}
              className="absolute left-4 sm:left-8 text-white/70 hover:text-white bg-white/10 p-3 rounded-full hover:scale-105 transition-all z-10"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Image & details */}
            <motion.div
              initial={{ scale: 0.95, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              onClick={(e) => e.stopPropagation()} // Stop overlay click closing
              className="max-w-3xl w-full flex flex-col justify-center items-center space-y-4"
            >
              <div className="w-full aspect-[4/3] max-h-[60vh] bg-stone-900 rounded-2xl overflow-hidden border border-white/10 shadow-2xl relative">
                <img
                  src={filteredImages[lightboxIndex].url}
                  alt={filteredImages[lightboxIndex].title}
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Title & info box */}
              <div className="text-center text-white max-w-xl space-y-1">
                <span className="text-[10px] text-coffee-gold font-bold tracking-widest uppercase">
                  {filteredImages[lightboxIndex].category}
                </span>
                <h3 className="font-heading text-lg sm:text-xl font-bold tracking-wide">
                  {filteredImages[lightboxIndex].title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                  {filteredImages[lightboxIndex].desc}
                </p>
              </div>
            </motion.div>

            {/* Right Nav */}
            <button
              onClick={handleNext}
              className="absolute right-4 sm:right-8 text-white/70 hover:text-white bg-white/10 p-3 rounded-full hover:scale-105 transition-all z-10"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default Gallery;
