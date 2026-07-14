import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Users, Check, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';

const Reservation = ({ onOpenAuthModal }) => {
  const { user, token, API_URL } = useAuth();
  const navigate = useNavigate();
  
  const [fullName, setFullName] = useState(user ? user.username : '');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState(user ? user.email : '');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('18:00');
  const [guests, setGuests] = useState('2');
  const [specialRequests, setSpecialRequests] = useState('');
  const [loading, setLoading] = useState(false);
  const [bookingResult, setBookingResult] = useState(null);

  const today = new Date().toISOString().split('T')[0];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token) {
      navigate('/otp-login');
      return;
    }
    if (!fullName || !phone || !email || !date || !time) {
      alert('Please fill out all required fields.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/reservations`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          fullName,
          phone,
          email,
          date,
          time,
          guests: Number(guests),
          specialRequests
        })
      });

      const data = await res.json();
      if (res.ok) {
        setBookingResult(data);
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#D4AF37', '#6F4E37', '#F5F5DC', '#FFFFFF']
        });
      } else {
        alert(data.message || 'Booking failed. Please try again.');
      }
    } catch (err) {
      console.error('Reservation error:', err);
      alert('Could not submit reservation. Server offline.');
    } finally {
      setLoading(false);
    }
  };

  // 1. SIGN IN REQUIRED TEASER
  if (!token) {
    return (
      <div className="max-w-md mx-auto px-4 py-24 text-center space-y-6">
        <div className="w-16 h-16 bg-orange-50 dark:bg-zinc-800 text-coffee-medium/60 rounded-full flex items-center justify-center mx-auto border border-coffee-brown/10">
          <Lock className="w-7 h-7 text-coffee-gold" />
        </div>
        <h2 className="font-heading text-2xl font-black text-coffee-dark dark:text-coffee-cream">Sign In Required</h2>
        <p className="text-sm text-gray-500 max-w-xs mx-auto leading-relaxed">
          Please log in to your account to book a table. Authenticated bookings allow you to track your assigned table numbers and reservation status!
        </p>
        <button
          onClick={() => navigate('/otp-login')}
          className="inline-block bg-coffee-dark hover:bg-coffee-brown text-coffee-gold px-8 py-3.5 rounded-xl text-sm font-bold tracking-wide shadow-sm hover:shadow-md transition-all duration-300 border border-coffee-gold/20"
        >
          Sign In Now
        </button>
      </div>
    );
  }

  // 2. BOOKING SUCCESS CONFIRMATION
  if (bookingResult) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-16 h-16 bg-green-100 dark:bg-green-950/20 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center mx-auto border border-green-500/20 animate-bounce">
          <Check className="w-8 h-8" />
        </div>
        <h2 className="font-heading text-2xl font-black text-coffee-dark dark:text-coffee-cream">Booking Request Received!</h2>
        <p className="text-sm text-gray-500 dark:text-coffee-cream/70 max-w-xs mx-auto leading-relaxed">
          We have registered your table request. Our lounge owner will assign your table number shortly.
        </p>

        <div className="bg-coffee-card dark:bg-coffee-darkcard border border-coffee-brown/10 dark:border-coffee-brown/20 rounded-2xl p-6 text-left space-y-3.5 shadow-sm">
          <div className="flex justify-between text-xs">
            <span className="text-gray-400">Reserved For:</span>
            <span className="font-bold text-coffee-dark dark:text-coffee-cream">{bookingResult.fullName}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-gray-400">Date & Time:</span>
            <span className="font-bold text-coffee-dark dark:text-coffee-cream">{bookingResult.date} at {bookingResult.time}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-gray-400">Guests count:</span>
            <span className="font-bold text-coffee-gold">{bookingResult.guests} Persons</span>
          </div>
          <div className="flex justify-between text-xs border-t border-coffee-brown/10 dark:border-coffee-brown/20 pt-3">
            <span className="text-gray-500 font-bold">Assigned Table:</span>
            <span className="font-bold text-amber-600 dark:text-amber-400 animate-pulse">Pending Owner Assignment</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3 justify-center">
          <Link
            to="/profile"
            className="bg-coffee-dark hover:bg-coffee-brown text-coffee-gold px-6 py-3 rounded-xl text-xs font-bold tracking-wider transition-colors border border-coffee-gold/20"
          >
            Go to My Reservations
          </Link>
          <button
            onClick={() => setBookingResult(null)}
            className="bg-transparent border border-coffee-brown/30 text-coffee-dark dark:text-coffee-cream px-6 py-3 rounded-xl text-xs font-bold"
          >
            Book Another Table
          </button>
        </div>
      </div>
    );
  }

  // 3. BOOKING FORM
  return (
    <div className="max-w-3xl mx-auto px-4 pb-20 pt-8 space-y-12">
      
      {/* HEADER */}
      <section className="text-center max-w-xl mx-auto space-y-2">
        <span className="text-xs text-coffee-gold font-bold tracking-widest uppercase">Lounge Booking</span>
        <h1 className="font-heading text-4xl font-black text-coffee-dark dark:text-coffee-cream">Reserve A Table</h1>
        <div className="h-1 w-16 bg-coffee-gold mx-auto rounded-full" />
        <p className="text-sm text-gray-500 dark:text-coffee-cream/70">
          Book your luxury table session in advance. Date selections and requests will be confirmed by the owner.
        </p>
      </section>

      {/* Centered Form card */}
      <section className="bg-coffee-card dark:bg-coffee-darkcard border border-coffee-brown/10 dark:border-coffee-brown/20 rounded-3xl p-6 sm:p-10 shadow-lg space-y-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <h3 className="font-heading text-lg font-bold text-coffee-dark dark:text-coffee-cream border-b border-coffee-brown/10 dark:border-coffee-brown/20 pb-2.5">
            Reservation Details
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="text-xs font-bold text-coffee-dark/70 dark:text-coffee-cream/70 block mb-1">Full Name</label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="John Doe"
                className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-zinc-800 rounded-xl px-4 py-2.5 text-sm w-full outline-none focus:border-coffee-gold text-coffee-dark dark:text-coffee-cream focus:ring-2 focus:ring-coffee-gold/20"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-coffee-dark/70 dark:text-coffee-cream/70 block mb-1">Phone Number</label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 (234) 567-890"
                className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-zinc-800 rounded-xl px-4 py-2.5 text-sm w-full outline-none focus:border-coffee-gold text-coffee-dark dark:text-coffee-cream focus:ring-2 focus:ring-coffee-gold/20"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            
            {/* Styled Date Picker with Calendar Icon */}
            <div>
              <label className="text-xs font-bold text-coffee-dark/70 dark:text-coffee-cream/70 block mb-1">Date</label>
              <div className="relative">
                <input
                  type="date"
                  required
                  min={today}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-zinc-800 rounded-xl pl-4 pr-10 py-2.5 text-sm w-full outline-none focus:border-coffee-gold text-coffee-dark dark:text-coffee-cream focus:ring-2 focus:ring-coffee-gold/20 appearance-none cursor-pointer"
                />
                <Calendar className="w-4 h-4 text-coffee-medium/60 absolute right-3.5 top-3.5 pointer-events-none" />
              </div>
            </div>

            {/* Time Selector */}
            <div>
              <label className="text-xs font-bold text-coffee-dark/70 dark:text-coffee-cream/70 block mb-1">Time Session</label>
              <div className="relative">
                <select
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-zinc-800 rounded-xl pl-4 pr-10 py-3 text-sm w-full outline-none focus:border-coffee-gold text-coffee-dark dark:text-coffee-cream focus:ring-2 focus:ring-coffee-gold/20 appearance-none cursor-pointer"
                >
                  <option value="09:00">09:00 AM</option>
                  <option value="11:00">11:00 AM</option>
                  <option value="13:00">01:00 PM</option>
                  <option value="15:00">03:00 PM</option>
                  <option value="17:00">05:00 PM</option>
                  <option value="18:00">06:00 PM</option>
                  <option value="19:00">07:00 PM</option>
                  <option value="20:00">08:00 PM</option>
                  <option value="21:00">09:00 PM</option>
                  <option value="22:00">10:00 PM</option>
                </select>
                <Clock className="w-4 h-4 text-coffee-medium/60 absolute right-3.5 top-3.5 pointer-events-none" />
              </div>
            </div>

            {/* Guests count */}
            <div>
              <label className="text-xs font-bold text-coffee-dark/70 dark:text-coffee-cream/70 block mb-1">Guests Volume</label>
              <div className="relative">
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-zinc-800 rounded-xl pl-4 pr-10 py-3 text-sm w-full outline-none focus:border-coffee-gold text-coffee-dark dark:text-coffee-cream focus:ring-2 focus:ring-coffee-gold/20 appearance-none cursor-pointer"
                >
                  <option value="1">1 Person</option>
                  <option value="2">2 Persons</option>
                  <option value="3">3 Persons</option>
                  <option value="4">4 Persons</option>
                  <option value="5">5 Persons</option>
                  <option value="6">6 Persons</option>
                  <option value="8">8 Persons</option>
                  <option value="10">10+ Persons</option>
                </select>
                <Users className="w-4 h-4 text-coffee-medium/60 absolute right-3.5 top-3.5 pointer-events-none" />
              </div>
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-coffee-dark/70 dark:text-coffee-cream/70 block mb-1">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@email.com"
              className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-zinc-800 rounded-xl px-4 py-2.5 text-sm w-full outline-none focus:border-coffee-gold text-coffee-dark dark:text-coffee-cream focus:ring-2 focus:ring-coffee-gold/20"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-coffee-dark/70 dark:text-coffee-cream/70 block mb-1">Special Requests (Optional)</label>
            <textarea
              value={specialRequests}
              onChange={(e) => setSpecialRequests(e.target.value)}
              placeholder="e.g. Birthday celebration, window seat, high chair for kids..."
              rows="3"
              className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-zinc-800 rounded-xl px-4 py-2.5 text-sm w-full outline-none focus:border-coffee-gold text-coffee-dark dark:text-coffee-cream focus:ring-2 focus:ring-coffee-gold/20 resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-coffee-dark hover:bg-coffee-brown text-coffee-gold py-4 rounded-xl text-sm font-bold tracking-wider transition-all duration-300 border border-coffee-gold/20 flex items-center justify-center"
          >
            {loading ? (
              <span className="w-5 h-5 border-2 border-coffee-gold border-t-transparent rounded-full animate-spin"></span>
            ) : (
              <span>Send Reservation Request</span>
            )}
          </button>
        </form>
      </section>

    </div>
  );
};

export default Reservation;
