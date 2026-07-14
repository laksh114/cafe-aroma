import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Coffee, Award, Truck, Compass, ArrowRight, Star, Clock, MapPin, Phone } from 'lucide-react';
import SteamAnimation from '../components/SteamAnimation';

const Home = () => {
  const whyChooseUs = [
    {
      icon: <Coffee className="w-8 h-8 text-coffee-gold" />,
      title: 'Artisanal Roasting',
      desc: 'Our single-origin Arabica beans are hand-roasted in micro-batches to preserve delicate flavor profiles.'
    },
    {
      icon: <Award className="w-8 h-8 text-coffee-gold" />,
      title: 'Certified Baristas',
      desc: 'Our staff are award-winning brewers trained in advanced latte art and exact extraction ratios.'
    },
    {
      icon: <Compass className="w-8 h-8 text-coffee-gold" />,
      title: 'Luxurious Ambiance',
      desc: 'Designed with warm mahogany, soft ambient lighting, and quiet corners perfect for working or relaxing.'
    },
    {
      icon: <Truck className="w-8 h-8 text-coffee-gold" />,
      title: 'Express Delivery',
      desc: 'Craving coffee at home? We deliver freshly brewed cups in temperature-controlled bags within 30 minutes.'
    }
  ];

  const testimonials = [
    {
      name: 'Sophia Loren',
      role: 'Regular Patron',
      comment: "The Caramel Macchiato here is unmatched. It has the perfect balance of espresso bitterness and rich caramel sweetness. Plus, the atmosphere is simply magical.",
      rating: 5
    },
    {
      name: 'Marcus Aurelius',
      role: 'Food Blogger',
      comment: "Aroma Cafe has raised the bar for specialty coffee in the city. Their pour-overs are clean, and the wood-fired Margherita Pizza is a must-try.",
      rating: 5
    }
  ];

  const featuredItems = [
    {
      name: 'Signature Cappuccino',
      price: 240,
      image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&q=80&w=400',
      desc: 'Espresso combined with equal parts steamed milk and deep layers of silky foam, finished with cocoa.'
    },
    {
      name: 'Spicy Paneer Tikka Panini',
      price: 260,
      image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=400',
      desc: 'Marinated cottage cheese cubes grilled with colorful peppers and mozzarella in sourdough.'
    },
    {
      name: 'Red Velvet Royale',
      price: 240,
      image: 'https://images.unsplash.com/photo-1616260887585-1355cd52422a?auto=format&fit=crop&q=80&w=400',
      desc: 'Moist red velvet sponge layered with smooth cream cheese frosting and white chocolate.'
    }
  ];

  return (
    <div className="space-y-24 pb-20">
      
      {/* HERO SECTION */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-coffee-dark">
        {/* Background Image Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-40 transition-transform duration-[10000ms] hover:scale-105"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=1600')" }}
        />
        {/* Color Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-coffee-dark via-transparent to-black/50" />

        {/* Content Container */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-8 flex flex-col items-center">
          {/* Animated Steam Icon */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <SteamAnimation size="medium" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-heading text-4xl sm:text-6xl lg:text-7xl font-black text-coffee-cream leading-tight tracking-wide"
          >
            Brewing Happiness <br />
            <span className="text-coffee-gold glow-gold">In Every Cup</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-base sm:text-xl text-coffee-cream/80 max-w-2xl mx-auto font-light leading-relaxed"
          >
            Freshly roasted specialty coffee, artisan baked goods, and unforgettable moments in our cozy urban sanctuary.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 pt-4"
          >
            <Link
              to="/menu"
              className="bg-coffee-gold hover:bg-yellow-600 text-coffee-dark border border-coffee-gold px-8 py-4 rounded-xl text-base font-bold tracking-wide transition-all duration-300 hover:scale-105 shadow-lg flex items-center justify-center space-x-2"
            >
              <span>Order Now</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/menu"
              className="bg-transparent border border-coffee-cream/40 hover:border-coffee-gold hover:bg-coffee-cream/10 text-coffee-cream px-8 py-4 rounded-xl text-base font-bold tracking-wide transition-all duration-300 hover:scale-105"
            >
              View Menu
            </Link>
          </motion.div>
        </div>
      </section>

      {/* FEATURED COFFEE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto space-y-3 mb-16">
          <span className="text-xs text-coffee-gold font-bold tracking-widest uppercase">Popular Collections</span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-coffee-dark dark:text-coffee-cream">Featured Masterpieces</h2>
          <div className="h-1 w-16 bg-coffee-gold mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredItems.map((item, idx) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="bg-coffee-card dark:bg-coffee-darkcard border border-coffee-brown/10 dark:border-coffee-brown/20 rounded-3xl overflow-hidden shadow-md group hover:shadow-xl transition-all duration-300"
            >
              <div className="h-64 overflow-hidden relative">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 right-4 bg-coffee-dark/80 text-coffee-gold text-sm font-black px-3 py-1 rounded-xl">
                  ₹{item.price}
                </span>
              </div>
              <div className="p-6 space-y-3">
                <h3 className="font-heading text-xl font-bold text-coffee-dark dark:text-coffee-cream">{item.name}</h3>
                <p className="text-sm text-gray-500 dark:text-coffee-cream/60 leading-relaxed">{item.desc}</p>
                <div className="pt-2 flex justify-between items-center">
                  <div className="flex text-coffee-gold">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                  </div>
                  <Link to="/menu" className="text-coffee-medium dark:text-coffee-gold text-sm font-bold flex items-center space-x-1 hover:underline">
                    <span>Order Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-coffee-card dark:bg-coffee-darkcard/40 py-20 border-y border-coffee-brown/10 dark:border-coffee-brown/20 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto space-y-3 mb-16">
            <span className="text-xs text-coffee-gold font-bold tracking-widest uppercase">The Aroma Way</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-coffee-dark dark:text-coffee-cream">Why Customers Love Us</h2>
            <div className="h-1 w-16 bg-coffee-gold mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white dark:bg-coffee-darkcard p-8 rounded-2xl shadow-sm border border-coffee-brown/10 dark:border-coffee-brown/20 space-y-4 hover:border-coffee-gold/40 transition-colors duration-300"
              >
                <div className="bg-orange-50 dark:bg-zinc-800 w-14 h-14 rounded-2xl flex items-center justify-center border border-coffee-gold/20">
                  {item.icon}
                </div>
                <h3 className="font-heading text-lg font-bold text-coffee-dark dark:text-coffee-cream">{item.title}</h3>
                <p className="text-sm text-gray-500 dark:text-coffee-cream/60 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="max-w-4xl mx-auto px-4 text-center space-y-12">
        <div className="space-y-3">
          <span className="text-xs text-coffee-gold font-bold tracking-widest uppercase font-body">Guest Stories</span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-coffee-dark dark:text-coffee-cream">What Our Family Says</h2>
          <div className="h-1 w-16 bg-coffee-gold mx-auto rounded-full" />
        </div>

        <div className="bg-coffee-card dark:bg-coffee-darkcard border border-coffee-brown/10 dark:border-coffee-brown/20 rounded-3xl p-8 sm:p-12 shadow-sm space-y-6 relative overflow-hidden">
          {/* Quotes visual element */}
          <div className="absolute top-2 left-6 text-coffee-gold/10 font-heading text-9xl font-black select-none">“</div>
          
          <p className="text-lg sm:text-xl text-coffee-dark/80 dark:text-coffee-cream/80 italic leading-relaxed relative z-10">
            "{testimonials[0].comment}"
          </p>
          
          <div className="flex flex-col items-center justify-center space-y-2 relative z-10">
            <div className="flex text-coffee-gold mb-1">
              {[...Array(testimonials[0].rating)].map((_, i) => <Star key={i} className="w-4.5 h-4.5 fill-current" />)}
            </div>
            <h4 className="font-heading font-extrabold text-base text-coffee-dark dark:text-coffee-cream">{testimonials[0].name}</h4>
            <span className="text-xs text-gray-400 font-medium">{testimonials[0].role}</span>
          </div>
        </div>
      </section>

      {/* QUICK VISIT CONTACT INFO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="bg-coffee-dark text-white rounded-3xl p-8 flex items-center space-x-6 border border-coffee-gold/20">
          <div className="bg-coffee-brown p-4 rounded-2xl text-coffee-gold">
            <Clock className="w-7 h-7" />
          </div>
          <div>
            <h4 className="font-heading text-lg font-bold text-coffee-cream">Opening Hours</h4>
            <p className="text-sm text-coffee-cream/75 mt-1">Mon - Sun: 8:00 AM - 11:00 PM</p>
            <p className="text-xs text-coffee-gold mt-0.5">Kitchen closes at 10:30 PM</p>
          </div>
        </div>

        <div className="bg-coffee-dark text-white rounded-3xl p-8 flex items-center space-x-6 border border-coffee-gold/20">
          <div className="bg-coffee-brown p-4 rounded-2xl text-coffee-gold">
            <MapPin className="w-7 h-7" />
          </div>
          <div>
            <h4 className="font-heading text-lg font-bold text-coffee-cream">Our Location</h4>
            <p className="text-sm text-coffee-cream/75 mt-1">123 Coffee Street, Downtown</p>
            <Link to="/contact" className="text-xs text-coffee-gold underline mt-1 block">Get Directions</Link>
          </div>
        </div>

        <div className="bg-coffee-dark text-white rounded-3xl p-8 flex items-center space-x-6 border border-coffee-gold/20">
          <div className="bg-coffee-brown p-4 rounded-2xl text-coffee-gold">
            <Phone className="w-7 h-7" />
          </div>
          <div>
            <h4 className="font-heading text-lg font-bold text-coffee-cream">Call Direct</h4>
            <p className="text-sm text-coffee-cream/75 mt-1">+1 (234) 567-890</p>
            <p className="text-xs text-coffee-gold mt-0.5">Table reservation & deliveries</p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
