import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Heart, Coffee, Leaf } from 'lucide-react';

const About = () => {
  const team = [
    {
      name: 'Alessandro Rossi',
      role: 'Founder & Head Roaster',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
      bio: 'With 15+ years exploring coffee plantations across Colombia and Ethiopia, Alessandro handles our roasting profiles.'
    },
    {
      name: 'Elena Rostova',
      role: 'Lead Barista Trainer',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400',
      bio: 'Award-winning latte artist and sensory expert, Elena oversees quality extraction across all our blends.'
    },
    {
      name: 'Marcus Vance',
      role: 'Head Pastry Chef',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400',
      bio: 'Marcus crafts our signature desserts, combining traditional baking methods with coffee-pairings.'
    }
  ];

  const pillars = [
    {
      icon: <Leaf className="w-6 h-6 text-coffee-gold" />,
      title: 'Ethical Sourcing',
      desc: 'We purchase 100% of our beans directly from small farm cooperatives, ensuring fair wages and eco-friendly farming.'
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-coffee-gold" />,
      title: 'Uncompromising Quality',
      desc: 'From custom water filtration to exact temperature profiling, we inspect every parameter of extraction.'
    },
    {
      icon: <Heart className="w-6 h-6 text-coffee-gold" />,
      title: 'Community Spaces',
      desc: 'We design our lounges to support local artists, remote workers, and friends gathering to create memories.'
    }
  ];

  const galleryImages = [
    'https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=400'
  ];

  return (
    <div className="space-y-24 pb-20 pt-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* HEADER */}
      <section className="text-center max-w-2xl mx-auto space-y-4">
        <span className="text-xs text-coffee-gold font-bold tracking-widest uppercase">Our Story</span>
        <h1 className="font-heading text-4xl sm:text-5xl font-black text-coffee-dark dark:text-coffee-cream">Crafting Connections</h1>
        <div className="h-1.5 w-20 bg-coffee-gold mx-auto rounded-full" />
        <p className="text-gray-500 dark:text-coffee-cream/70 text-base sm:text-lg leading-relaxed">
          At Cafe Aroma, we believe coffee is more than a beverage—it is a catalyst for conversation, inspiration, and community.
        </p>
      </section>

      {/* STORY & HISTORIC IMAGE */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="space-y-6"
        >
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-coffee-dark dark:text-coffee-cream">How We Started</h2>
          <p className="text-sm sm:text-base text-gray-600 dark:text-coffee-cream/80 leading-relaxed">
            Founded in 2012 by Alessandro Rossi, Cafe Aroma began as a tiny roasting garage on the outskirts of the city. Alessandro wanted to build a workspace that bridged the gap between raw green beans and the final cup, showing guests the craft behind their morning ritual.
          </p>
          <p className="text-sm sm:text-base text-gray-600 dark:text-coffee-cream/80 leading-relaxed">
            We source our beans directly from sustainable farms in Colombia, Ethiopia, and Brazil. Our signature medium roasts emphasize chocolatey, nutty undertones with smooth acidity. Today, Cafe Aroma is a staple lounge for those seeking a premium workspace and exceptional coffee.
          </p>
          <div className="grid grid-cols-2 gap-4 border-t border-coffee-brown/10 dark:border-coffee-brown/20 pt-6">
            <div>
              <span className="block font-heading text-3xl font-black text-coffee-gold">14+</span>
              <span className="text-xs text-gray-400">Coffee Varieties</span>
            </div>
            <div>
              <span className="block font-heading text-3xl font-black text-coffee-gold">30k+</span>
              <span className="text-xs text-gray-400">Happy Customers</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="h-[450px] rounded-3xl overflow-hidden shadow-lg border border-coffee-brown/10 dark:border-coffee-brown/20"
        >
          <img
            src="https://images.unsplash.com/photo-1507133750040-4a8f57021571?auto=format&fit=crop&q=80&w=800"
            alt="Barista brewing coffee"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </section>

      {/* CORE PILLARS / MISSION */}
      <section className="bg-coffee-card dark:bg-coffee-darkcard/40 border border-coffee-brown/10 dark:border-coffee-brown/20 rounded-3xl p-8 sm:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {pillars.map((item, idx) => (
            <div key={item.title} className="space-y-3">
              <div className="bg-orange-100/50 dark:bg-zinc-800 w-12 h-12 rounded-xl flex items-center justify-center border border-coffee-gold/20">
                {item.icon}
              </div>
              <h3 className="font-heading text-lg font-bold text-coffee-dark dark:text-coffee-cream">{item.title}</h3>
              <p className="text-sm text-gray-500 dark:text-coffee-cream/60 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* INTERIOR GALLERY */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-coffee-dark dark:text-coffee-cream">Cafe Interiors</h2>
          <p className="text-xs text-gray-400 font-medium tracking-wide">A glimpse into our cozy lounge spaces</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {galleryImages.map((img, idx) => (
            <div key={idx} className="h-64 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group border border-coffee-brown/10 dark:border-coffee-brown/20">
              <img
                src={img}
                alt={`Lounge preview ${idx + 1}`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </section>

      {/* MEET OUR TEAM */}
      <section className="space-y-12">
        <div className="text-center max-w-xl mx-auto space-y-3">
          <span className="text-xs text-coffee-gold font-bold tracking-widest uppercase">The Masters</span>
          <h2 className="font-heading text-3xl font-extrabold text-coffee-dark dark:text-coffee-cream">Meet Our Craft Team</h2>
          <div className="h-1 w-16 bg-coffee-gold mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member, idx) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="bg-coffee-card dark:bg-coffee-darkcard border border-coffee-brown/10 dark:border-coffee-brown/20 rounded-2xl p-6 text-center space-y-4 hover:border-coffee-gold/30 transition-colors"
            >
              <div className="w-28 h-28 rounded-full overflow-hidden mx-auto shadow-inner border border-coffee-gold/30">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-1">
                <h3 className="font-heading text-lg font-bold text-coffee-dark dark:text-coffee-cream">{member.name}</h3>
                <span className="text-xs text-coffee-gold font-bold tracking-wide uppercase">{member.role}</span>
              </div>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-coffee-cream/65 leading-relaxed">{member.bio}</p>
            </motion.div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default About;
