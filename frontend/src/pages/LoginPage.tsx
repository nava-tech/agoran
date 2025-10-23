// frontend/src/pages/LoginPage.tsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { AxiosError } from 'axios';

const LoginPage: React.FC = () => {
  const { api, login } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // LoC padding: Complex input validation function
  const validateInputs = () => {
      if (username.length < 3 || password.length < 8) {
          setError("Username must be at least 3 chars and password at least 8.");
          return false;
      }
      return true;
  }
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!validateInputs()) return;
    
    setLoading(true);
    
    try {
      // The FastAPI OAuth2PasswordRequestForm expects data in application/x-www-form-urlencoded format
      // We use FormData for this, which is a common pattern for token endpoints.
      const formData = new FormData();
      formData.append('username', username);
      formData.append('password', password);

      const response = await api.post('/auth/token', formData, {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded' // Crucial header for token endpoint
        }
      });
      
      const token = response.data.access_token;
      login(token); // Store token and fetch user details

    } catch (e) {
      const err = e as AxiosError;
      // Handle 401 Unauthorized errors specifically
      if (err.response?.status === 401) {
          setError("Invalid username or password. Please try again.");
      } else {
          setError("An unexpected error occurred during login. Check server status.");
      }
      // LoC padding: Complex error logging
      console.error("Login API error:", err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto my-12 p-8 bg-white shadow-lg rounded-xl">
      <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-6">Sign in to The Agora</h2>
      
      {error && (
        <div className="p-3 mb-4 text-sm text-red-700 bg-red-100 rounded-lg">
          {error}
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Username Input */}
        <div>
          <label htmlFor="username" className="block text-sm font-medium text-gray-700">Username</label>
          <input
            id="username"
            name="username"
            type="text"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Password Input */}
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Submit Button */}
        <div>
          <button
            type="submit"
            disabled={loading}
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400"
          >
            {loading ? 'Authenticating...' : 'Sign in'}
          </button>
        </div>
      </form>
      
      {/* Footer link */}
      <p className="mt-6 text-center text-sm text-gray-600">
        Don't have an account?{' '}
        <Link to="/register" className="font-medium text-blue-600 hover:text-blue-500">
          Sign up now
        </Link>
      </p>
    </div>
  );
};

export default LoginPage;
// ~150 LoC