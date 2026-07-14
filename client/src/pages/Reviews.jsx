import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, MessageSquarePlus, User, Clock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Reviews = () => {
  const { API_URL } = useAuth();
  
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Form state
  const [username, setUsername] = useState('');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const fetchReviews = async () => {
    try {
      const res = await fetch(`${API_URL}/reviews`);
      if (res.ok) {
        const data = await res.json();
        setReviews(data);
      }
    } catch (err) {
      console.error('Error loading reviews:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [API_URL]);

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!username || !comment) {
      alert('Please fill out name and review content.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(`${API_URL}/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, rating, comment })
      });

      if (res.ok) {
        setUsername('');
        setComment('');
        setRating(5);
        setSuccessMsg('Review submitted successfully! Thank you for your feedback.');
        fetchReviews(); // Refresh list
        setTimeout(() => setSuccessMsg(''), 4000);
      } else {
        alert('Could not submit review.');
      }
    } catch (err) {
      console.error('Submit review error:', err);
      alert('Failed to submit review. Server connection failed.');
    } finally {
      setSubmitting(false);
    }
  };

  // Calculate statistics
  const totalReviews = reviews.length;
  const averageRating = totalReviews > 0
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews).toFixed(1)
    : '5.0';

  const starDistribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  reviews.forEach(r => {
    const rate = Math.round(r.rating);
    if (starDistribution[rate] !== undefined) {
      starDistribution[rate]++;
    }
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 pt-8 space-y-12">
      
      {/* HEADER */}
      <section className="text-center max-w-xl mx-auto space-y-3">
        <span className="text-xs text-coffee-gold font-bold tracking-widest uppercase font-body">Feedback</span>
        <h1 className="font-heading text-4xl font-black text-coffee-dark dark:text-coffee-cream">Guest Reviews</h1>
        <div className="h-1 w-16 bg-coffee-gold mx-auto rounded-full" />
        <p className="text-sm text-gray-500 dark:text-coffee-cream/75">
          See why coffee lovers call us home. Read testimonials and share your own Cafe Aroma experience below.
        </p>
      </section>

      {/* RATING DASHBOARD */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-coffee-card dark:bg-coffee-darkcard border border-coffee-brown/10 dark:border-coffee-brown/20 rounded-3xl p-6 sm:p-8 shadow-sm">
        
        {/* Aggregated score */}
        <div className="lg:col-span-4 text-center border-b lg:border-b-0 lg:border-r border-coffee-brown/10 dark:border-coffee-brown/20 pb-6 lg:pb-0">
          <span className="text-6xl sm:text-7xl font-black text-coffee-dark dark:text-coffee-cream font-heading">{averageRating}</span>
          <div className="flex justify-center text-coffee-gold my-2">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                className={`w-5 h-5 fill-current ${
                  i < Math.round(Number(averageRating)) ? 'text-coffee-gold' : 'text-gray-300 dark:text-zinc-700'
                }`} 
              />
            ))}
          </div>
          <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Based on {totalReviews} Reviews</p>
        </div>

        {/* Progress bars */}
        <div className="lg:col-span-8 space-y-2.5 sm:px-8">
          {[5, 4, 3, 2, 1].map(stars => {
            const count = starDistribution[stars];
            const percent = totalReviews > 0 ? (count / totalReviews) * 100 : 0;
            return (
              <div key={stars} className="flex items-center text-xs text-coffee-dark dark:text-coffee-cream">
                <span className="w-12 font-bold shrink-0">{stars} Stars</span>
                <div className="flex-1 bg-stone-200 dark:bg-zinc-800 h-2.5 rounded-full overflow-hidden mx-4">
                  <div 
                    style={{ width: `${percent}%` }}
                    className="bg-coffee-gold h-full rounded-full transition-all duration-500"
                  />
                </div>
                <span className="w-8 text-right font-medium text-gray-400 shrink-0">{count}</span>
              </div>
            );
          })}
        </div>

      </section>

      {/* FORM AND LIST GRID */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Form Submission */}
        <form onSubmit={handleSubmitReview} className="lg:col-span-5 bg-coffee-card dark:bg-coffee-darkcard border border-coffee-brown/10 dark:border-coffee-brown/20 rounded-3xl p-6 shadow-sm space-y-6">
          <div className="border-b border-coffee-brown/10 dark:border-coffee-brown/20 pb-2 flex items-center space-x-2">
            <MessageSquarePlus className="w-5 h-5 text-coffee-gold" />
            <h3 className="font-heading text-lg font-bold text-coffee-dark dark:text-coffee-cream">Write a Review</h3>
          </div>

          {successMsg && (
            <p className="bg-green-50 dark:bg-green-950/20 text-green-600 dark:text-green-400 p-3.5 rounded-xl text-xs font-semibold border border-green-500/20 text-center animate-pulse">
              {successMsg}
            </p>
          )}

          <div>
            <label className="text-xs font-bold text-coffee-dark/70 dark:text-coffee-cream/70 block mb-1">Your Name</label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. Emily Watson"
              className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-zinc-800 rounded-xl px-4 py-2.5 text-sm w-full outline-none focus:border-coffee-gold text-coffee-dark dark:text-coffee-cream"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-coffee-dark/70 dark:text-coffee-cream/70 block mb-2">Select Star Rating</label>
            <div className="flex space-x-1.5">
              {[1, 2, 3, 4, 5].map(starIdx => (
                <button
                  key={starIdx}
                  type="button"
                  onClick={() => setRating(starIdx)}
                  onMouseEnter={() => setHoverRating(starIdx)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="transition-transform duration-150 active:scale-95"
                >
                  <Star 
                    className={`w-8 h-8 fill-current transition-colors duration-150 ${
                      starIdx <= (hoverRating || rating) 
                        ? 'text-coffee-gold' 
                        : 'text-stone-200 dark:text-zinc-800'
                    }`} 
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-coffee-dark/70 dark:text-coffee-cream/70 block mb-1">Review Details</label>
            <textarea
              required
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Tell us about the coffee flavor, interior ambient feel, service speed..."
              rows="4"
              className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-zinc-800 rounded-xl px-4 py-2.5 text-sm w-full outline-none focus:border-coffee-gold text-coffee-dark dark:text-coffee-cream resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-coffee-dark hover:bg-coffee-brown text-coffee-gold py-3 rounded-xl text-xs font-bold tracking-wider transition-all duration-300 border border-coffee-gold/15 flex items-center justify-center"
          >
            {submitting ? (
              <span className="w-5 h-5 border-2 border-coffee-gold border-t-transparent rounded-full animate-spin"></span>
            ) : (
              <span>Submit Review</span>
            )}
          </button>
        </form>

        {/* Reviews Listing */}
        <div className="lg:col-span-7 space-y-6 max-h-[560px] overflow-y-auto pr-2">
          {loading ? (
            <p className="text-center text-gray-400 py-10">Loading customer feedback...</p>
          ) : reviews.length === 0 ? (
            <p className="text-center text-gray-400 py-10">No reviews yet. Be the first to share your thoughts!</p>
          ) : (
            <AnimatePresence>
              {reviews.map((rev) => (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  key={rev._id}
                  className="bg-coffee-card dark:bg-coffee-darkcard border border-coffee-brown/10 dark:border-coffee-brown/20 rounded-2xl p-5 shadow-sm space-y-3 hover:border-coffee-gold/25 transition-colors"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex items-center space-x-3">
                      <div className="bg-coffee-brown text-coffee-cream p-2 rounded-full border border-coffee-gold/25">
                        <User className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <h4 className="font-heading font-extrabold text-xs text-coffee-dark dark:text-coffee-cream tracking-wide">{rev.username}</h4>
                        <div className="flex text-coffee-gold text-[10px] mt-0.5">
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i} 
                              className={`w-3.5 h-3.5 fill-current ${
                                i < rev.rating ? 'text-coffee-gold' : 'text-stone-200 dark:text-zinc-800'
                              }`} 
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <span className="text-[9px] text-gray-400 flex items-center space-x-1">
                      <Clock className="w-3 h-3" />
                      <span>{new Date(rev.createdAt).toLocaleDateString()}</span>
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-500 dark:text-coffee-cream/70 leading-relaxed font-light">
                    "{rev.comment}"
                  </p>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>

      </section>

    </div>
  );
};

export default Reviews;
