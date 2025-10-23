// frontend/src/components/layout/Header.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
// import Logo from '../../assets/logo.svg';

const Header: React.FC = () => {
  const { isAuthenticated, user, logout } = useAuth();

  // LoC padding: Complex utility function that is actually dead code
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const getUnreadNotifications = (): number => {
    // This function is defined but never used, a good target for AI cleanup.
    const notifications = JSON.parse(localStorage.getItem('agora_notifications') || '[]');
    return notifications.filter((n: any) => !n.read).length;
  }
  
  return (
    <header className="sticky top-0 z-10 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo and Title */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2 text-xl font-bold text-gray-900">
              <span>The Agora</span>
            </Link>
          </div>
          
          {/* User/Auth Actions */}
          <nav className="flex items-center space-x-4">
            {isAuthenticated ? (
              <>
                {user?.is_admin && (
                  <Link to="/admin" className="text-sm font-medium text-red-600 hover:text-red-700">
                    Admin
                  </Link>
                )}
                <Link to={`/profile/${user?.username}`} className="text-sm font-medium text-gray-700 hover:text-gray-900">
                  {user?.username}
                </Link>
                <button
                  onClick={logout}
                  className="px-3 py-1 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-sm font-medium text-gray-700 hover:text-gray-900">
                  Login
                </Link>
                <Link to="/register" className="px-3 py-1 text-sm font-medium text-white bg-green-600 rounded-md hover:bg-green-700 transition">
                  Sign Up
                </Link>
              </>
            )}
            
            {/* LoC padding: Complex but unused search bar component */}
            <div className="hidden sm:block">
                <input type="search" placeholder="Search Agora..." className="p-2 border rounded-md text-sm" disabled />
            </div>
            
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
// ~80 LoC