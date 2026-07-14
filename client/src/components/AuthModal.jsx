import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, User, ShieldCheck, KeyRound, ArrowLeft, RefreshCw, Key, Smartphone } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const AuthModal = ({ isOpen, onClose }) => {
  const { login, sendOtp, verifyOtp } = useAuth();
  
  // Auth Modes: 'client' (OTPless Mobile) or 'admin' (Password)
  const [authMode, setAuthMode] = useState('client'); 
  const [isLogin, setIsLogin] = useState(true);
  const [phone, setPhone] = useState('');
  const [username, setUsername] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  
  // OTP specific states
  const [step, setStep] = useState('details'); // 'details' or 'otp'
  const [otp, setOtp] = useState(new Array(6).fill(''));
  const [timer, setTimer] = useState(60);
  const [devOtp, setDevOtp] = useState('');

  // Admin password states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // General UI states
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const inputsRef = useRef([]);

  // Reset states on modal open/close
  useEffect(() => {
    if (isOpen) {
      setStep('details');
      setPhone('');
      setEmail('');
      setUsername('');
      setClientEmail('');
      setPassword('');
      setOtp(new Array(6).fill(''));
      setDevOtp('');
      setError('');
      setLoading(false);
    }
  }, [isOpen]);

  // Countdown timer for OTP resend
  useEffect(() => {
    if (step !== 'otp' || timer === 0) return;
    const interval = setInterval(() => {
      setTimer(prev => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [step, timer]);

  if (!isOpen) return null;

  // Trigger Send OTP for passwordless client login/signup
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
      setError(err.message || 'Failed to send OTP code. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Trigger verification and token retrieval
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
      onClose(); // Close modal on success
    } catch (err) {
      setError(err.message || 'OTP verification failed. Please check the code.');
    } finally {
      setLoading(false);
    }
  };

  // Handles standard password auth for admins
  const handleAdminSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      onClose();
    } catch (err) {
      setError(err.message || 'Admin login failed. Invalid credentials.');
    } finally {
      setLoading(false);
    }
  };

  // OTP inputs handling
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Box */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="bg-white dark:bg-[#1C1210] rounded-3xl overflow-hidden shadow-2xl border border-coffee-brown/20 max-w-sm w-full relative z-10 p-6 space-y-6"
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-coffee-dark dark:hover:text-coffee-cream transition-colors p-1 rounded-full hover:bg-stone-100 dark:hover:bg-zinc-800"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Section */}
        <div className="text-center space-y-1 pt-4">
          <div className="bg-coffee-gold/15 w-12 h-12 rounded-2xl flex items-center justify-center mx-auto border border-coffee-gold/20">
            {step === 'otp' ? (
              <ShieldCheck className="w-6 h-6 text-coffee-gold" />
            ) : authMode === 'admin' ? (
              <KeyRound className="w-6 h-6 text-coffee-gold" />
            ) : (
              <Smartphone className="w-6 h-6 text-coffee-gold" />
            )}
          </div>
          <h3 className="font-heading text-xl font-black text-coffee-dark dark:text-coffee-cream">
            {step === 'otp'
              ? 'Enter Verification Code'
              : authMode === 'admin'
              ? 'Cafe Owner Portal'
              : isLogin
              ? 'Passwordless Login'
              : 'Passwordless Sign Up'}
          </h3>
          <p className="text-xs text-gray-400 max-w-[85%] mx-auto leading-relaxed">
            {step === 'otp'
              ? `We've sent a 6-digit OTP code to ${phone}`
              : authMode === 'admin'
              ? 'Log in using your registered administrative credentials'
              : isLogin
              ? 'No passwords needed. Just enter your mobile number.'
              : 'Create a profile instantly using secure mobile OTP validation.'}
          </p>
        </div>

        {/* Error Notification */}
        {error && (
          <div className="bg-red-50 dark:bg-red-950/20 text-red-650 dark:text-red-400 p-3 rounded-xl text-[10px] font-bold border border-red-500/20 text-center animate-shake">
            ✕ {error}
          </div>
        )}

        {/* Sandbox Dev OTP banner */}
        {step === 'otp' && devOtp && (
          <div className="bg-coffee-card dark:bg-coffee-darkcard border border-coffee-gold/30 border-dashed rounded-xl p-3 text-center">
            <span className="text-[10px] text-gray-400 font-bold block uppercase tracking-wider mb-0.5">Sandbox Dev OTP (SMS Inactive)</span>
            <span className="text-lg font-black tracking-widest text-coffee-gold">{devOtp}</span>
          </div>
        )}

        {/* Render Form Steps */}
        {authMode === 'client' ? (
          // CLIENT AUTHENTICATION (PASSWORDLESS OTP)
          step === 'details' ? (
            <form onSubmit={handleSendOtp} className="space-y-4">
               {!isLogin && (
                 <>
                   <div>
                     <label className="text-[10px] font-bold text-coffee-dark/70 dark:text-coffee-cream/70 block mb-1">Full Name</label>
                     <div className="relative">
                       <User className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
                       <input
                         type="text"
                         required
                         value={username}
                         onChange={(e) => setUsername(e.target.value)}
                         placeholder="e.g. John Doe"
                         className="bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-xs w-full outline-none focus:border-coffee-gold text-coffee-dark dark:text-coffee-cream"
                       />
                     </div>
                   </div>

                   <div>
                     <label className="text-[10px] font-bold text-coffee-dark/70 dark:text-coffee-cream/70 block mb-1">Email Address</label>
                     <div className="relative">
                       <Mail className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
                       <input
                         type="email"
                         required
                         value={clientEmail}
                         onChange={(e) => setClientEmail(e.target.value)}
                         placeholder="e.g. john.doe@example.com"
                         className="bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-xs w-full outline-none focus:border-coffee-gold text-coffee-dark dark:text-coffee-cream"
                       />
                     </div>
                   </div>
                 </>
               )}

              <div>
                <label className="text-[10px] font-bold text-coffee-dark/70 dark:text-coffee-cream/70 block mb-1">Mobile Number</label>
                <div className="relative">
                  <Smartphone className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').substring(0, 12))}
                    placeholder="e.g. 9876543210"
                    className="bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-xs w-full outline-none focus:border-coffee-gold text-coffee-dark dark:text-coffee-cream"
                  />
                </div>
                <span className="text-[9px] text-gray-400 block mt-1 leading-normal">
                  If Twilio is not configured, check your server console log terminal to fetch the generated OTP.
                </span>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-coffee-dark hover:bg-coffee-brown text-coffee-gold py-3 rounded-xl text-xs font-bold tracking-wider transition-colors disabled:opacity-50 border border-coffee-gold/15 flex justify-center items-center"
              >
                {loading ? (
                  <div className="w-4 h-4 border-2 border-coffee-gold border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <span>Send Verification OTP</span>
                )}
              </button>

              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-[10px] text-coffee-medium hover:text-coffee-gold dark:text-coffee-cream/60 dark:hover:text-coffee-gold font-bold transition-all"
                >
                  {isLogin ? "Don't have an account? Sign Up" : 'Already have an account? Sign In'}
                </button>
              </div>
            </form>
          ) : (
            // OTP VERIFICATION STEP
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div 
                className="flex justify-between space-x-1.5 px-0.5"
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
                    className="w-10 h-12 text-center text-lg font-black rounded-xl border border-stone-200 dark:border-zinc-800 bg-stone-50 dark:bg-stone-900 focus:border-coffee-gold outline-none text-coffee-dark dark:text-coffee-cream"
                  />
                ))}
              </div>

              <button
                type="submit"
                disabled={loading || otp.some(d => !d)}
                className="w-full bg-coffee-dark hover:bg-coffee-brown text-coffee-gold py-3 rounded-xl text-xs font-bold tracking-wider transition-colors disabled:opacity-50 border border-coffee-gold/15 flex justify-center items-center"
              >
                {loading ? (
                  <div className="w-4 h-4 border-2 border-coffee-gold border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <span>Verify & Authenticate</span>
                )}
              </button>

              <div className="flex justify-between items-center text-[10px] pt-2">
                <button
                  type="button"
                  onClick={() => setStep('details')}
                  className="text-gray-400 hover:text-coffee-dark dark:hover:text-coffee-cream flex items-center space-x-1"
                >
                  <ArrowLeft className="w-3 h-3" />
                  <span>Change Number</span>
                </button>

                {timer > 0 ? (
                  <span className="text-gray-450">Resend in <span className="text-coffee-gold font-bold">{timer}s</span></span>
                ) : (
                  <button
                    type="button"
                    onClick={handleResendOtp}
                    className="text-coffee-medium hover:text-coffee-gold dark:text-coffee-cream/75 dark:hover:text-coffee-gold font-bold flex items-center space-x-1"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Resend OTP</span>
                  </button>
                )}
              </div>
            </form>
          )
        ) : (
          // ADMIN LOGIN (PASSWORD FLOW)
          <form onSubmit={handleAdminSubmit} className="space-y-4">
            <div>
              <label className="text-[10px] font-bold text-coffee-dark/70 dark:text-coffee-cream/70 block mb-1">Admin Email</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@cafearoma.com"
                  className="bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-xs w-full outline-none focus:border-coffee-gold text-coffee-dark dark:text-coffee-cream"
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] font-bold text-coffee-dark/70 dark:text-coffee-cream/70 block mb-1">Password</label>
              <div className="relative">
                <Key className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-xs w-full outline-none focus:border-coffee-gold text-coffee-dark dark:text-coffee-cream"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-coffee-dark hover:bg-coffee-brown text-coffee-gold py-3 rounded-xl text-xs font-bold tracking-wider transition-colors disabled:opacity-50 border border-coffee-gold/15 flex justify-center items-center"
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-coffee-gold border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <span>Sign In as Admin</span>
              )}
            </button>
          </form>
        )}

        {/* Portal Switching Link */}
        <div className="border-t border-coffee-brown/10 pt-4 text-center">
          <button
            type="button"
            onClick={() => {
              setAuthMode(authMode === 'client' ? 'admin' : 'client');
              setStep('details');
              setError('');
            }}
            className="text-[10px] text-coffee-gold hover:underline font-bold"
          >
            {authMode === 'client' ? '🔑 Access Administrator Portal' : '☕ Return to Customer Login'}
          </button>
        </div>

      </motion.div>
    </div>
  );
};

export default AuthModal;
