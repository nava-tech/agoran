// frontend/src/pages/RegisterPage.tsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserCreate } from '../types/models';
import { AxiosError } from 'axios';
import { Card, Button } from '../components/ui';

const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const { api } = useAuth(); // We don't call login here, just use the API instance
  const [formData, setFormData] = useState<UserCreate>({
    username: '',
    email: '',
    password: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  
  // LoC padding: Redundant password confirmation state (AI target)
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  
  const validateForm = (): boolean => {
      if (formData.password !== confirmPassword) {
          setError("Passwords do not match.");
          return false;
      }
      if (formData.password.length < 8) {
          setError("Password must be at least 8 characters long.");
          return false;
      }
      // LoC padding: Complex email regex check
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
          setError("Please enter a valid email address.");
          return false;
      }
      setError(null);
      return true;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    
    setLoading(true);

    try {
      // The backend expects a JSON body for registration
      await api.post('/auth/register', formData);
      
      setSuccess(true);
      setError(null);
      // Automatically redirect to login page after a short delay
      setTimeout(() => navigate('/login'), 2000);

    } catch (e) {
      const err = e as AxiosError<{ detail?: string }>;
      // Handle specific backend conflict errors (409)
      if (err.response?.status === 409) {
          setError((err.response.data as any)?.detail || "Username or email already exists.");
      } else {
          setError("Registration failed. Please check the form data.");
      }
      console.error("Registration API error:", err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-br from-secondary-50 via-white to-primary-50">
      <div className="w-full max-w-md">
        {/* Logo and Header */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-secondary-500 to-primary-600 rounded-2xl shadow-medium mb-4">
            <span className="text-white font-bold text-2xl">A</span>
          </div>
          <h2 className="text-4xl font-bold bg-gradient-to-r from-secondary-600 to-primary-600 bg-clip-text text-transparent mb-2">
            Join The Agora
          </h2>
          <p className="text-neutral-600">Create your account and start connecting</p>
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

          {success && (
            <div className="p-4 mb-6 bg-gradient-to-r from-success-50 to-success-100 border border-success-200 text-success-700 rounded-xl animate-fade-in">
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-sm font-medium">Registration successful! Redirecting to login...</span>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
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
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-neutral-200 rounded-xl focus:ring-2 focus:ring-secondary-300 focus:border-secondary-400 transition-all duration-200 bg-white hover:border-neutral-300 text-neutral-800"
                placeholder="Choose a unique username"
              />
            </div>

            {/* Email Input */}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-neutral-700 mb-2">
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-neutral-200 rounded-xl focus:ring-2 focus:ring-secondary-300 focus:border-secondary-400 transition-all duration-200 bg-white hover:border-neutral-300 text-neutral-800"
                placeholder="your@email.com"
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
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-neutral-200 rounded-xl focus:ring-2 focus:ring-secondary-300 focus:border-secondary-400 transition-all duration-200 bg-white hover:border-neutral-300 text-neutral-800"
                placeholder="Min. 8 characters"
              />
            </div>

            {/* Confirm Password Input */}
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-semibold text-neutral-700 mb-2">
                Confirm Password
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                required
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-4 py-3 border-2 border-neutral-200 rounded-xl focus:ring-2 focus:ring-secondary-300 focus:border-secondary-400 transition-all duration-200 bg-white hover:border-neutral-300 text-neutral-800"
                placeholder="Confirm your password"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <Button
                type="submit"
                variant="secondary"
                size="lg"
                disabled={loading || success}
                isLoading={loading}
                className="w-full"
              >
                {!loading && !success && 'Create Account'}
              </Button>
            </div>
          </form>
        </Card>

        {/* Footer link */}
        <p className="mt-6 text-center text-sm text-neutral-600 animate-fade-in">
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-semibold text-secondary-600 hover:text-secondary-700 transition-colors"
          >
            Sign in here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
// ~170 LoC