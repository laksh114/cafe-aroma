import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Clock, Calendar, Heart, ShoppingBag, ChevronRight, Award, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Profile = () => {
  const { user, token, logout, API_URL } = useAuth();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('orders');
  const [orders, setOrders] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loadingData, setLoadingData] = useState(true);

  useEffect(() => {
    if (!token) {
      navigate('/');
      return;
    }

    const fetchProfileData = async () => {
      setLoadingData(true);
      try {
        // Fetch orders
        const ordersRes = await fetch(`${API_URL}/orders/my-orders`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (ordersRes.ok) {
          const ordersData = await ordersRes.json();
          setOrders(ordersData);
        }

        // Fetch reservations
        const resRes = await fetch(`${API_URL}/reservations/my-reservations`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (resRes.ok) {
          const resData = await resRes.json();
          setReservations(resData);
        }

        // Fetch favorites
        const favsRes = await fetch(`${API_URL}/menu`);
        if (favsRes.ok) {
          const allItems = await favsRes.json();
          // Filter favorites
          const userFavs = allItems.filter(item => user && user.favorites && user.favorites.includes(item._id));
          setFavorites(userFavs);
        }

      } catch (err) {
        console.error('Error fetching profile dashboard details:', err);
      } finally {
        setLoadingData(false);
      }
    };

    fetchProfileData();
  }, [token, user?.favorites, API_URL]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getStatusStep = (status) => {
    switch (status) {
      case 'New Order':
      case 'Accepted':
      case 'Pending':
        return 1;
      case 'Preparing':
      case 'Ready for Pickup':
        return 2;
      case 'Out for Delivery':
        return 3;
      case 'Completed':
      case 'Delivered':
        return 4;
      default:
        return 1;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 pt-8 space-y-12">
      
      {/* USER HERO PROFILE CARD */}
      <section className="bg-coffee-card dark:bg-coffee-darkcard border border-coffee-brown/10 dark:border-coffee-brown/20 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center sm:justify-between space-y-6 sm:space-y-0 shadow-sm relative overflow-hidden">
        
        <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 relative z-10">
          <div className="bg-coffee-dark text-coffee-gold p-4.5 rounded-full border-2 border-coffee-gold/20 flex items-center justify-center">
            <User className="w-10 h-10" />
          </div>
          <div className="text-center sm:text-left space-y-1">
            <h2 className="font-heading text-2xl font-black text-coffee-dark dark:text-coffee-cream">{user?.username}</h2>
            <p className="text-xs text-gray-400 font-medium">{user?.email}</p>
            <span className="inline-block bg-coffee-gold/25 text-coffee-dark dark:text-coffee-gold px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider mt-1.5 border border-coffee-gold/20">
              {user?.role} Account
            </span>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="bg-transparent border border-red-200 dark:border-red-950/40 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20 px-6 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0"
        >
          Logout Session
        </button>
      </section>

      {/* DASHBOARD TAB TOGGLER */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* TABS SELECTOR */}
        <div className="lg:col-span-3 flex flex-col space-y-2">
          <button
            onClick={() => setActiveTab('orders')}
            className={`flex items-center space-x-2.5 px-4 py-3.5 rounded-xl text-xs font-bold tracking-wide transition-all border text-left ${
              activeTab === 'orders'
                ? 'bg-coffee-dark border-coffee-dark text-coffee-gold dark:bg-coffee-gold dark:border-coffee-gold dark:text-coffee-dark shadow-sm'
                : 'bg-white border-coffee-brown/10 text-coffee-dark/80 dark:bg-coffee-darkcard dark:border-coffee-brown/20 dark:text-coffee-cream/80 hover:border-coffee-gold/20'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Order History ({orders.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('reservations')}
            className={`flex items-center space-x-2.5 px-4 py-3.5 rounded-xl text-xs font-bold tracking-wide transition-all border text-left ${
              activeTab === 'reservations'
                ? 'bg-coffee-dark border-coffee-dark text-coffee-gold dark:bg-coffee-gold dark:border-coffee-gold dark:text-coffee-dark shadow-sm'
                : 'bg-white border-coffee-brown/10 text-coffee-dark/80 dark:bg-coffee-darkcard dark:border-coffee-brown/20 dark:text-coffee-cream/80 hover:border-coffee-gold/20'
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>Reservations ({reservations.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('favorites')}
            className={`flex items-center space-x-2.5 px-4 py-3.5 rounded-xl text-xs font-bold tracking-wide transition-all border text-left ${
              activeTab === 'favorites'
                ? 'bg-coffee-dark border-coffee-dark text-coffee-gold dark:bg-coffee-gold dark:border-coffee-gold dark:text-coffee-dark shadow-sm'
                : 'bg-white border-coffee-brown/10 text-coffee-dark/80 dark:bg-coffee-darkcard dark:border-coffee-brown/20 dark:text-coffee-cream/80 hover:border-coffee-gold/20'
            }`}
          >
            <Heart className="w-4 h-4" />
            <span>Favorite Items ({favorites.length})</span>
          </button>
        </div>

        {/* TAB PANELS CONTAINER */}
        <div className="lg:col-span-9">
          
          {loadingData ? (
            <p className="text-center text-gray-400 py-10">Loading dashboard records...</p>
          ) : (
            <div className="space-y-6">
              
              {/* ORDERS PANEL */}
              {activeTab === 'orders' && (
                orders.length === 0 ? (
                  <div className="text-center py-12 bg-white dark:bg-coffee-darkcard rounded-3xl border border-coffee-brown/10 p-6">
                    <p className="text-sm text-gray-400">You haven't ordered anything yet.</p>
                    <Link to="/menu" className="text-xs text-coffee-gold font-bold underline mt-2 block">Browse Menu</Link>
                  </div>
                ) : (
                  orders.map(order => {
                    const currentStep = getStatusStep(order.status);
                    return (
                      <div 
                        key={order._id}
                        className="bg-coffee-card dark:bg-coffee-darkcard border border-coffee-brown/10 dark:border-coffee-brown/20 rounded-3xl p-6 shadow-sm space-y-6"
                      >
                        {/* Order info bar */}
                        <div className="flex flex-col sm:flex-row justify-between border-b border-coffee-brown/10 dark:border-coffee-brown/20 pb-4 text-xs">
                          <div>
                            <span className="text-gray-400 font-medium">Order ID: </span>
                            <span className="font-bold text-coffee-dark dark:text-coffee-cream">{order._id}</span>
                          </div>
                          <div className="mt-2 sm:mt-0 flex space-x-6 text-gray-450">
                            <span>{new Date(order.createdAt).toLocaleString()}</span>
                            <span className="font-bold text-coffee-gold">₹{order.finalAmount}</span>
                          </div>
                        </div>

                        {/* Order items lists */}
                        <div className="space-y-3">
                          {order.items.map((it, idx) => (
                            <div key={idx} className="flex justify-between items-center text-xs sm:text-sm text-gray-600 dark:text-coffee-cream/80 font-medium">
                              <span>
                                {it.menuItem?.name || 'Loading Item...'} <span className="font-black text-coffee-gold">x{it.quantity}</span>
                              </span>
                              <span>₹{it.price * it.quantity}</span>
                            </div>
                          ))}
                        </div>

                        {/* Interactive status progress timeline */}
                        <div className="border-t border-coffee-brown/10 dark:border-coffee-brown/20 pt-6">
                          <span className="text-[10px] text-gray-450 font-bold uppercase tracking-wider mb-4 block">Delivery Timeline</span>
                          <div className="flex justify-between items-center relative">
                            {/* Connector line */}
                            <div className="absolute left-0 right-0 h-1 bg-stone-200 dark:bg-zinc-800 -z-10" />
                            <div 
                              style={{ width: `${(currentStep - 1) * 33.3}%` }}
                              className="absolute left-0 h-1 bg-coffee-gold -z-10 transition-all duration-500"
                            />

                            {/* Timeline steps */}
                            {['Placed', 'Preparing', 'On The Way', 'Arrived'].map((stepName, stepIdx) => {
                              const stepNum = stepIdx + 1;
                              const isActive = currentStep >= stepNum;
                              return (
                                <div key={stepName} className="flex flex-col items-center">
                                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border-2 transition-all ${
                                    isActive
                                      ? 'bg-coffee-gold border-coffee-gold text-coffee-dark'
                                      : 'bg-white border-stone-200 text-stone-400 dark:bg-zinc-900 dark:border-zinc-800'
                                  }`}>
                                    {stepNum}
                                  </div>
                                  <span className={`text-[9px] mt-1.5 font-bold uppercase tracking-wider ${isActive ? 'text-coffee-gold' : 'text-gray-405'}`}>{stepName}</span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    );
                  })
                )
              )}

              {/* RESERVATIONS PANEL */}
              {activeTab === 'reservations' && (
                reservations.length === 0 ? (
                  <div className="text-center py-12 bg-white dark:bg-coffee-darkcard rounded-3xl border border-coffee-brown/10 p-6">
                    <p className="text-sm text-gray-400">You have no active table reservations.</p>
                    <Link to="/reservation" className="text-xs text-coffee-gold font-bold underline mt-2 block">Book a Table</Link>
                  </div>
                ) : (
                  reservations.map(res => (
                    <div 
                      key={res._id}
                      className="bg-coffee-card dark:bg-coffee-card border border-coffee-brown/10 dark:bg-coffee-darkcard dark:border-coffee-brown/20 rounded-2xl p-5 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4.5 h-4.5 text-coffee-gold" />
                          <h4 className="font-heading font-extrabold text-sm text-coffee-dark dark:text-coffee-cream">{res.date} at {res.time}</h4>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-coffee-cream/75 leading-relaxed">
                          Guests: <span className="font-bold text-coffee-gold">{res.guests} Persons</span> | Contact: {res.phone}
                        </p>
                        {res.tableNumber && (
                          <p className="text-xs text-coffee-dark dark:text-coffee-cream font-bold">
                            Assigned Table: <span className="text-coffee-gold">{res.tableNumber}</span>
                          </p>
                        )}
                        {res.specialRequests && (
                          <p className="text-[10px] text-gray-400 italic">"Request: {res.specialRequests}"</p>
                        )}
                      </div>
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border shrink-0 ${
                        res.status === 'Confirmed'
                          ? 'bg-green-500/15 text-green-600 border-green-500/20'
                          : res.status === 'Cancelled'
                          ? 'bg-red-500/15 text-red-650 border-red-500/20'
                          : 'bg-yellow-500/15 text-yellow-600 border-yellow-500/20'
                      }`}>
                        {res.status}
                      </span>
                    </div>
                  ))
                )
              )}

              {/* FAVORITES PANEL */}
              {activeTab === 'favorites' && (
                favorites.length === 0 ? (
                  <div className="text-center py-12 bg-white dark:bg-coffee-darkcard rounded-3xl border border-coffee-brown/10 p-6">
                    <p className="text-sm text-gray-400">You haven't favorited any menu items yet.</p>
                    <Link to="/menu" className="text-xs text-coffee-gold font-bold underline mt-2 block">Browse Menu</Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {favorites.map(item => (
                      <div 
                        key={item._id}
                        className="bg-coffee-card dark:bg-coffee-darkcard border border-coffee-brown/10 dark:border-coffee-brown/20 rounded-2xl overflow-hidden shadow-sm flex"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-24 h-24 object-cover shrink-0"
                        />
                        <div className="p-4 flex flex-col justify-between flex-1">
                          <div>
                            <h4 className="font-heading font-bold text-sm text-coffee-dark dark:text-coffee-cream line-clamp-1">{item.name}</h4>
                            <span className="text-xs font-bold text-coffee-gold">₹{item.price}</span>
                          </div>
                          
                          <button
                            onClick={() => addToCart(item, 1)}
                            className="bg-coffee-dark text-coffee-gold border border-coffee-gold/15 py-1 px-3 rounded-lg text-[10px] font-bold uppercase tracking-wider hover:bg-coffee-brown hover:text-white transition-colors text-center w-fit"
                          >
                            Add to Cart
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )
              )}

            </div>
          )}

        </div>

      </section>

    </div>
  );
};

export default Profile;
