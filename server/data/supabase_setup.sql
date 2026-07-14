-- SQL SETUP SCRIPT FOR CAFE AROMA TABLES IN SUPABASE (POSTGRESQL)
-- Copy and run this script in the Supabase SQL Editor (https://supabase.com/dashboard/project/_/sql)

-- 1. Create MenuItem table
CREATE TABLE IF NOT EXISTS "MenuItem" (
  _id TEXT PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  price NUMERIC NOT NULL,
  category TEXT NOT NULL,
  image TEXT NOT NULL,
  isAvailable BOOLEAN DEFAULT true,
  rating NUMERIC DEFAULT 5,
  reviewsCount INTEGER DEFAULT 0
);

-- 2. Create User table
CREATE TABLE IF NOT EXISTS "User" (
  _id TEXT PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  username TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  phone TEXT,
  password TEXT NOT NULL,
  role TEXT DEFAULT 'user',
  favorites JSONB DEFAULT '[]'::jsonb
);

-- 3. Create Order table
CREATE TABLE IF NOT EXISTS "Order" (
  _id TEXT PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  "user" TEXT NOT NULL,
  items JSONB DEFAULT '[]'::jsonb,
  totalAmount NUMERIC NOT NULL,
  discountAmount NUMERIC DEFAULT 0,
  finalAmount NUMERIC NOT NULL,
  status TEXT DEFAULT 'New Order',
  paymentMethod TEXT NOT NULL,
  paymentStatus TEXT DEFAULT 'Pending',
  paymentId TEXT,
  address TEXT NOT NULL,
  phone TEXT NOT NULL
);

-- 4. Create Reservation table
CREATE TABLE IF NOT EXISTS "Reservation" (
  _id TEXT PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  fullName TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  date TEXT NOT NULL,
  time TEXT NOT NULL,
  guests INTEGER NOT NULL,
  specialRequests TEXT DEFAULT '',
  status TEXT DEFAULT 'Pending',
  tableNumber TEXT,
  "user" TEXT
);

-- 5. Create Review table
CREATE TABLE IF NOT EXISTS "Review" (
  _id TEXT PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  username TEXT NOT NULL,
  rating INTEGER NOT NULL,
  comment TEXT NOT NULL
);

-- 6. Create Gallery table
CREATE TABLE IF NOT EXISTS "Gallery" (
  _id TEXT PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  url TEXT NOT NULL,
  "desc" TEXT DEFAULT ''
);

-- OPTIONAL: Seed initial default items if needed (You can also seed from the backend model)
INSERT INTO "User" (_id, username, email, password, role)
VALUES ('ehp26k29umqizk9a5', 'Admin Aroma', 'admin@cafearoma.com', '$2a$10$Izr79RhvYBLuRcVpUCz9PO3Fq3SueCnUxkasqJUVOT2WrmasVv282', 'admin')
ON CONFLICT (_id) DO NOTHING;
