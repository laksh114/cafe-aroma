import { createContext, useState, useEffect, useContext } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [loading, setLoading] = useState(true);

  const API_URL = import.meta.env.VITE_API_URL || '/api';

  useEffect(() => {
    const loadUser = async () => {
      if (!token) {
        setUser(null);
        setLoading(false);
        return;
      }

      try {
        const res = await fetch(`${API_URL}/users/profile`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        
        if (res.ok) {
          const userData = await res.json();
          setUser(userData);
        } else {
          // Token expired or invalid
          localStorage.removeItem('token');
          setToken('');
          setUser(null);
        }
      } catch (err) {
        console.error('Error loading user profile:', err);
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, [token]);

  const login = async (email, password) => {
    const res = await fetch(`${API_URL}/users/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.message || 'Login failed.');
    }

    localStorage.setItem('token', data.token);
    setToken(data.token);
    setUser({
      username: data.username,
      email: data.email,
      role: data.role,
      favorites: []
    });
    return data;
  };

  const signup = async (username, email, password) => {
    const res = await fetch(`${API_URL}/users/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, email, password })
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.message || 'Registration failed.');
    }

    localStorage.setItem('token', data.token);
    setToken(data.token);
    setUser({
      username: data.username,
      email: data.email,
      role: data.role,
      favorites: []
    });
    return data;
  };

  const sendOtp = async (phone, mode = 'login', email = '', username = '') => {
    const res = await fetch(`${API_URL}/users/otp-send`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone, mode, email, username })
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.message || 'Failed to send OTP.');
    }
    return data; // contains { message, otp }
  };

  const verifyOtp = async (phone, otp, username = '', email = '') => {
    const res = await fetch(`${API_URL}/users/otp-verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone, otp, username, email })
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.message || 'OTP verification failed.');
    }

    localStorage.setItem('token', data.token);
    setToken(data.token);
    setUser({
      _id: data._id,
      username: data.username,
      email: data.email,
      role: data.role,
      favorites: data.favorites || []
    });
    return data;
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken('');
    setUser(null);
  };

  const toggleFavorite = async (itemId) => {
    if (!token) return false;
    try {
      const res = await fetch(`${API_URL}/users/favorites`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ itemId })
      });

      if (res.ok) {
        const data = await res.json();
        setUser(prev => ({
          ...prev,
          favorites: data.favorites
        }));
        return true;
      }
    } catch (err) {
      console.error('Error toggling favorite:', err);
    }
    return false;
  };

  const value = {
    user,
    token,
    loading,
    login,
    signup,
    sendOtp,
    verifyOtp,
    logout,
    toggleFavorite,
    API_URL
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
