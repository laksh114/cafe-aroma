const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET || 'cafearomasecretkey',
    { expiresIn: '7d' }
  );
};

const registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    
    if (!username || !email || !password) {
      return res.status(400).json({ message: 'Please provide username, email, and password.' });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists with this email address.' });
    }

    const hashedPassword = bcrypt.hashSync(password, 10);
    const user = await User.create({
      username,
      email,
      password: hashedPassword,
      role: 'user',
      favorites: []
    });

    const token = generateToken(user);
    res.status(201).json({
      token,
      username: user.username,
      email: user.email,
      role: user.role
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error during registration.', error: error.message });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Please provide email and password.' });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid email or password.' });
    }

    const isMatch = bcrypt.compareSync(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid email or password.' });
    }

    const token = generateToken(user);
    res.json({
      token,
      username: user.username,
      email: user.email,
      role: user.role
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error during login.', error: error.message });
  }
};

const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }
    
    res.json({
      _id: user._id,
      username: user.username,
      email: user.email,
      role: user.role,
      favorites: user.favorites || []
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error fetching profile.', error: error.message });
  }
};

const toggleFavorite = async (req, res) => {
  try {
    const { itemId } = req.body;
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    let favorites = user.favorites || [];
    const index = favorites.indexOf(itemId);

    if (index === -1) {
      // Add favorite
      await User.findByIdAndUpdate(req.user.id, { $push: { favorites: itemId } });
      favorites.push(itemId);
      res.json({ message: 'Item added to favorites.', favorites });
    } else {
      // Remove favorite
      await User.findByIdAndUpdate(req.user.id, { $pull: { favorites: itemId } });
      favorites.splice(index, 1);
      res.json({ message: 'Item removed from favorites.', favorites });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error updating favorites.', error: error.message });
  }
};

const getAllCustomers = async (req, res) => {
  try {
    const users = await User.find({ role: 'user' });
    const formatted = users.map(u => ({
      _id: u._id,
      username: u.username,
      email: u.email,
      createdAt: u.createdAt
    }));
    res.json(formatted);
  } catch (error) {
    res.status(500).json({ message: 'Server error fetching customers list.', error: error.message });
  }
};

const https = require('https');
const querystring = require('querystring');

const sendTwilioSMS = (toNumber, message) => {
  return new Promise((resolve) => {
    const accountSid = process.env.TWILIO_ACCOUNT_SID;
    const authToken = process.env.TWILIO_AUTH_TOKEN;
    const fromNumber = process.env.TWILIO_FROM_NUMBER;

    if (!accountSid || !authToken || !fromNumber) {
      console.log(`[SMS GATEWAY LOG] Twilio configuration missing. Code printed in console.`);
      return resolve({ success: false, reason: 'Config missing' });
    }

    const postData = querystring.stringify({
      To: toNumber,
      From: fromNumber,
      Body: message
    });

    const options = {
      hostname: 'api.twilio.com',
      port: 443,
      path: `/2010-04-01/Accounts/${accountSid}/Messages.json`,
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Content-Length': Buffer.byteLength(postData),
        'Authorization': 'Basic ' + Buffer.from(accountSid + ':' + authToken).toString('base64')
      }
    };

    const req = https.request(options, (res) => {
      let body = '';
      res.setEncoding('utf8');
      res.on('data', (chunk) => { body += chunk; });
      res.on('end', () => {
        if (res.statusCode === 201 || res.statusCode === 200) {
          console.log(`[SMS GATEWAY LOG] SMS successfully sent to ${toNumber} via Twilio.`);
          resolve({ success: true });
        } else {
          console.warn(`[SMS GATEWAY LOG] Twilio returned error status: ${res.statusCode}. Body: ${body}`);
          resolve({ success: false, reason: `Status ${res.statusCode}` });
        }
      });
    });

    req.on('error', (e) => {
      console.error(`[SMS GATEWAY LOG] Twilio connection error: ${e.message}`);
      resolve({ success: false, reason: e.message });
    });

    req.write(postData);
    req.end();
  });
};

const otpStore = {};

