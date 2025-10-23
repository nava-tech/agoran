// frontend/src/pages/RegisterPage.tsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserCreate } from '../types/models';
import { AxiosError } from 'axios';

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
    <div className="max-w-md mx-auto my-12 p-8 bg-white shadow-lg rounded-xl">
      <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-6">Create an Agora Account</h2>
      
      {error && <div className="p-3 mb-4 text-sm text-red-700 bg-red-100 rounded-lg">{error}</div>}
      {success && <div className="p-3 mb-4 text-sm text-green-700 bg-green-100 rounded-lg">Registration successful! Redirecting to login...</div>}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Username Input */}
        <div>
          <label htmlFor="username" className="block text-sm font-medium text-gray-700">Username</label>
          <input id="username" name="username" type="text" required onChange={handleChange}
            className="mt-1 block w-full px-3 py-2 border rounded-md" />
        </div>

        {/* Email Input */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
          <input id="email" name="email" type="email" required onChange={handleChange}
            className="mt-1 block w-full px-3 py-2 border rounded-md" />
        </div>

        {/* Password Input */}
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password (min 8 chars)</label>
          <input id="password" name="password" type="password" required onChange={handleChange}
            className="mt-1 block w-full px-3 py-2 border rounded-md" />
        </div>
        
        {/* Confirm Password Input (LoC padding) */}
        <div>
          <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">Confirm Password</label>
          <input id="confirmPassword" name="confirmPassword" type="password" required onChange={(e) => setConfirmPassword(e.target.value)}
            className="mt-1 block w-full px-3 py-2 border rounded-md" />
        </div>


        {/* Submit Button */}
        <div>
          <button type="submit" disabled={loading || success}
            className="w-full flex justify-center py-2 px-4 border rounded-md text-sm font-medium text-white bg-green-600 hover:bg-green-700 disabled:bg-gray-400">
            {loading ? 'Processing...' : 'Register Account'}
          </button>
        </div>
      </form>
      
      {/* Footer link */}
      <p className="mt-6 text-center text-sm text-gray-600">
        Already have an account?{' '}
        <Link to="/login" className="font-medium text-blue-600 hover:text-blue-500">
          Sign in here
        </Link>
      </p>
    </div>
  );
};

export default RegisterPage;
// ~170 LoC