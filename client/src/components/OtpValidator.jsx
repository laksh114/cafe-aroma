import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, X, RefreshCw } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const OtpValidator = ({ isOpen, onClose, onSuccess, phone }) => {
  const { sendOtp, verifyOtp } = useAuth();
  const length = 6;
  const [otp, setOtp] = useState(new Array(length).fill(''));
  const [error, setError] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [timer, setTimer] = useState(30);
  const [resending, setResending] = useState(false);
  const [loading, setLoading] = useState(false);
  const [devOtp, setDevOtp] = useState('');
  const inputsRef = useRef([]);

  const triggerSendOtp = async () => {
    try {
      setResending(true);
      setError(false);
      setErrorMsg('');
      const data = await sendOtp(phone);
      if (data && data.devOtp) {
        setDevOtp(data.devOtp);
      } else {
        setDevOtp('');
      }
      setOtp(new Array(length).fill(''));
      setTimer(30);
    } catch (err) {
      setError(true);
      setErrorMsg(err.message || 'Failed to send verification OTP code.');
    } finally {
      setResending(false);
    }
  };

  // Trigger send OTP on open
  useEffect(() => {
    if (isOpen && phone) {
      setDevOtp('');
      triggerSendOtp();
    }
  }, [isOpen, phone]);

  // Countdown timer for resending
  useEffect(() => {
    if (!isOpen || timer === 0) return;
    const interval = setInterval(() => {
      setTimer(prev => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isOpen, timer]);

  if (!isOpen) return null;

  const handleChange = (e, index) => {
    const val = e.target.value;
    if (isNaN(val)) return; // Only allow numbers

    const newOtp = [...otp];
    newOtp[index] = val.substring(val.length - 1);
    setOtp(newOtp);
    setError(false);

    // Auto focus next input
    if (val && index < length - 1) {
      inputsRef.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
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

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').trim();
    if (pastedData.length === length && !isNaN(pastedData)) {
      const newOtp = pastedData.split('');
      setOtp(newOtp);
      inputsRef.current[length - 1].focus();
    }
  };

  const handleVerify = async () => {
    const enteredCode = otp.join('');
    if (enteredCode.length !== length) {
      setError(true);
      setErrorMsg('Please enter all 6 digits.');
      return;
    }

    setLoading(true);
    setError(false);
    setErrorMsg('');

    try {
      await verifyOtp(phone, enteredCode);
      onSuccess();
    } catch (err) {
      setError(true);
      setErrorMsg(err.message || 'Invalid verification OTP code. Please try again.');
      if (navigator.vibrate) navigator.vibrate(200);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      {/* Modal Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="bg-white dark:bg-[#1C1210] rounded-3xl overflow-hidden shadow-2xl border border-coffee-brown/20 max-w-sm w-full relative z-10 p-6 space-y-6"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-coffee-dark dark:hover:text-coffee-cream p-1 rounded-full hover:bg-stone-100 dark:hover:bg-zinc-800"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <div className="text-center space-y-1.5 pt-4">
          <div className="bg-coffee-gold/15 w-12 h-12 rounded-2xl flex items-center justify-center mx-auto border border-coffee-gold/20">
            <ShieldCheck className="w-6 h-6 text-coffee-gold" />
          </div>
          <h3 className="font-heading text-xl font-black text-coffee-dark dark:text-coffee-cream">Secure Transaction OTP</h3>
          <p className="text-xs text-gray-400 max-w-[85%] mx-auto">
            We have sent a 6-digit transaction validation code to mobile number <span className="font-bold text-coffee-gold">{phone}</span>.
          </p>
        </div>

        {/* Sandbox Dev OTP banner */}
        {devOtp && (
          <div className="bg-coffee-card dark:bg-coffee-darkcard border border-coffee-gold/30 border-dashed rounded-xl p-3 text-center">
            <span className="text-[10px] text-gray-400 font-bold block uppercase tracking-wider mb-0.5">Sandbox Dev OTP (SMS Inactive)</span>
            <span className="text-lg font-black tracking-widest text-coffee-gold">{devOtp}</span>
          </div>
        )}

        {/* Input Boxes */}
        <div 
          className={`flex justify-between space-x-2 px-1 ${error ? 'animate-shake' : ''}`}
          onPaste={handlePaste}
        >
          {otp.map((digit, idx) => (
            <input
              key={idx}
              type="text"
              pattern="[0-9]*"
              inputMode="numeric"
              maxLength="1"
              disabled={loading}
              ref={el => inputsRef.current[idx] = el}
              value={digit}
              onChange={(e) => handleChange(e, idx)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`w-11 h-12 text-center text-lg font-black rounded-xl border outline-none transition-all ${
                error
                  ? 'border-red-500 bg-red-500/5 focus:border-red-500 text-red-650'
                  : digit
                  ? 'border-coffee-gold bg-coffee-gold/5 focus:border-coffee-gold text-coffee-dark dark:text-coffee-gold'
                  : 'border-stone-200 dark:border-zinc-800 bg-stone-50 dark:bg-stone-900 focus:border-coffee-gold text-coffee-dark dark:text-coffee-cream'
              }`}
            />
          ))}
        </div>

        {/* Info Helper */}
        <span className="text-[9px] text-gray-400 text-center block leading-relaxed mt-1">
          If Twilio is not configured, check your server console log terminal to fetch the generated OTP.
        </span>

        {/* Error message */}
        {error && (
          <p className="text-center text-[10px] font-bold text-red-500 animate-pulse">
            ✕ {errorMsg}
          </p>
        )}

        {/* Actions */}
        <div className="space-y-4 pt-2">
          <button
            onClick={handleVerify}
            disabled={loading || otp.some(d => !d)}
            className="w-full bg-coffee-dark hover:bg-coffee-brown text-coffee-gold py-3.5 rounded-xl text-xs font-bold tracking-wider transition-colors disabled:opacity-50 disabled:cursor-not-allowed border border-coffee-gold/15 flex justify-center items-center"
          >
            {loading ? (
              <div className="w-4.5 h-4.5 border-2 border-coffee-gold border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <span>Verify & Confirm Transaction</span>
            )}
          </button>

          {/* Resend details */}
          <div className="text-center">
            {timer > 0 ? (
              <span className="text-xs text-gray-400">
                Resend code in <span className="font-bold text-coffee-gold">{timer}s</span>
              </span>
            ) : (
              <button
                onClick={triggerSendOtp}
                disabled={resending}
                className="text-xs text-coffee-medium hover:text-coffee-gold dark:text-coffee-cream dark:hover:text-coffee-gold transition-colors font-bold flex items-center justify-center mx-auto space-x-1"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${resending ? 'animate-spin' : ''}`} />
                <span>Resend OTP Code</span>
              </button>
            )}
          </div>
        </div>

      </motion.div>
    </div>
  );
};

export default OtpValidator;
