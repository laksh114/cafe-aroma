import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, Globe } from 'lucide-react';

const Contact = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sentMsg, setSentMsg] = useState(false);

  const handleSend = (e) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    
    setSentMsg(true);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    
    setTimeout(() => {
      setSentMsg(false);
    }, 4500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 pt-8 space-y-12">
      
      {/* HEADER */}
      <section className="text-center max-w-xl mx-auto space-y-3">
        <span className="text-xs text-coffee-gold font-bold tracking-widest uppercase font-body">Get in Touch</span>
        <h1 className="font-heading text-4xl font-black text-coffee-dark dark:text-coffee-cream">Contact Us</h1>
        <div className="h-1 w-16 bg-coffee-gold mx-auto rounded-full" />
        <p className="text-sm text-gray-500 dark:text-coffee-cream/70">
          Have questions about private events, catering, or single-origin beans? Message our lounge concierge.
        </p>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Contact info & form */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-coffee-card dark:bg-coffee-darkcard border border-coffee-brown/10 dark:border-coffee-brown/20 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="font-heading text-lg font-bold text-coffee-dark dark:text-coffee-cream border-b border-coffee-brown/10 dark:border-coffee-brown/20 pb-2">Lounge Details</h3>
            
            <ul className="space-y-4 text-xs sm:text-sm text-gray-600 dark:text-coffee-cream/75">
              <li className="flex items-start space-x-3.5">
                <MapPin className="w-5 h-5 text-coffee-gold shrink-0" />
                <div>
                  <span className="font-bold block text-coffee-dark dark:text-coffee-cream mb-0.5">Address</span>
                  <span>123 Coffee Street, Downtown Lounge Area</span>
                </div>
              </li>
              <li className="flex items-start space-x-3.5">
                <Phone className="w-5 h-5 text-coffee-gold shrink-0" />
                <div>
                  <span className="font-bold block text-coffee-dark dark:text-coffee-cream mb-0.5">Concierge Phone</span>
                  <span>+1 (234) 567-890</span>
                </div>
              </li>
              <li className="flex items-start space-x-3.5">
                <Mail className="w-5 h-5 text-coffee-gold shrink-0" />
                <div>
                  <span className="font-bold block text-coffee-dark dark:text-coffee-cream mb-0.5">Email Support</span>
                  <span>hello@cafearoma.com</span>
                </div>
              </li>
              <li className="flex items-start space-x-3.5 border-t border-coffee-brown/10 dark:border-coffee-brown/20 pt-4">
                <Clock className="w-5 h-5 text-coffee-gold shrink-0" />
                <div>
                  <span className="font-bold block text-coffee-dark dark:text-coffee-cream mb-0.5">Opening Hours</span>
                  <span>Monday - Sunday: 8:00 AM - 11:00 PM</span>
                  <span className="text-[10px] text-coffee-gold block mt-0.5 font-bold">Kitchen closes at 10:30 PM</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-8 bg-coffee-card dark:bg-coffee-darkcard border border-coffee-brown/10 dark:border-coffee-brown/20 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <h3 className="font-heading text-lg font-bold text-coffee-dark dark:text-coffee-cream border-b border-coffee-brown/10 dark:border-coffee-brown/20 pb-2.5">Send a Message</h3>
          
          {sentMsg && (
            <p className="bg-green-50 dark:bg-green-950/20 text-green-600 dark:text-green-400 p-4 rounded-xl text-xs font-semibold border border-green-500/20 text-center animate-pulse">
              ✓ Message sent successfully! Our concierge team will reply within 24 hours.
            </p>
          )}

          <form onSubmit={handleSend} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="text-xs font-bold text-coffee-dark/70 dark:text-coffee-cream/70 block mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Liam Neeson"
                  className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-zinc-800 rounded-xl px-4 py-2.5 text-sm w-full outline-none focus:border-coffee-gold text-coffee-dark dark:text-coffee-cream"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-coffee-dark/70 dark:text-coffee-cream/70 block mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@email.com"
                  className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-zinc-800 rounded-xl px-4 py-2.5 text-sm w-full outline-none focus:border-coffee-gold text-coffee-dark dark:text-coffee-cream"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-coffee-dark/70 dark:text-coffee-cream/70 block mb-1">Subject (Optional)</label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g. Private Catering Inquiry"
                className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-zinc-800 rounded-xl px-4 py-2.5 text-sm w-full outline-none focus:border-coffee-gold text-coffee-dark dark:text-coffee-cream"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-coffee-dark/70 dark:text-coffee-cream/70 block mb-1">Your Message</label>
              <textarea
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your query details here..."
                rows="4"
                className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-zinc-800 rounded-xl px-4 py-2.5 text-sm w-full outline-none focus:border-coffee-gold text-coffee-dark dark:text-coffee-cream resize-none"
              />
            </div>

            <button
              type="submit"
              className="bg-coffee-dark hover:bg-coffee-brown text-coffee-gold border border-coffee-gold/20 px-8 py-3.5 rounded-xl text-xs font-bold tracking-wider transition-all duration-300 flex items-center justify-center space-x-2"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Send Message</span>
            </button>
          </form>
        </div>

      </section>

      {/* PREMIUM MAP VISUALIZATION */}
      <section className="space-y-4">
        <div className="text-center space-y-1">
          <h3 className="font-heading text-lg font-bold text-coffee-dark dark:text-coffee-cream">Find Our Lounge</h3>
          <p className="text-[11px] text-gray-400 font-medium">Click direction link to open navigation map</p>
        </div>
        
        {/* Custom mock map */}
        <div className="relative border border-coffee-brown/10 dark:border-coffee-brown/20 rounded-3xl h-80 overflow-hidden shadow-sm bg-orange-50/20 dark:bg-stone-950 flex flex-col items-center justify-center">
          
          {/* Mock abstract grid mapping */}
          <div className="absolute inset-0 opacity-15 dark:opacity-5 grid grid-cols-6 grid-rows-4 pointer-events-none">
            {[...Array(24)].map((_, i) => (
              <div key={i} className="border border-coffee-brown/40" />
            ))}
          </div>

          {/* Central target marker */}
          <div className="z-10 flex flex-col items-center justify-center relative select-none animate-float">
            <div className="bg-coffee-dark text-coffee-gold p-3 rounded-full border-2 border-coffee-gold shadow-2xl flex items-center justify-center">
              <MapPin className="w-6 h-6 animate-pulse" />
            </div>
            
            {/* Pulsing circle rings */}
            <span className="absolute w-20 h-20 rounded-full border-2 border-coffee-gold/40 animate-ping opacity-30"></span>

            <div className="bg-coffee-dark/95 text-white text-[11px] rounded-xl px-3 py-1.5 mt-2 border border-coffee-gold/25 text-center shadow-lg w-40">
              <span className="font-bold block text-coffee-cream">Cafe Aroma</span>
              <span className="text-[9px] text-gray-400">123 Coffee Street, Downtown</span>
            </div>
          </div>

          {/* Open direct map button */}
          <a
            href="https://maps.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-4 right-4 bg-coffee-dark border border-coffee-gold/25 text-coffee-gold px-4 py-2 rounded-xl text-xs font-bold hover:bg-coffee-brown hover:text-white transition-all shadow-md flex items-center space-x-1"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>Open Google Maps</span>
          </a>
        </div>
      </section>

    </div>
  );
};

export default Contact;
