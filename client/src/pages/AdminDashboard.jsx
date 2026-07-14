import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { DollarSign, ShoppingBag, Calendar, Users, Edit, Trash2, Plus, Check, X, ShieldAlert, Star, TrendingUp, Bell } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const AdminDashboard = () => {
  const { token, user, loading: authLoading, API_URL } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('orders');
  
  // Data lists
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Real-time notification triggers
  const [newOrderAlert, setNewOrderAlert] = useState(false);

  // Gallery Upload State
  const [galleryTitle, setGalleryTitle] = useState('');
  const [galleryCategory, setGalleryCategory] = useState('Coffee');
  const [galleryDesc, setGalleryDesc] = useState('');
  const [galleryUrl, setGalleryUrl] = useState('');
  const [galleryImageBase64, setGalleryImageBase64] = useState('');
  const [uploadingGallery, setUploadingGallery] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState('');
  const [error, setError] = useState('');

  const handleGalleryFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert('File size exceeds 2MB limit. Please choose a smaller image.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setGalleryImageBase64(reader.result); // Base64 data URL
        setGalleryUrl(''); // Reset url input if using file
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUploadGallery = async (e) => {
    e.preventDefault();
    setUploadingGallery(true);
    setUploadSuccess('');
    setError('');

    const finalUrl = galleryUrl || galleryImageBase64;
    if (!finalUrl) {
      setError('Please select an image file or enter a valid Image URL.');
      setUploadingGallery(false);
      return;
    }

    try {
      const res = await fetch(`${API_URL}/gallery`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          title: galleryTitle,
          category: galleryCategory,
          url: finalUrl,
          desc: galleryDesc
        })
      });

      const data = await res.json();
      if (res.ok) {
        setUploadSuccess('Gallery image uploaded successfully!');
        setGalleryTitle('');
        setGalleryDesc('');
        setGalleryUrl('');
        setGalleryImageBase64('');
      } else {
        setError(data.message || 'Failed to upload gallery image.');
      }
    } catch (err) {
      console.error('Gallery upload error:', err);
      setError('Network error uploading gallery image.');
    } finally {
      setUploadingGallery(false);
    }
  };

  // Web Audio chime synthesizer (100% local, no assets download needed)
  const playNewOrderSound = () => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const now = ctx.currentTime;

      // Note 1: E5
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(659.25, now);
      gain1.gain.setValueAtTime(0.15, now);
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      osc1.start(now);
      osc1.stop(now + 0.3);

      // Note 2: A5
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(880.00, now + 0.15);
      gain2.gain.setValueAtTime(0.15, now + 0.15);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
      osc2.connect(gain2);
      gain2.connect(ctx.destination);
      osc2.start(now + 0.15);
      osc2.stop(now + 0.55);
    } catch (e) {
      console.warn('Audio Context failed to play:', e);
    }
  };

  const fetchAllData = async (isSilent = false) => {
    if (!isSilent) setLoading(true);
    try {
      // Fetch orders
      const ordersRes = await fetch(`${API_URL}/orders/admin/all`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (ordersRes.ok) {
        const ordersData = await ordersRes.json();
        setOrders(prev => {
          if (prev.length > 0 && ordersData.length > prev.length) {
            // Check if there is genuinely a new order ID
            const prevIds = prev.map(o => o._id);
            const hasNew = ordersData.some(o => !prevIds.includes(o._id));
            if (hasNew) {
              playNewOrderSound();
              setNewOrderAlert(true);
              setTimeout(() => setNewOrderAlert(false), 5500);
            }
          }
          return ordersData;
        });
      }
    } catch (err) {
      console.error('Error loading owner dashboard data:', err);
    } finally {
      if (!isSilent) setLoading(false);
    }
  };

  useEffect(() => {
    if (authLoading) return;

    if (!token || !user || user.role !== 'admin') {
      navigate('/');
      return;
    }

    // Initial load
    fetchAllData(false);

    // Poll for real-time order updates every 5 seconds
    const pollTimer = setInterval(() => {
      fetchAllData(true);
    }, 5000);

    return () => clearInterval(pollTimer);
  }, [token, user, authLoading, API_URL]);

  const handleUpdateOrderStatus = async (orderId, status, paymentStatus) => {
    try {
      const res = await fetch(`${API_URL}/orders/admin/status/${orderId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status, paymentStatus })
      });
      if (res.ok) {
        fetchAllData(true);
      }
    } catch (err) {
      console.error('Error updating order status:', err);
    }
  };



  if (authLoading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="w-10 h-10 border-4 border-coffee-gold border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!token || !user || user.role !== 'admin') {
    return (
      <div className="max-w-md mx-auto py-24 text-center space-y-4 px-4">
        <ShieldAlert className="w-12 h-12 text-red-500 mx-auto" />
        <h2 className="font-heading text-2xl font-bold text-coffee-dark dark:text-coffee-cream">Access Denied</h2>
        <p className="text-sm text-gray-400">This area is reserved for Cafe Aroma owner administration only.</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 pt-8 space-y-12">
      
      {newOrderAlert && (
        <div className="bg-coffee-gold text-coffee-dark px-6 py-4 rounded-2xl flex items-center justify-between shadow-lg font-bold text-sm animate-bounce border border-coffee-dark/10">
          <span className="flex items-center space-x-2">
            <Bell className="w-5 h-5 animate-swing" />
            <span>🔔 New order received in real-time! Sound alert played.</span>
          </span>
          <button onClick={() => setNewOrderAlert(false)} className="text-coffee-dark hover:opacity-70 text-xs font-black">✕</button>
        </div>
      )}
      {/* HEADER */}
      <section className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
        <div>
          <h1 className="font-heading text-3xl font-black text-coffee-dark dark:text-coffee-cream tracking-wide">Cafe Owner Dashboard</h1>
          <p className="text-xs text-gray-400 mt-1 font-medium">Real-time order tracker and Photo Gallery picture uploads</p>
        </div>
        <div className="flex items-center space-x-3">
          <span className="flex items-center text-xs text-green-500 font-bold bg-green-500/10 px-3 py-1.5 rounded-xl border border-green-500/20">
            <span className="w-2 h-2 bg-green-500 rounded-full mr-1.5 animate-ping"></span>
            Live Polling Active
          </span>
        </div>
      </section>

      {/* OWNER DASHBOARD OVERVIEW COUNTERS */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Orders */}
        <div className="bg-coffee-card dark:bg-coffee-darkcard border border-coffee-brown/10 dark:border-coffee-brown/20 rounded-2xl p-6 shadow-sm flex items-center space-x-4">
          <div className="bg-blue-500/10 p-3 rounded-xl text-blue-500 border border-blue-500/20">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Total Orders</span>
            <span className="text-xl font-bold text-coffee-dark dark:text-coffee-cream">{orders.length} Orders</span>
          </div>
        </div>

        {/* Pending Orders */}
        <div className="bg-coffee-card dark:bg-coffee-darkcard border border-coffee-brown/10 dark:border-coffee-brown/20 rounded-2xl p-6 shadow-sm flex items-center space-x-4">
          <div className="bg-yellow-500/10 p-3 rounded-xl text-yellow-600 border border-yellow-500/20">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Pending</span>
            <span className="text-xl font-bold text-coffee-dark dark:text-coffee-cream">
              {orders.filter(o => o.status === 'New Order' || o.status === 'Accepted').length} Orders
            </span>
          </div>
        </div>

        {/* Preparing Orders */}
        <div className="bg-coffee-card dark:bg-coffee-darkcard border border-coffee-brown/10 dark:border-coffee-brown/20 rounded-2xl p-6 shadow-sm flex items-center space-x-4">
          <div className="bg-orange-500/10 p-3 rounded-xl text-orange-500 border border-orange-500/20">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Preparing</span>
            <span className="text-xl font-bold text-coffee-dark dark:text-coffee-cream">
              {orders.filter(o => o.status === 'Preparing').length} Orders
            </span>
          </div>
        </div>

        {/* Completed Orders */}
        <div className="bg-coffee-card dark:bg-coffee-darkcard border border-coffee-brown/10 dark:border-coffee-brown/20 rounded-2xl p-6 shadow-sm flex items-center space-x-4">
          <div className="bg-green-500/10 p-3 rounded-xl text-green-500 border border-green-500/20">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Completed</span>
            <span className="text-xl font-bold text-coffee-dark dark:text-coffee-cream">
              {orders.filter(o => o.status === 'Completed').length} Orders
            </span>
          </div>
        </div>
      </section>

      {/* TAB NAVIGATION CONTROLS */}
      <section className="flex overflow-x-auto pb-2 border-b border-coffee-brown/10 dark:border-coffee-brown/20 space-x-6">
        {[
          { key: 'orders', label: 'Real-Time Orders' },
          { key: 'gallery', label: 'Upload Gallery Picture' }
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`pb-3 text-xs font-bold tracking-wider uppercase border-b-2 transition-all shrink-0 ${
              activeTab === tab.key
                ? 'border-coffee-gold text-coffee-gold font-extrabold'
                : 'border-transparent text-gray-400 hover:text-coffee-dark dark:hover:text-coffee-cream'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </section>

      {/* TAB CONTENT PANELS */}
      <section className="relative min-h-[300px]">
        {loading ? (
          <p className="text-center text-gray-400 py-20">Refreshing dashboard files...</p>
        ) : (
          <div>
            
            {/* REAL-TIME ORDERS PANEL */}
            {activeTab === 'orders' && (
              <div className="bg-white dark:bg-coffee-darkcard border border-coffee-brown/10 dark:border-coffee-brown/20 rounded-3xl overflow-hidden shadow-sm overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-coffee-dark text-coffee-cream border-b border-coffee-gold/25 uppercase font-bold tracking-wide">
                      <th className="p-4">Order ID / Date</th>
                      <th className="p-4">Items Summary</th>
                      <th className="p-4">Contact Detail</th>
                      <th className="p-4">Amount</th>
                      <th className="p-4">Order Status</th>
                      <th className="p-4">Payment</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-coffee-brown/10 dark:divide-coffee-brown/20 text-coffee-dark dark:text-coffee-cream">
                    {orders.length === 0 ? (
                      <tr>
                        <td colSpan="6" className="text-center py-10 text-gray-400">No customer orders placed yet.</td>
                      </tr>
                    ) : (
                      orders.map(order => (
                        <tr key={order._id} className="hover:bg-stone-50 dark:hover:bg-zinc-800/40">
                          <td className="p-4 space-y-1">
                            <span className="font-bold block font-mono text-[10px]">{order._id}</span>
                            <span className="text-[10px] text-gray-400">{new Date(order.createdAt).toLocaleDateString()}</span>
                          </td>
                          <td className="p-4">
                            <div className="max-w-xs space-y-0.5">
                              {order.items.map((it, idx) => (
                                <span key={idx} className="block text-[11px] font-medium text-gray-550 truncate">
                                  {it.menuItem?.name || 'Item...'} <span className="font-black text-coffee-gold">x{it.quantity}</span>
                                </span>
                              ))}
                            </div>
                          </td>
                          <td className="p-4 space-y-1">
                            <span className="font-semibold block">{order.phone}</span>
                            <span className="text-gray-455 block max-w-xs truncate">{order.address}</span>
                          </td>
                          <td className="p-4 font-bold text-coffee-dark dark:text-coffee-cream">₹{order.finalAmount}</td>
                          <td className="p-4">
                            <select
                              value={order.status}
                              onChange={(e) => handleUpdateOrderStatus(order._id, e.target.value, order.paymentStatus)}
                              className="bg-stone-100 dark:bg-zinc-800 border-none rounded-lg p-1.5 text-[10px] font-bold outline-none text-coffee-dark dark:text-coffee-cream focus:ring-1 focus:ring-coffee-gold"
                            >
                              <option value="New Order">New Order</option>
                              <option value="Accepted">Accepted</option>
                              <option value="Preparing">Preparing</option>
                              <option value="Ready for Pickup">Ready for Pickup</option>
                              <option value="Out for Delivery">Out for Delivery</option>
                              <option value="Completed">Completed</option>
                              <option value="Cancelled">Cancelled</option>
                            </select>
                          </td>
                          <td className="p-4">
                            <select
                              value={order.paymentStatus}
                              onChange={(e) => handleUpdateOrderStatus(order._id, order.status, e.target.value)}
                              className={`border-none rounded-lg p-1.5 text-[10px] font-bold outline-none focus:ring-1 focus:ring-coffee-gold ${
                                order.paymentStatus === 'Paid'
                                  ? 'bg-green-500/10 text-green-600'
                                  : 'bg-yellow-500/10 text-yellow-600'
                              }`}
                            >
                              <option value="Pending">Pending</option>
                              <option value="Paid">Paid</option>
                              <option value="Failed">Failed</option>
                            </select>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            )}

            {/* UPLOAD GALLERY PICTURE PANEL */}
            {activeTab === 'gallery' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fadeIn">
                {/* Upload Form */}
                <form onSubmit={handleUploadGallery} className="bg-white dark:bg-[#1C1210] border border-coffee-brown/10 dark:border-coffee-brown/25 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
                  <div className="space-y-1">
                    <h3 className="font-heading text-lg font-black text-coffee-dark dark:text-coffee-cream">Upload Cafe Picture</h3>
                    <p className="text-xs text-gray-400">Add photos dynamically to the customer-facing Photo Gallery page</p>
                  </div>
                  <div className="h-0.5 w-12 bg-coffee-gold rounded-full" />
                  
                  {uploadSuccess && (
                    <div className="bg-green-500/10 border border-green-500/20 text-green-600 dark:text-green-400 p-3.5 rounded-xl text-xs font-semibold text-center">
                      ✓ {uploadSuccess}
                    </div>
                  )}

                  {error && (
                    <div className="bg-red-500/10 border border-red-500/20 text-red-650 dark:text-red-400 p-3.5 rounded-xl text-xs font-semibold text-center animate-shake">
                      ✕ {error}
                    </div>
                  )}

                  <div className="space-y-4 text-xs text-coffee-dark dark:text-coffee-cream">
                    <div className="space-y-1">
                      <label className="font-bold text-coffee-dark/70 dark:text-coffee-cream/70 block">Picture Title</label>
                      <input
                        type="text"
                        required
                        value={galleryTitle}
                        onChange={(e) => setGalleryTitle(e.target.value)}
                        placeholder="e.g. Latte Art Masterpiece"
                        className="bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-zinc-800 rounded-xl p-3 w-full outline-none focus:border-coffee-gold text-coffee-dark dark:text-coffee-cream"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-coffee-dark/70 dark:text-coffee-cream/70 block">Category</label>
                      <select
                        value={galleryCategory}
                        onChange={(e) => setGalleryCategory(e.target.value)}
                        className="bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-zinc-800 rounded-xl p-3 w-full outline-none focus:border-coffee-gold text-coffee-dark dark:text-coffee-cream font-bold"
                      >
                        <option value="Coffee">Coffee</option>
                        <option value="Food">Food</option>
                        <option value="Interior">Interior</option>
                        <option value="Events">Events</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-coffee-dark/70 dark:text-coffee-cream/70 block">Image Source</label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-stone-50/50 dark:bg-zinc-900/40 p-4 rounded-2xl border border-coffee-brown/10">
                        <div className="space-y-1.5">
                          <span className="text-[10px] text-gray-400 font-bold block uppercase tracking-wider">Option A: Upload Image File</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleGalleryFileChange}
                            className="text-xs text-gray-400 file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-[10px] file:font-bold file:bg-coffee-dark file:text-coffee-gold hover:file:bg-coffee-brown file:cursor-pointer"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <span className="text-[10px] text-gray-400 font-bold block uppercase tracking-wider">Option B: Remote Image URL</span>
                          <input
                            type="url"
                            value={galleryUrl}
                            onChange={(e) => {
                              setGalleryUrl(e.target.value);
                              setGalleryImageBase64('');
                            }}
                            placeholder="https://images.unsplash.com/..."
                            className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-zinc-800 rounded-xl p-2 w-full outline-none focus:border-coffee-gold text-coffee-dark dark:text-coffee-cream text-[10px]"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-coffee-dark/70 dark:text-coffee-cream/70 block">Description</label>
                      <textarea
                        value={galleryDesc}
                        onChange={(e) => setGalleryDesc(e.target.value)}
                        placeholder="Provide a brief description of the photo..."
                        rows="3"
                        className="bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-zinc-800 rounded-xl p-3 w-full outline-none focus:border-coffee-gold text-coffee-dark dark:text-coffee-cream resize-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={uploadingGallery}
                    className="w-full bg-coffee-dark hover:bg-coffee-brown text-coffee-gold py-3.5 rounded-xl text-xs font-bold tracking-wider transition-colors disabled:opacity-50 border border-coffee-gold/15 flex justify-center items-center shadow-md shadow-coffee-gold/5"
                  >
                    {uploadingGallery ? (
                      <div className="w-5 h-5 border-2 border-coffee-gold border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      <span>Upload Picture to Gallery</span>
                    )}
                  </button>
                </form>

                {/* Preview Box */}
                <div className="flex flex-col justify-center items-center p-6 border border-dashed border-coffee-brown/25 dark:border-coffee-brown/40 rounded-3xl bg-stone-50/50 dark:bg-zinc-900/10 space-y-4">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Live Gallery Item Preview</span>
                  
                  <div className="relative rounded-3xl overflow-hidden shadow-xl border border-coffee-brown/10 dark:border-coffee-brown/25 w-full max-w-sm aspect-square bg-[#221715] flex items-center justify-center">
                    {(galleryUrl || galleryImageBase64) ? (
                      <img
                        src={galleryUrl || galleryImageBase64}
                        alt="Preview"
                        className="w-full h-full object-cover animate-pulse-slow"
                      />
                    ) : (
                      <div className="text-center p-6 text-gray-500">
                        <span className="block text-2xl mb-1">📷</span>
                        <span className="text-[10px] uppercase font-bold tracking-wider">No Image Selected</span>
                      </div>
                    )}

                    <div className="absolute inset-0 bg-black/60 flex flex-col justify-end p-5 text-white">
                      <span className="text-[9px] text-coffee-gold font-bold tracking-widest uppercase mb-1">
                        {galleryCategory}
                      </span>
                      <h4 className="font-heading font-black text-base tracking-wide truncate">
                        {galleryTitle || 'Your Title Here'}
                      </h4>
                      <p className="text-[10px] text-gray-300 italic line-clamp-2 mt-1">
                        {galleryDesc || '"Describe your picture here..."'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

          </div>
        )}
      </section>

    </div>
  );
};

export default AdminDashboard;