const sendOTP = async (req, res) => {
  try {
    const { phone, mode, email, username } = req.body;
    if (!phone) {
      return res.status(400).json({ message: 'Mobile number is required.' });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    
    let formattedPhone = phone.trim();
    if (!formattedPhone.startsWith('+')) {
      if (formattedPhone.length === 10) {
        formattedPhone = '+91' + formattedPhone;
      } else {
        formattedPhone = '+' + formattedPhone;
      }
    }

    // Validate account status depending on mode
    const userExists = await User.findOne({ phone: formattedPhone });
    if (mode === 'signup') {
      if (userExists) {
        return res.status(400).json({ message: 'An account with this mobile number already exists. Please Sign In.' });
      }
      if (!username || !username.trim()) {
        return res.status(400).json({ message: 'Full Name is required for registration.' });
      }
      if (!email || !email.trim()) {
        return res.status(400).json({ message: 'Email Address is required for registration.' });
      }
      // Check if email already registered
      const emailExists = await User.findOne({ email: email.trim() });
      if (emailExists) {
        return res.status(400).json({ message: 'An account with this email address already exists.' });
      }
    } else {
      // mode === 'login'
      if (!userExists) {
        return res.status(400).json({ message: 'No account found with this mobile number. Please Sign Up.' });
      }
    }

    otpStore[formattedPhone] = {
      otp,
      attempts: 0,
      expires: Date.now() + 5 * 60 * 1000
    };

    console.log(`\n==============================================`);
    console.log(`[OTP TERMINAL LOG]`);
    console.log(`Phone: ${formattedPhone}`);
    console.log(`OTP Code: ${otp}`);
    console.log(`==============================================\n`);

    const messageText = `Cafe Aroma: Your verification OTP is ${otp}. Do not share it with anyone.`;
    const smsResult = await sendTwilioSMS(formattedPhone, messageText);

    res.json({ 
      message: smsResult.success 
        ? 'Verification OTP sent to your mobile via SMS.' 
        : 'Verification OTP generated. Check server console logs if Twilio is not configured.',
      devOtp: smsResult.success ? undefined : otp
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error sending OTP.', error: error.message });
  }
};

const verifyOTP = async (req, res) => {
  try {
    const { phone, otp, username, email } = req.body;
    if (!phone || !otp) {
      return res.status(400).json({ message: 'Mobile number and OTP code are required.' });
    }

    let formattedPhone = phone.trim();
    if (!formattedPhone.startsWith('+')) {
      if (formattedPhone.length === 10) {
        formattedPhone = '+91' + formattedPhone;
      } else {
        formattedPhone = '+' + formattedPhone;
      }
    }

    const record = otpStore[formattedPhone];
    if (!record) {
      return res.status(400).json({ message: 'No OTP requested for this mobile number.' });
    }

    if (Date.now() > record.expires) {
      delete otpStore[formattedPhone];
      return res.status(400).json({ message: 'OTP code has expired. Please request a new one.' });
    }

    if (record.otp !== otp) {
      record.attempts = (record.attempts || 0) + 1;
      if (record.attempts >= 3) {
        delete otpStore[formattedPhone];
        return res.status(400).json({ message: 'Too many incorrect attempts. This OTP has been invalidated. Please request a new one.' });
      }
      return res.status(400).json({ message: `Invalid verification OTP code. ${3 - record.attempts} attempt(s) remaining.` });
    }

    delete otpStore[formattedPhone];

    let user = await User.findOne({ phone: formattedPhone });
    if (!user) {
      const cleanPhone = formattedPhone.replace('+', '');
      const finalEmail = email ? email.trim() : `${cleanPhone}@cafearoma.com`;
      const finalUsername = username ? username.trim() : `User-${cleanPhone.slice(-4)}`;

      // Double check if email already registered
      let emailUser = await User.findOne({ email: finalEmail });
      if (emailUser) {
        return res.status(400).json({ message: 'Email address is already registered to another account.' });
      }

      const randomPassword = bcrypt.hashSync(Math.random().toString(), 10);
      user = await User.create({
        username: finalUsername,
        email: finalEmail,
        phone: formattedPhone,
        password: randomPassword,
        role: 'user',
        favorites: []
      });
    }

    const token = generateToken(user);
    res.json({
      token,
      _id: user._id,
      username: user.username,
      email: user.email,
      phone: user.phone,
      role: user.role,
      favorites: user.favorites || []
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error verifying OTP.', error: error.message });
  }
};

module.exports = {
  registerUser,
  loginUser,
  getUserProfile,
  toggleFavorite,
  getAllCustomers,
  sendOTP,
  verifyOTP
};
