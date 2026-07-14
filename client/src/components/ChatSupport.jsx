import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Coffee } from 'lucide-react';

const ChatSupport = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'barista',
      text: "Hello! Welcome to Cafe Aroma. ☕ I'm your virtual Barista. How can I help you today?",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const responses = {
    hours: "We are open daily from 8:00 AM to 11:00 PM! Our kitchen closes at 10:30 PM.",
    location: "We are located at 123 Coffee Street, Downtown Lounge Area. You can find our exact map on the Contact page!",
    reservation: "You can easily book a table by clicking 'Book Table' in our navigation bar. It only takes a minute!",
    recommend: "I highly recommend our Signature Cappuccino paired with a slice of Tiramisu or the Red Velvet Royale. They are customer favorites!",
    default: "That sounds wonderful! For specific queries, catering, or event bookings, feel free to call our lounge directly at +1 (234) 567-890."
  };

  const handleSendMessage = (text) => {
    if (!text.trim()) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');

    // Simulate barista thinking
    setTimeout(() => {
      let replyText = responses.default;
      const cleanText = text.toLowerCase();

      if (cleanText.includes('hour') || cleanText.includes('time') || cleanText.includes('open')) {
        replyText = responses.hours;
      } else if (cleanText.includes('location') || cleanText.includes('where') || cleanText.includes('address')) {
        replyText = responses.location;
      } else if (cleanText.includes('book') || cleanText.includes('reserve') || cleanText.includes('table')) {
        replyText = responses.reservation;
      } else if (cleanText.includes('recommend') || cleanText.includes('best') || cleanText.includes('eat') || cleanText.includes('drink')) {
        replyText = responses.recommend;
      }

      const baristaMsg = {
        id: Date.now() + 1,
        sender: 'barista',
        text: replyText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, baristaMsg]);
    }, 800);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Floating Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="bg-coffee-dark text-white p-4 rounded-full shadow-2xl hover:bg-coffee-brown transition-all duration-300 flex items-center justify-center border border-coffee-gold/20"
        id="chat-toggle-button"
      >
        {isOpen ? <X className="w-6 h-6 text-coffee-gold" /> : <MessageSquare className="w-6 h-6 text-coffee-gold" />}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="absolute bottom-16 right-0 w-80 sm:w-96 h-[480px] rounded-2xl shadow-2xl border border-coffee-brown/20 flex flex-col overflow-hidden glass z-50"
          >
            {/* Header */}
            <div className="bg-coffee-dark text-white p-4 flex items-center justify-between border-b border-coffee-gold/20">
              <div className="flex items-center space-x-2.5">
                <div className="bg-coffee-brown/50 p-1.5 rounded-full border border-coffee-gold/40">
                  <Coffee className="w-5 h-5 text-coffee-gold" />
                </div>
                <div>
                  <h4 className="font-heading font-bold tracking-wide text-coffee-cream">Aroma Barista</h4>
                  <span className="text-xs text-green-400 flex items-center"><span className="w-1.5 h-1.5 bg-green-400 rounded-full mr-1 animate-ping"></span>Online</span>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-coffee-cream hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages Body */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-stone-100/40 dark:bg-stone-900/10">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-2.5 shadow-sm text-sm ${
                      msg.sender === 'user'
                        ? 'bg-coffee-gold text-coffee-dark font-medium rounded-tr-none'
                        : 'bg-coffee-brown text-white rounded-tl-none'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[10px] text-gray-400 mt-1 px-1">{msg.time}</span>
                </div>
              ))}
              <div ref={scrollToBottom} />
            </div>

            {/* Quick Suggestions */}
            <div className="p-2 bg-stone-50/80 dark:bg-zinc-800/80 flex flex-wrap gap-1.5 border-t border-coffee-brown/10">
              <button
                onClick={() => handleSendMessage("What are your opening hours?")}
                className="text-xs bg-coffee-cream/30 text-coffee-dark dark:text-coffee-cream px-2 py-1 rounded-full hover:bg-coffee-gold hover:text-coffee-dark transition-all duration-200"
              >
                🕒 Opening Hours
              </button>
              <button
                onClick={() => handleSendMessage("Where are you located?")}
                className="text-xs bg-coffee-cream/30 text-coffee-dark dark:text-coffee-cream px-2 py-1 rounded-full hover:bg-coffee-gold hover:text-coffee-dark transition-all duration-200"
              >
                📍 Location
              </button>
              <button
                onClick={() => handleSendMessage("How do I book a table?")}
                className="text-xs bg-coffee-cream/30 text-coffee-dark dark:text-coffee-cream px-2 py-1 rounded-full hover:bg-coffee-gold hover:text-coffee-dark transition-all duration-200"
              >
                📅 Book Table
              </button>
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputValue);
              }}
              className="p-3 border-t border-coffee-brown/10 flex bg-white dark:bg-coffee-darkcard"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about coffee, bookings..."
                className="flex-1 bg-stone-100 dark:bg-stone-900 border-none outline-none rounded-xl px-4 py-2 text-sm focus:ring-1 focus:ring-coffee-gold text-coffee-dark dark:text-coffee-cream"
              />
              <button
                type="submit"
                className="ml-2 bg-coffee-dark hover:bg-coffee-brown text-coffee-gold p-2 rounded-xl transition-all duration-200 flex items-center justify-center"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ChatSupport;
