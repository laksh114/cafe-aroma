import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CreditCard, Smartphone, Check, X, Shield, QrCode } from 'lucide-react';

const MockRazorpayModal = ({ isOpen, onClose, amount, onSuccess }) => {
  const [method, setMethod] = useState('card'); // 'card', 'upi', 'netbanking'
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');

  // Card form state
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardName, setCardName] = useState('');

  // UPI state
  const [upiId, setUpiId] = useState('');

  // Netbanking state
  const [bank, setBank] = useState('');

  if (!isOpen) return null;

  const handleCardNumberChange = (e) => {
    // Format card number: xxxx xxxx xxxx xxxx
    const val = e.target.value.replace(/\D/g, '').substring(0, 16);
    const matches = val.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length > 0) {
      setCardNumber(parts.join(' '));
    } else {
      setCardNumber(val);
    }
  };

  const handleExpiryChange = (e) => {
    // Format expiry: MM/YY
    const val = e.target.value.replace(/\D/g, '').substring(0, 4);
    if (val.length >= 2) {
      setCardExpiry(val.substring(0, 2) + '/' + val.substring(2));
    } else {
      setCardExpiry(val);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Validations
    if (method === 'card') {
      const cleanNum = cardNumber.replace(/\s/g, '');
      if (cleanNum.length !== 16) {
        setError('Please enter a valid 16-digit card number.');
        return;
      }
      if (cardExpiry.length !== 5) {
        setError('Please enter expiry in MM/YY format.');
        return;
      }
      if (cardCvv.length !== 3) {
        setError('Please enter a 3-digit CVV code.');
        return;
      }
      if (!cardName.trim()) {
        setError('Please enter cardholder name.');
        return;
      }
    } else if (method === 'upi') {
      if (!upiId.includes('@') || upiId.length < 5) {
        setError('Please enter a valid UPI ID (e.g. user@okaxis).');
        return;
      }
    } else if (method === 'netbanking') {
      if (!bank) {
        setError('Please select your bank.');
        return;
      }
    }

    setProcessing(true);

    // Simulate payment transaction request delay
    setTimeout(() => {
      setProcessing(false);
      const fakePaymentId = 'pay_' + Math.random().toString(36).substring(2, 11) + Date.now().toString(36);
      onSuccess(fakePaymentId);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm" onClick={onClose} />

      {/* Razorpay Modal container */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.95 }}
        className="bg-[#0B1530] text-white rounded-2xl shadow-2xl border border-blue-500/10 max-w-md w-full overflow-hidden relative z-10 font-sans"
      >
        {/* Header */}
        <div className="bg-[#0f1d44] px-6 py-4 flex justify-between items-center border-b border-blue-900/40">
          <div className="flex items-center space-x-2">
            <span className="bg-blue-600 text-white text-[10px] font-black tracking-widest px-2 py-0.5 rounded-sm uppercase">Razorpay</span>
            <span className="text-xs text-slate-400">Secure Checkout</span>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-1 rounded-full hover:bg-slate-800 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Merchant Banner */}
        <div className="bg-[#122352] px-6 py-4 flex justify-between items-center">
          <div>
            <h4 className="text-sm font-bold tracking-wide text-white">Cafe Aroma</h4>
            <p className="text-[10px] text-blue-300">Order ID: od_{Math.floor(100000 + Math.random() * 900000)}</p>
          </div>
          <div className="text-right">
            <span className="text-[10px] text-slate-400 block">Amount to Pay</span>
            <span className="text-lg font-extrabold text-blue-400">₹{amount}</span>
          </div>
        </div>

        <div className="flex min-h-[280px]">
          {/* Sidebar Tabs */}
          <div className="w-1/3 bg-[#0a1126] border-r border-blue-950/60 p-2 flex flex-col space-y-1">
            <button
              onClick={() => { setMethod('card'); setError(''); }}
              className={`flex flex-col items-center justify-center py-3.5 rounded-xl text-center transition-all ${
                method === 'card' ? 'bg-blue-600/10 border border-blue-500/30 text-blue-400' : 'text-slate-400 hover:bg-slate-900/50'
              }`}
            >
              <CreditCard className="w-5 h-5 mb-1.5" />
              <span className="text-[10px] font-bold">Cards</span>
            </button>

            <button
              onClick={() => { setMethod('upi'); setError(''); }}
              className={`flex flex-col items-center justify-center py-3.5 rounded-xl text-center transition-all ${
                method === 'upi' ? 'bg-blue-600/10 border border-blue-500/30 text-blue-400' : 'text-slate-400 hover:bg-slate-900/50'
              }`}
            >
              <QrCode className="w-5 h-5 mb-1.5" />
              <span className="text-[10px] font-bold">UPI / QR</span>
            </button>

            <button
              onClick={() => { setMethod('netbanking'); setError(''); }}
              className={`flex flex-col items-center justify-center py-3.5 rounded-xl text-center transition-all ${
                method === 'netbanking' ? 'bg-blue-600/10 border border-blue-500/30 text-blue-400' : 'text-slate-400 hover:bg-slate-900/50'
              }`}
            >
              <Smartphone className="w-5 h-5 mb-1.5" />
              <span className="text-[10px] font-bold">Netbanking</span>
            </button>
          </div>

          {/* Form Content */}
          <div className="w-2/3 p-5 flex flex-col justify-between">
            <form onSubmit={handleSubmit} className="space-y-4">
              {method === 'card' && (
                <div className="space-y-3">
                  <div>
                    <label className="text-[9px] font-bold tracking-wider text-slate-400 block uppercase mb-1">Card Number</label>
                    <input
                      type="text"
                      placeholder="4321 8765 2345 9876"
                      value={cardNumber}
                      onChange={handleCardNumberChange}
                      required
                      className="w-full bg-[#0a1126] border border-blue-900/40 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 font-mono"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3.5">
                    <div>
                      <label className="text-[9px] font-bold tracking-wider text-slate-400 block uppercase mb-1">Expiry Date</label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        value={cardExpiry}
                        onChange={handleExpiryChange}
                        required
                        className="w-full bg-[#0a1126] border border-blue-900/40 rounded-lg px-3 py-2 text-xs text-center text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 font-mono"
                      />
                    </div>
                    <div>
                      <label className="text-[9px] font-bold tracking-wider text-slate-400 block uppercase mb-1">CVV</label>
                      <input
                        type="password"
                        placeholder="123"
                        maxLength="3"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                        required
                        className="w-full bg-[#0a1126] border border-blue-900/40 rounded-lg px-3 py-2 text-xs text-center text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 font-mono"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-[9px] font-bold tracking-wider text-slate-400 block uppercase mb-1">Cardholder Name</label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      required
                      className="w-full bg-[#0a1126] border border-blue-900/40 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 capitalize"
                    />
                  </div>
                </div>
              )}

              {method === 'upi' && (
                <div className="space-y-4">
                  <div>
                    <label className="text-[9px] font-bold tracking-wider text-slate-400 block uppercase mb-1">UPI ID</label>
                    <input
                      type="text"
                      placeholder="username@bank"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      required
                      className="w-full bg-[#0a1126] border border-blue-900/40 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 font-mono"
                    />
                    <span className="text-[9px] text-slate-500 mt-1 block">A payment notification request will be sent to your UPI App.</span>
                  </div>

                  <div className="border border-blue-900/20 bg-slate-950/20 rounded-xl p-2 flex items-center space-x-3">
                    <div className="bg-white p-1 rounded-md">
                      <div className="w-12 h-12 flex items-center justify-center text-slate-900 font-bold border border-slate-300 select-none text-[8px] text-center">MOCK QR</div>
                    </div>
                    <div className="text-[9px] text-slate-400 leading-relaxed">
                      Scan QR code on your mobile device to pay instantly.
                    </div>
                  </div>
                </div>
              )}

              {method === 'netbanking' && (
                <div className="space-y-3">
                  <label className="text-[9px] font-bold tracking-wider text-slate-400 block uppercase mb-1">Select Bank</label>
                  <select
                    value={bank}
                    onChange={(e) => setBank(e.target.value)}
                    required
                    className="w-full bg-[#0a1126] border border-blue-900/40 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="">-- Choose Bank --</option>
                    <option value="sbi">State Bank of India</option>
                    <option value="hdfc">HDFC Bank</option>
                    <option value="icici">ICICI Bank</option>
                    <option value="axis">Axis Bank</option>
                    <option value="kotak">Kotak Mahindra Bank</option>
                  </select>
                </div>
              )}

              {error && <p className="text-[10px] font-bold text-red-400">{error}</p>}

              <button
                type="submit"
                disabled={processing}
                className="w-full bg-[#2C7AFE] hover:bg-blue-600 disabled:bg-slate-700 text-white font-bold py-2.5 rounded-lg text-xs tracking-wider transition-colors flex items-center justify-center space-x-2 mt-4 shadow-md shadow-blue-500/10"
              >
                {processing ? (
                  <>
                    <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Processing Secure Payment...</span>
                  </>
                ) : (
                  <span>Pay Securely ₹{amount}</span>
                )}
              </button>
            </form>

            {/* Bottom trust footer */}
            <div className="flex items-center justify-center space-x-1 text-[8px] text-slate-500 pt-4 border-t border-blue-950/40 mt-3 select-none">
              <Shield className="w-3 h-3 text-blue-500" />
              <span>PCI-DSS Compliant 256-bit Encrypted Transaction</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default MockRazorpayModal;
