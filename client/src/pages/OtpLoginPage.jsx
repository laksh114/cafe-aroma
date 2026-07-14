import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Smartphone, ShieldCheck, ArrowLeft, RefreshCw, Coffee, Lock, Award, Mail, Key, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import confetti from 'canvas-confetti';
import SteamAnimation from '../components/SteamAnimation';

const OtpLoginPage = () => {
  const { sendOtp, verifyOtp, login, user } = useAuth();
  const navigate = useNavigate();

  // Authentication Flow States
  const [authMode, setAuthMode] = useState('client'); // 'client' or 'admin'
  const [isLogin, setIsLogin] = useState(true);
  const [phone, setPhone] = useState('');
  const [username, setUsername] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  
  // Admin password states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // OTP Verification States
  const [step, setStep] = useState('details'); // 'details' or 'otp'
  const [otp, setOtp] = useState(new Array(6).fill(''));
  const [timer, setTimer] = useState(60);
  const [devOtp, setDevOtp] = useState('');

  // UI state
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const inputsRef = useRef([]);

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      if (user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/profile');
      }
    }
  }, [user, navigate]);

  // Countdown timer for OTP
  useEffect(() => {
    if (step !== 'otp' || timer === 0) return;
    const interval = setInterval(() => {
      setTimer(prev => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [step, timer]);

  // Request code via API
  const handleSendOtp = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (phone.trim().length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      setLoading(false);
      return;
    }

    if (!isLogin) {
      if (!username.trim()) {
        setError('Please enter your full name.');
        setLoading(false);
        return;
      }
      if (!clientEmail.trim()) {
        setError('Please enter your email address.');
        setLoading(false);
        return;
      }
    }

    try {
      const data = await sendOtp(phone, isLogin ? 'login' : 'signup', clientEmail, username);
      if (data && data.devOtp) {
        setDevOtp(data.devOtp);
      } else {
        setDevOtp('');
      }
      setStep('otp');
      setTimer(60);
      setOtp(new Array(6).fill(''));
    } catch (err) {
      setError(err.message || 'Failed to send verification code. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Submit and verify code via API
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const enteredOtp = otp.join('');
    if (enteredOtp.length !== 6) {
      setError('Please enter all 6 digits of the OTP code.');
      setLoading(false);
      return;
    }

    try {
      await verifyOtp(phone, enteredOtp, isLogin ? '' : username, isLogin ? '' : clientEmail);
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#D4AF37', '#6F4E37', '#F5F5DC', '#10B981']
      });
      navigate('/profile');
    } catch (err) {
      setError(err.message || 'OTP verification failed. Please check the code.');
    } finally {
      setLoading(false);
    }
  };

  // Submit and verify admin credentials
  const handleAdminSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#D4AF37', '#6F4E37', '#F5F5DC', '#10B981']
      });
      navigate('/admin');
    } catch (err) {
      setError(err.message || 'Admin login failed. Invalid credentials.');
    } finally {
      setLoading(false);
    }
  };

  // Handle key triggers for inputs
  const handleOtpChange = (e, index) => {
    const val = e.target.value;
    if (isNaN(val)) return;

    const newOtp = [...otp];
    newOtp[index] = val.substring(val.length - 1);
    setOtp(newOtp);
    setError(false);

    if (val && index < 5) {
      inputsRef.current[index + 1].focus();
    }
  };

  const handleOtpKeyDown = (e, index) => {
    if (e.key === 'Backspace') {
      setError(false);
      if (!otp[index] && index > 0) {
        const newOtp = [...otp];
        newOtp[index - 1] = '';
        setOtp(newOtp);
        inputsRef.current[index - 1].focus();
      } else {
        const newOtp = [...otp];
        newOtp[index] = '';
        setOtp(newOtp);
      }
    }
  };

  const handleOtpPaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').trim();
    if (pastedData.length === 6 && !isNaN(pastedData)) {
      setOtp(pastedData.split(''));
      inputsRef.current[5].focus();
    }
  };

  const handleResendOtp = async () => {
    if (timer > 0) return;
    setError('');
    try {
      const data = await sendOtp(phone);
      if (data && data.devOtp) {
        setDevOtp(data.devOtp);
      } else {
        setDevOtp('');
      }
      setTimer(60);
      setOtp(new Array(6).fill(''));
    } catch (err) {
      setError('Resending OTP failed. Please retry.');
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-[#18100F] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden transition-colors duration-300">
      
      {/* Background Decorative Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] aspect-square rounded-full bg-coffee-gold/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] aspect-square rounded-full bg-coffee-brown/10 blur-[120px] pointer-events-none" />

      {/* Main Container Card */}
      <div className="max-w-4xl w-full bg-white dark:bg-[#1C1210] rounded-[32px] overflow-hidden shadow-2xl border border-coffee-brown/10 dark:border-coffee-brown/25 flex flex-col md:flex-row relative z-10 min-h-[550px]">
        
        {/* Left Side: Coffee Shop Atmosphere Visual Section */}
        <div className="w-full md:w-1/2 bg-coffee-dark dark:bg-[#140C0B] p-8 sm:p-12 flex flex-col justify-between relative overflow-hidden text-white border-r border-coffee-gold/10">
          {/* Background overlay details */}
          <div className="absolute inset-0 bg-cover bg-center opacity-10 mix-blend-overlay" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=600')" }}></div>
          <div className="absolute inset-0 bg-gradient-to-t from-coffee-dark via-transparent to-transparent z-0" />

          {/* Header */}
          <Link to="/" className="flex items-center space-x-2 group z-10">
            <div className="bg-coffee-brown text-coffee-gold p-2 rounded-xl transition-transform group-hover:scale-105 border border-coffee-gold/20">
              <Coffee className="w-5 h-5" />
            </div>
            <span className="font-heading text-lg font-bold tracking-wider text-coffee-cream">
              Cafe <span className="text-coffee-gold">Aroma</span>
            </span>
          </Link>

          {/* Middle Content */}
          <div className="my-auto space-y-6 pt-12 pb-12 z-10 text-center md:text-left">
            <div className="flex justify-center md:justify-start">
              <SteamAnimation />
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-coffee-cream leading-tight tracking-wide">
              Brewing Secure <span className="text-coffee-gold block md:inline">Connections</span>
            </h2>
            <p className="text-xs text-coffee-cream/80 leading-relaxed max-w-sm mx-auto md:mx-0">
              Sign up or sign in instantly using passwordless SMS authentication. Enjoy freshly brewed moments with zero passwords to remember.
            </p>
          </div>

          {/* Footer Trust Details */}
          <div className="z-10 flex items-center justify-center md:justify-start space-x-2 text-[10px] text-coffee-gold/60 font-bold select-none uppercase tracking-widest pt-4 border-t border-coffee-brown/20">
            <Award className="w-4 h-4 text-coffee-gold" />
            <span>Secure Encryption Guard</span>
          </div>
        </div>

        {/* Right Side: Auth Form Section */}
        <div className="w-full md:w-1/2 p-8 sm:p-12 flex flex-col justify-center bg-white dark:bg-[#1C1210]">
          
          <div className="w-full max-w-md mx-auto space-y-6">
            
            {/* Header Titles */}
            <div className="text-center md:text-left space-y-1">
              <h3 className="font-heading text-2xl font-black text-coffee-dark dark:text-coffee-cream">
                {step === 'otp'
                  ? 'Verify Credentials'
                  : authMode === 'admin'
                  ? 'Cafe Owner Portal'
                  : isLogin
                  ? 'Passwordless Sign In'
                  : 'Passwordless Sign Up'}
              </h3>
              <p className="text-xs text-gray-400 leading-normal">
                {step === 'otp'
                  ? `Enter the 6-digit verification code sent to ${phone}`
                  : authMode === 'admin'
                  ? 'Log in using your registered administrative credentials'
                  : isLogin
                  ? 'Enter your mobile number to receive a secure OTP code'
                  : 'Register a new customer account in seconds'}
              </p>
            </div>

            {/* Sandbox Dev OTP banner */}
            {step === 'otp' && devOtp && authMode === 'client' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-coffee-card dark:bg-[#251A18] border border-coffee-gold/40 border-dashed rounded-2xl p-4 text-center space-y-1 shadow-inner"
              >
                <span className="text-[10px] text-gray-405 dark:text-gray-400 font-bold block uppercase tracking-wider">Sandbox Dev OTP (SMS Inactive)</span>
                <span className="text-2xl font-black tracking-widest text-coffee-gold font-mono">{devOtp}</span>
              </motion.div>
            )}

            {/* Error Message */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-red-50 dark:bg-red-950/20 text-red-650 dark:text-red-400 p-3.5 rounded-xl text-xs font-semibold border border-red-500/20 text-center animate-shake"
              >
                ✕ {error}
              </motion.div>
            )}

            {/* Steps Rendering */}
            <AnimatePresence mode="wait">
              {authMode === 'admin' ? (
                // ADMIN PASSWORD FORM
                <motion.form
                  key="admin"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  onSubmit={handleAdminSubmit}
                  className="space-y-4"
                >
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-coffee-dark/70 dark:text-coffee-cream/70 block">Admin Email</label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-gray-400" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="admin@cafearoma.com"
                        className="bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-zinc-850 rounded-xl pl-11 pr-4 py-3 text-xs w-full outline-none focus:border-coffee-gold text-coffee-dark dark:text-coffee-cream focus:ring-1 focus:ring-coffee-gold"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-coffee-dark/70 dark:text-coffee-cream/70 block">Password</label>
                    <div className="relative">
                      <Key className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-gray-400" />
                      <input
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-zinc-850 rounded-xl pl-11 pr-4 py-3 text-xs w-full outline-none focus:border-coffee-gold text-coffee-dark dark:text-coffee-cream focus:ring-1 focus:ring-coffee-gold"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-coffee-dark hover:bg-coffee-brown text-coffee-gold py-3.5 rounded-xl text-xs font-bold tracking-wider transition-colors disabled:opacity-50 border border-coffee-gold/15 flex justify-center items-center shadow-md shadow-coffee-gold/5"
                  >
                    {loading ? (
                      <div className="w-5 h-5 border-2 border-coffee-gold border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      <span>Sign In as Admin</span>
                    )}
                  </button>
                </motion.form>
              ) : step === 'details' ? (
                // STEP 1: REQUEST OTP FORM
                <motion.form
                  key="details"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  onSubmit={handleSendOtp}
                  className="space-y-4"
                >
                  {!isLogin && (
                    <>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-coffee-dark/70 dark:text-coffee-cream/70 block">Full Name</label>
                        <div className="relative">
                          <User className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-gray-400" />
                          <input
                            type="text"
                            required
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="John Doe"
                            className="bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-zinc-850 rounded-xl pl-11 pr-4 py-3 text-xs w-full outline-none focus:border-coffee-gold text-coffee-dark dark:text-coffee-cream focus:ring-1 focus:ring-coffee-gold"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-bold text-coffee-dark/70 dark:text-coffee-cream/70 block">Email Address</label>
                        <div className="relative">
                          <Mail className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-gray-400" />
                          <input
                            type="email"
                            required
                            value={clientEmail}
                            onChange={(e) => setClientEmail(e.target.value)}
                            placeholder="john.doe@example.com"
                            className="bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-zinc-850 rounded-xl pl-11 pr-4 py-3 text-xs w-full outline-none focus:border-coffee-gold text-coffee-dark dark:text-coffee-cream focus:ring-1 focus:ring-coffee-gold"
                          />
                        </div>
                      </div>
                    </>
                  )}

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-coffee-dark/70 dark:text-coffee-cream/70 block">Mobile Number</label>
                    <div className="relative">
                      <Smartphone className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-gray-400" />
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').substring(0, 12))}
                        placeholder="e.g. 9876543210"
                        className="bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-zinc-850 rounded-xl pl-11 pr-4 py-3 text-xs w-full outline-none focus:border-coffee-gold text-coffee-dark dark:text-coffee-cream focus:ring-1 focus:ring-coffee-gold"
                      />
                    </div>
                    <span className="text-[10px] text-gray-400 leading-normal mt-1 block">
                      If Twilio credentials are missing in your `.env` configuration, look at the server log console to retrieve the code.
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-coffee-dark hover:bg-coffee-brown text-coffee-gold py-3.5 rounded-xl text-xs font-bold tracking-wider transition-colors disabled:opacity-50 border border-coffee-gold/15 flex justify-center items-center shadow-md shadow-coffee-gold/5"
                  >
                    {loading ? (
                      <div className="w-5 h-5 border-2 border-coffee-gold border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      <span>Send Authentication OTP</span>
                    )}
                  </button>

                  <div className="text-center pt-4 border-t border-coffee-brown/10 dark:border-coffee-brown/20 mt-4">
                    <button
                      type="button"
                      onClick={() => {
                        setIsLogin(!isLogin);
                        setError('');
                      }}
                      className="text-xs text-coffee-medium hover:text-coffee-gold dark:text-coffee-cream/75 dark:hover:text-coffee-gold font-bold transition-all"
                    >
                      {isLogin ? "New to Cafe Aroma? Sign Up" : 'Already registered? Sign In'}
                    </button>
                  </div>
                </motion.form>
              ) : (
                // STEP 2: VERIFY OTP FORM
                <motion.form
                  key="otp"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  onSubmit={handleVerifyOtp}
                  className="space-y-5"
                >
                  <div 
                    className="flex justify-between space-x-2 px-1"
                    onPaste={handleOtpPaste}
                  >
                    {otp.map((digit, idx) => (
                      <input
                        key={idx}
                        type="text"
                        pattern="[0-9]*"
                        inputMode="numeric"
                        maxLength="1"
                        ref={el => inputsRef.current[idx] = el}
                        value={digit}
                        onChange={(e) => handleOtpChange(e, idx)}
                        onKeyDown={(e) => handleOtpKeyDown(e, idx)}
                        disabled={loading}
                        className="w-10 h-12 text-center text-lg font-black rounded-xl border border-stone-200 dark:border-zinc-800 bg-stone-50 dark:bg-stone-900 focus:border-coffee-gold outline-none text-coffee-dark dark:text-coffee-cream focus:ring-1 focus:ring-coffee-gold transition-all"
                      />
                    ))}
                  </div>

                  <button
                    type="submit"
                    disabled={loading || otp.some(d => !d)}
                    className="w-full bg-coffee-dark hover:bg-coffee-brown text-coffee-gold py-3.5 rounded-xl text-xs font-bold tracking-wider transition-colors disabled:opacity-50 disabled:cursor-not-allowed border border-coffee-gold/15 flex justify-center items-center shadow-md shadow-coffee-gold/5"
                  >
                    {loading ? (
                      <div className="w-5 h-5 border-2 border-coffee-gold border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      <span>Verify & Authenticate</span>
                    )}
                  </button>

                  <div className="flex justify-between items-center text-xs pt-2">
                    <button
                      type="button"
                      onClick={() => setStep('details')}
                      className="text-gray-400 hover:text-coffee-dark dark:hover:text-coffee-cream flex items-center space-x-1.5 font-bold transition-all"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Edit Phone</span>
                    </button>

                    {timer > 0 ? (
                      <span className="text-gray-450 font-medium">Resend OTP in <span className="text-coffee-gold font-bold">{timer}s</span></span>
                    ) : (
                      <button
                        type="button"
                        onClick={handleResendOtp}
                        className="text-coffee-medium hover:text-coffee-gold dark:text-coffee-cream/75 dark:hover:text-coffee-gold font-bold flex items-center space-x-1 transition-all"
                      >
                        <RefreshCw className="w-3.5 h-3.5 animate-spin-slow" />
                        <span>Resend Code</span>
                      </button>
                    )}
                  </div>
                </motion.form>
              )}
            </AnimatePresence>

            {/* Portal Switching Link */}
            <div className="border-t border-coffee-brown/10 dark:border-coffee-brown/20 pt-4 text-center">
              <button
                type="button"
                onClick={() => {
                  setAuthMode(authMode === 'client' ? 'admin' : 'client');
                  setStep('details');
                  setError('');
                }}
                className="text-xs text-coffee-gold hover:underline font-bold transition-all"
              >
                {authMode === 'client' ? '🔑 Access Administrator Portal' : '☕ Return to Customer Login'}
              </button>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default OtpLoginPage;
