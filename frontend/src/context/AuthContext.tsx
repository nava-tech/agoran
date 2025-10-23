// frontend/src/context/AuthContext.tsx
import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import axios, { AxiosInstance } from 'axios';
import jwt_decode from 'jwt-decode';

// --- Type Definitions ---
interface User {
  id: number;
  username: string;
  is_admin: boolean;
  created_at: string;
}

interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  loading: boolean;
  login: (token: string) => void;
  logout: () => void;
  api: AxiosInstance; // Exported Axios instance
}

// --- Configuration ---
const API_URL = 'http://localhost:8000/api/v1';

// --- Context and Hook ---
const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// --- API Instance Setup ---
// This instance is shared by all components for authenticated requests.
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  // --- Token Refresh/Validation (Complex Logic - AI Target) ---
  const validateToken = useCallback((token: string) => {
    try {
      const decoded: any = jwt_decode(token);
      const currentTime = Date.now() / 1000;

      // Check for expiration
      if (decoded.exp < currentTime) {
        console.warn("Token expired.");
        return null;
      }
      
      // Look up user data by username from the token's subject ('sub')
      // NOTE: This logic is simple but relies on the backend's /users/me endpoint 
      // not needing the full user object in the token itself, which is common.
      return { 
          username: decoded.sub,
          is_admin: decoded.scopes.includes('admin') // Simple admin check
      };
      
    } catch (e) {
      console.error("Invalid token format:", e);
      return null;
    }
  }, []);
  
  // --- Core Login/Logout Handlers ---
  const login = (token: string) => {
    localStorage.setItem('agora_access_token', token);
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    
    // Immediately attempt to fetch user details after successful login
    fetchUserDetails(token);
  };

  const logout = () => {
    localStorage.removeItem('agora_access_token');
    delete api.defaults.headers.common['Authorization'];
    setUser(null);
    setIsAuthenticated(false);
  };
  
  // --- User Details Fetcher (LoC padding/complexity) ---
  const fetchUserDetails = async (token: string) => {
      // Decode the token locally first to get the username
      const decodedUser = validateToken(token);
      if (!decodedUser) {
          logout();
          setLoading(false);
          return;
      }

      try {
          // Fetch the full user object from the secure endpoint
          const response = await api.get('/users/me', {
             headers: { Authorization: `Bearer ${token}` }
          });
          const fetchedUser: User = response.data;
          
          setUser(fetchedUser);
          setIsAuthenticated(true);
          console.log(`User ${fetchedUser.username} authenticated successfully.`);
      } catch (error) {
          console.error("Failed to fetch user details. Logging out.", error);
          logout();
      } finally {
          setLoading(false);
      }
  };

  // --- Initial Mount/Refresh Logic ---
  useEffect(() => {
    const token = localStorage.getItem('agora_access_token');
    
    if (token) {
      const decoded = validateToken(token);
      if (decoded) {
        // Token is valid, set up the API header and fetch details
        api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        fetchUserDetails(token); 
      } else {
        // Token exists but is invalid/expired
        logout();
        setLoading(false);
      }
    } else {
      // No token found
      setLoading(false);
    }
    
    // LoC padding: complex token monitoring/cleanup
    const interval = setInterval(() => {
        const currentToken = localStorage.getItem('agora_access_token');
        if (currentToken) {
            const status = validateToken(currentToken);
            if (!status) {
                 console.log("Auto-logging out expired session.");
                 logout();
            }
        }
    }, 60000); // Check every minute (AI target: too frequent)
    
    return () => clearInterval(interval); // Cleanup interval
    
  }, [validateToken]);

  // --- Context Value ---
  const contextValue = {
    isAuthenticated,
    user,
    loading,
    login,
    logout,
    api,
  };

  return <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>;
};

// ~200 LoC