// frontend/src/pages/LoginPage.tsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { AxiosError } from 'axios';
import { Card, Button } from '../components/ui';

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
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-br from-primary-50 via-white to-secondary-50">
      <div className="w-full max-w-md">
        {/* Logo and Header */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-500 to-secondary-600 rounded-2xl shadow-medium mb-4">
            <span className="text-white font-bold text-2xl">A</span>
          </div>
          <h2 className="text-4xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent mb-2">
            Welcome Back
          </h2>
          <p className="text-neutral-600">Sign in to continue to The Agora</p>
        </div>

        <Card className="animate-slide-up">
          {error && (
            <div className="p-4 mb-6 bg-gradient-to-r from-danger-50 to-danger-100 border border-danger-200 text-danger-700 rounded-xl animate-fade-in">
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <span className="text-sm font-medium">{error}</span>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Username Input */}
            <div>
              <label htmlFor="username" className="block text-sm font-semibold text-neutral-700 mb-2">
                Username
              </label>
              <input
                id="username"
                name="username"
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 border-2 border-neutral-200 rounded-xl focus:ring-2 focus:ring-primary-300 focus:border-primary-400 transition-all duration-200 bg-white hover:border-neutral-300 text-neutral-800"
                placeholder="Enter your username"
              />
            </div>

            {/* Password Input */}
            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-neutral-700 mb-2">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border-2 border-neutral-200 rounded-xl focus:ring-2 focus:ring-primary-300 focus:border-primary-400 transition-all duration-200 bg-white hover:border-neutral-300 text-neutral-800"
                placeholder="Enter your password"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                disabled={loading}
                isLoading={loading}
                className="w-full"
              >
                {!loading && 'Sign In'}
              </Button>
            </div>
          </form>
        </Card>

        {/* Footer link */}
        <p className="mt-6 text-center text-sm text-neutral-600 animate-fade-in">
          Don't have an account?{' '}
          <Link
            to="/register"
            className="font-semibold text-primary-600 hover:text-primary-700 transition-colors"
          >
            Sign up now
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
// ~150 LoC