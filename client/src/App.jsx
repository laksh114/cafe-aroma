import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ChatSupport from './components/ChatSupport';
import WhatsAppButton from './components/WhatsAppButton';
import AuthModal from './components/AuthModal';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Menu from './pages/Menu';
import Cart from './pages/Cart';
import Reservation from './pages/Reservation';
import Gallery from './pages/Gallery';
import Reviews from './pages/Reviews';
import Contact from './pages/Contact';
import Profile from './pages/Profile';
import AdminDashboard from './pages/AdminDashboard';
import OtpLoginPage from './pages/OtpLoginPage';

const App = () => {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const openAuthModal = () => setIsAuthModalOpen(true);
  const closeAuthModal = () => setIsAuthModalOpen(false);

  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <div className="flex flex-col min-h-screen">
            {/* Sticky Navigation Header */}
            <Navbar onOpenAuthModal={openAuthModal} />

            {/* Main Page Content Area */}
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/menu" element={<Menu />} />
                <Route path="/cart" element={<Cart onOpenAuthModal={openAuthModal} />} />
                <Route path="/reservation" element={<Reservation onOpenAuthModal={openAuthModal} />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/reviews" element={<Reviews />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/otp-login" element={<OtpLoginPage />} />
              </Routes>
            </main>

            {/* Floating Support Features */}
            <WhatsAppButton />
            <ChatSupport />

            {/* Global Popup Authentication Dialog */}
            <AuthModal isOpen={isAuthModalOpen} onClose={closeAuthModal} />

            {/* Footer */}
            <Footer />
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
};

export default App;
