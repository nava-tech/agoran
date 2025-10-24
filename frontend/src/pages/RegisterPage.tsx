// frontend/src/pages/RegisterPage.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useRegistration } from '../hooks/useRegistration';

const RegisterPage: React.FC = () => {
  const { api } = useAuth();
  const {
    setConfirmPassword,
    error,
    loading,
    success,
    handleChange,
    handleSubmit,
  } = useRegistration(api);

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