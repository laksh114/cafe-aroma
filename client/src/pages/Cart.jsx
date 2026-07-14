import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Plus, Minus, Trash2, Tag, CreditCard, ChevronRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import confetti from 'canvas-confetti';
import OtpValidator from '../components/OtpValidator';
import MockRazorpayModal from '../components/MockRazorpayModal';

const Cart = ({ onOpenAuthModal }) => {
  const { 
    cartItems, 
    coupon, 
    updateQuantity, 
    removeFromCart, 
    applyCoupon, 
    removeCoupon, 
    getSubtotal, 
    getDiscount, 
    getTotal,
    clearCart
  } = useCart();

  const { user, token, API_URL } = useAuth();
  const navigate = useNavigate();

  const [couponCode, setCouponCode] = useState('');
  const [couponMsg, setCouponMsg] = useState({ text: '', type: '' });
  
  // Checkout details
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('COD');
  
  // Fake payment state
  const [paying, setPaying] = useState(false);
  const [isRazorpayOpen, setIsRazorpayOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState('cart'); // 'cart' or 'checkout'
  const [orderComplete, setOrderComplete] = useState(null);
  
  // OTP states
  const [isOtpOpen, setIsOtpOpen] = useState(false);
  const [otpPaymentId, setOtpPaymentId] = useState('');

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (!couponCode) return;
    const res = applyCoupon(couponCode);
    if (res.success) {
      setCouponMsg({ text: res.message, type: 'success' });
    } else {
      setCouponMsg({ text: res.message, type: 'error' });
    }
  };

  const handleCheckoutSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/otp-login');
      return;
    }
    if (!phone || !address) {
      alert('Please fill out delivery address and phone number.');
      return;
    }

    if (paymentMethod === 'Razorpay') {
      setIsRazorpayOpen(true);
    } else {
      setOtpPaymentId('');
      setIsOtpOpen(true);
    }
  };

  const handleRazorpaySuccess = (paymentId) => {
    setIsRazorpayOpen(false);
    setOtpPaymentId(paymentId);
    setIsOtpOpen(true);
  };

  const handleOtpSuccess = async () => {
    setIsOtpOpen(false);
    await saveOrderToDB(otpPaymentId);
  };

  const saveOrderToDB = async (paymentId = '') => {
    try {
      const itemsPayload = cartItems.map(item => ({
        menuItemId: item.menuItem._id,
        quantity: item.quantity
      }));

      const res = await fetch(`${API_URL}/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          items: itemsPayload,
          paymentMethod,
          address,
          phone,
          couponCode: coupon ? coupon.code : '',
          paymentId: paymentId || undefined
        })
      });

      const data = await res.json();
      if (res.ok) {
        setOrderComplete(data);
        clearCart();
        setCheckoutStep('complete');
        // Trigger confetti celebration
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#D4AF37', '#6F4E37', '#F5F5DC', '#FFFFFF']
        });
      } else {
        alert(data.message || 'Error placing order.');
      }
    } catch (err) {
      console.error('Checkout error:', err);
      alert('Checkout failed, server connection error.');
    } finally {
      setPaying(false);
    }
  };

  if (checkoutStep === 'complete' && orderComplete) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-20 h-20 bg-green-100 dark:bg-green-950/20 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center mx-auto border border-green-500/20">
          <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="font-heading text-3xl font-black text-coffee-dark dark:text-coffee-cream">Order Confirmed!</h2>
        <p className="text-sm text-gray-500 dark:text-coffee-cream/75 max-w-sm mx-auto leading-relaxed">
          Thank you for choosing Cafe Aroma. Your freshly brewed treats are being prepared and will arrive soon!
        </p>
        
        <div className="bg-coffee-card dark:bg-coffee-darkcard border border-coffee-brown/10 dark:border-coffee-brown/20 rounded-2xl p-6 text-left space-y-3 shadow-sm">
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Order ID:</span>
            <span className="font-bold text-coffee-dark dark:text-coffee-cream">{orderComplete._id}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Total Paid:</span>
            <span className="font-bold text-coffee-dark dark:text-coffee-cream">₹{orderComplete.finalAmount}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Method:</span>
            <span className="font-bold text-coffee-gold">{orderComplete.paymentMethod}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Delivery Address:</span>
            <span className="font-medium text-coffee-dark dark:text-coffee-cream text-right max-w-[60%] line-clamp-1">{orderComplete.address}</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3 justify-center">
          <Link
            to="/profile"
            className="bg-coffee-dark hover:bg-coffee-brown text-coffee-cream border border-coffee-gold/20 px-6 py-3 rounded-xl text-sm font-bold tracking-wide transition-colors"
          >
            Track Order Status
          </Link>
          <Link
            to="/menu"
            className="bg-transparent border border-coffee-brown/30 text-coffee-dark dark:text-coffee-cream hover:border-coffee-gold px-6 py-3 rounded-xl text-sm font-bold"
          >
            Back to Menu
          </Link>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="max-w-md mx-auto px-4 py-24 text-center space-y-6">
        <div className="w-16 h-16 bg-orange-50 dark:bg-zinc-800 text-coffee-brown/40 rounded-full flex items-center justify-center mx-auto border border-coffee-brown/10">
          <ShoppingCart className="w-8 h-8" />
        </div>
        <h2 className="font-heading text-2xl font-bold text-coffee-dark dark:text-coffee-cream">Your Cart is Empty</h2>
        <p className="text-sm text-gray-500 max-w-xs mx-auto leading-relaxed">
          Looks like you haven't added any coffee or delicious desserts yet. Let's find something sweet!
        </p>
        <Link
          to="/menu"
          className="inline-block bg-coffee-dark hover:bg-coffee-brown text-coffee-gold px-8 py-3.5 rounded-xl text-sm font-bold tracking-wide shadow-sm hover:shadow-md transition-all duration-300"
        >
          View Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 pt-8 space-y-12">
      
      {/* HEADER */}
      <section className="text-center max-w-xl mx-auto space-y-2">
        <h1 className="font-heading text-3xl font-black text-coffee-dark dark:text-coffee-cream">Shopping Cart</h1>
        <div className="flex justify-center items-center space-x-2 text-xs font-semibold text-gray-400">
          <span className={checkoutStep === 'cart' ? 'text-coffee-gold font-bold' : ''}>1. Items Review</span>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className={checkoutStep === 'checkout' ? 'text-coffee-gold font-bold' : ''}>2. Delivery & Pay</span>
        </div>
      </section>

      {/* RENDER STEPS */}
      {checkoutStep === 'cart' ? (
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart list */}
          <div className="lg:col-span-2 space-y-6">
            {cartItems.map((item) => (
              <div 
                key={item.menuItem._id}
                className="bg-coffee-card dark:bg-coffee-darkcard border border-coffee-brown/10 dark:border-coffee-brown/20 rounded-2xl p-4 flex flex-col sm:flex-row items-center sm:justify-between space-y-4 sm:space-y-0 shadow-sm"
              >
                <div className="flex items-center space-x-4 w-full sm:w-auto">
                  <img
                    src={item.menuItem.image}
                    alt={item.menuItem.name}
                    className="w-16 h-16 rounded-xl object-cover border border-coffee-brown/10"
                  />
                  <div>
                    <h4 className="font-heading font-extrabold text-sm text-coffee-dark dark:text-coffee-cream line-clamp-1">{item.menuItem.name}</h4>
                    <span className="text-xs text-coffee-gold font-bold">₹{item.menuItem.price}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between w-full sm:w-auto space-x-6">
                  {/* Quantity controls */}
                  <div className="flex items-center space-x-2.5 bg-white dark:bg-zinc-800 rounded-xl p-1 border border-coffee-brown/10 dark:border-coffee-brown/20">
                    <button
                      onClick={() => updateQuantity(item.menuItem._id, item.quantity - 1)}
                      className="p-1 hover:bg-stone-50 dark:hover:bg-zinc-700 rounded-lg text-coffee-dark dark:text-coffee-cream"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-xs font-bold w-5 text-center text-coffee-dark dark:text-coffee-cream">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.menuItem._id, item.quantity + 1)}
                      className="p-1 hover:bg-stone-50 dark:hover:bg-zinc-700 rounded-lg text-coffee-dark dark:text-coffee-cream"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <span className="text-sm font-bold text-coffee-dark dark:text-coffee-cream">₹{item.menuItem.price * item.quantity}</span>

                  <button
                    onClick={() => removeFromCart(item.menuItem._id)}
                    className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-xl transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Cart Pricing summary */}
          <div className="space-y-6">
            <div className="bg-coffee-card dark:bg-coffee-darkcard border border-coffee-brown/10 dark:border-coffee-brown/20 rounded-3xl p-6 shadow-sm space-y-4">
              <h3 className="font-heading text-lg font-bold text-coffee-dark dark:text-coffee-cream">Billing Summary</h3>
              
              <div className="space-y-2 border-b border-coffee-brown/10 dark:border-coffee-brown/20 pb-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="font-semibold text-coffee-dark dark:text-coffee-cream">₹{getSubtotal()}</span>
                </div>
                {coupon && (
                  <div className="flex justify-between text-green-600 font-medium">
                    <span>Discount ({coupon.code})</span>
                    <span>-₹{getDiscount()}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-500">Delivery Fee</span>
                  <span className="text-green-500 font-bold">FREE</span>
                </div>
              </div>

              <div className="flex justify-between text-base font-black text-coffee-dark dark:text-coffee-cream">
                <span>Grand Total</span>
                <span className="text-coffee-gold">₹{getTotal()}</span>
              </div>

              {/* Coupon form */}
              <form onSubmit={handleApplyCoupon} className="space-y-2 pt-2">
                <label className="text-xs font-bold text-coffee-dark/70 dark:text-coffee-cream/70 block">Promo Code</label>
                <div className="flex">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => {
                      setCouponCode(e.target.value);
                      setCouponMsg({ text: '', type: '' });
                    }}
                    placeholder="e.g. WELCOME10"
                    className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-zinc-800 rounded-l-xl px-3 py-2 text-xs w-full uppercase outline-none focus:border-coffee-gold text-coffee-dark dark:text-coffee-cream"
                  />
                  {coupon ? (
                    <button
                      type="button"
                      onClick={removeCoupon}
                      className="bg-red-500 text-white hover:bg-red-600 px-3 rounded-r-xl text-xs font-bold"
                    >
                      Clear
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="bg-coffee-dark hover:bg-coffee-brown text-coffee-gold px-3 rounded-r-xl text-xs font-bold flex items-center space-x-1"
                    >
                      <Tag className="w-3.5 h-3.5" />
                      <span>Apply</span>
                    </button>
                  )}
                </div>
                {couponMsg.text && (
                  <p className={`text-[10px] font-bold ${couponMsg.type === 'success' ? 'text-green-600' : 'text-red-500'}`}>
                    {couponMsg.text}
                  </p>
                )}
              </form>

              <button
                onClick={() => setCheckoutStep('checkout')}
                className="w-full bg-coffee-dark hover:bg-coffee-brown text-coffee-gold py-3.5 rounded-xl text-sm font-bold tracking-wide transition-all border border-coffee-gold/20 flex items-center justify-center space-x-2"
              >
                <span>Proceed to Delivery</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>
      ) : (
        // CHECKOUT STEP
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Checkout Details Form */}
          <form onSubmit={handleCheckoutSubmit} className="lg:col-span-2 bg-coffee-card dark:bg-coffee-darkcard border border-coffee-brown/10 dark:border-coffee-brown/20 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
            <h3 className="font-heading text-lg font-bold text-coffee-dark dark:text-coffee-cream border-b border-coffee-brown/10 dark:border-coffee-brown/20 pb-2.5">Delivery Details</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="text-xs font-bold text-coffee-dark/70 dark:text-coffee-cream/70 block mb-1">Phone Number</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. +91 9876543210"
                  className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-zinc-800 rounded-xl px-4 py-2.5 text-sm w-full outline-none focus:border-coffee-gold text-coffee-dark dark:text-coffee-cream"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-coffee-dark/70 dark:text-coffee-cream/70 block mb-1">Payment Method</label>
                <div className="flex space-x-3">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('COD')}
                    className={`flex-1 py-2.5 rounded-xl text-xs font-bold tracking-wide transition-all border text-center ${
                      paymentMethod === 'COD'
                        ? 'bg-coffee-dark border-coffee-dark text-coffee-gold'
                        : 'bg-white border-stone-200 text-coffee-dark dark:bg-stone-900 dark:border-zinc-800 dark:text-coffee-cream'
                    }`}
                  >
                    Cash on Delivery
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('Razorpay')}
                    className={`flex-1 py-2.5 rounded-xl text-xs font-bold tracking-wide transition-all border text-center flex items-center justify-center space-x-1 ${
                      paymentMethod === 'Razorpay'
                        ? 'bg-coffee-dark border-coffee-dark text-coffee-gold'
                        : 'bg-white border-stone-200 text-coffee-dark dark:bg-stone-900 dark:border-zinc-800 dark:text-coffee-cream'
                    }`}
                  >
                    <CreditCard className="w-3.5 h-3.5" />
                    <span>Online Gateway</span>
                  </button>
                </div>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-coffee-dark/70 dark:text-coffee-cream/70 block mb-1">Delivery Address</label>
              <textarea
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="House No, Floor, Street, Area, landmark..."
                rows="3"
                className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-zinc-800 rounded-xl px-4 py-2.5 text-sm w-full outline-none focus:border-coffee-gold text-coffee-dark dark:text-coffee-cream resize-none"
              />
            </div>

            <div className="flex justify-between pt-4">
              <button
                type="button"
                onClick={() => setCheckoutStep('cart')}
                className="bg-transparent border border-coffee-brown/30 text-coffee-dark dark:text-coffee-cream hover:border-coffee-gold px-6 py-3 rounded-xl text-xs font-bold"
              >
                Back to Cart
              </button>
              <button
                type="submit"
                className="bg-coffee-dark hover:bg-coffee-brown text-coffee-gold border border-coffee-gold/20 px-8 py-3 rounded-xl text-xs font-bold tracking-wider"
              >
                {user ? (paymentMethod === 'Razorpay' ? 'Pay & Order' : 'Place Order') : 'Sign In To Checkout'}
              </button>
            </div>
          </form>

          {/* Simple summary panel */}
          <div className="bg-coffee-card dark:bg-coffee-darkcard border border-coffee-brown/10 dark:border-coffee-brown/20 rounded-3xl p-6 shadow-sm h-fit space-y-4">
            <h4 className="font-heading font-bold text-base text-coffee-dark dark:text-coffee-cream border-b border-coffee-brown/10 pb-2">Order Review</h4>
            <div className="max-h-48 overflow-y-auto space-y-3 pr-2">
              {cartItems.map((item) => (
                <div key={item.menuItem._id} className="flex justify-between text-xs">
                  <span className="text-gray-500 line-clamp-1">{item.menuItem.name} <span className="font-bold text-coffee-dark dark:text-coffee-cream">x{item.quantity}</span></span>
                  <span className="font-semibold text-coffee-dark dark:text-coffee-cream">₹{item.menuItem.price * item.quantity}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-coffee-brown/10 dark:border-coffee-brown/20 pt-3 flex justify-between font-black text-sm text-coffee-dark dark:text-coffee-cream">
              <span>Grand Total</span>
              <span className="text-coffee-gold">₹{getTotal()}</span>
            </div>
          </div>
        </section>
      )}

      {/* Razorpay Gateway popup */}
      <MockRazorpayModal
        isOpen={isRazorpayOpen}
        onClose={() => setIsRazorpayOpen(false)}
        amount={getTotal()}
        onSuccess={handleRazorpaySuccess}
      />

      {/* OTP Validator verification popup */}
      <OtpValidator
        isOpen={isOtpOpen}
        onClose={() => setIsOtpOpen(false)}
        onSuccess={handleOtpSuccess}
        phone={phone}
      />
    </div>
  );
};

export default Cart;
