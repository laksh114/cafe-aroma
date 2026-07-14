const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');

let isMongoDBConnected = false;
let isSupabaseConnected = false;
let supabaseClient = null;
let dbConnectionPromise = null;

const connectDB = () => {
  if (dbConnectionPromise) {
    return dbConnectionPromise;
  }

  dbConnectionPromise = (async () => {
    // 1. Check if Supabase credentials exist and are not default placeholders
    if (
      process.env.SUPABASE_URL && 
      process.env.SUPABASE_URL !== 'YOUR_SUPABASE_URL_HERE' && 
      process.env.SUPABASE_KEY && 
      process.env.SUPABASE_KEY !== 'YOUR_SUPABASE_ANON_KEY_HERE'
    ) {
      try {
        supabaseClient = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);
        isSupabaseConnected = true;
        console.log('Supabase (PostgreSQL) adapter connected successfully!');
        return; // Use Supabase, skip MongoDB check
      } catch (err) {
        console.warn('Failed to initialize Supabase client:', err.message);
      }
    }

    // 2. Fall back to MongoDB check
    const mongoURI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/cafe_aroma';
    try {
      mongoose.set('strictQuery', false);
      await mongoose.connect(mongoURI, {
        serverSelectionTimeoutMS: 2000 // Wait max 2s to decide
      });
      isMongoDBConnected = true;
      console.log('MongoDB connected successfully!');
    } catch (error) {
      isMongoDBConnected = false;
      console.warn('MongoDB connection failed. Falling back to local JSON database storage.');
      
      const dataDir = path.join(__dirname, '../data');
      if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
      }
    }
  })();

  return dbConnectionPromise;
};

module.exports = {
  connectDB,
  getIsConnected: () => isMongoDBConnected,
  getIsSupabaseConnected: () => isSupabaseConnected,
  getSupabaseClient: () => supabaseClient
};

