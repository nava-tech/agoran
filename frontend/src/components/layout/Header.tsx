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
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-neutral-200 shadow-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Logo and Title */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-secondary-600 rounded-xl flex items-center justify-center shadow-soft group-hover:shadow-medium transition-all duration-200">
                <span className="text-white font-bold text-lg">A</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                The Agora
              </span>
            </Link>
          </div>

          {/* User/Auth Actions */}
          <nav className="flex items-center space-x-3">
            {isAuthenticated ? (
              <>
                {user?.is_admin && (
                  <Link
                    to="/admin"
                    className="px-3 py-1.5 text-sm font-medium text-danger-600 hover:text-danger-700 hover:bg-danger-50 rounded-lg transition-all duration-200"
                  >
                    Admin
                  </Link>
                )}
                <Link
                  to={`/profile/${user?.username}`}
                  className="px-3 py-1.5 text-sm font-medium text-neutral-700 hover:text-neutral-900 hover:bg-neutral-100 rounded-lg transition-all duration-200"
                >
                  {user?.username}
                </Link>
                <button
                  onClick={logout}
                  className="px-4 py-1.5 text-sm font-medium text-white bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg hover:from-primary-600 hover:to-primary-700 shadow-soft hover:shadow-medium transition-all duration-200"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-3 py-1.5 text-sm font-medium text-neutral-700 hover:text-neutral-900 hover:bg-neutral-100 rounded-lg transition-all duration-200"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-1.5 text-sm font-medium text-white bg-gradient-to-r from-success-500 to-success-600 rounded-lg hover:from-success-600 hover:to-success-700 shadow-soft hover:shadow-medium transition-all duration-200"
                >
                  Sign Up
                </Link>
              </>
            )}

            {/* Search bar - disabled for now */}
            <div className="hidden sm:block">
              <input
                type="search"
                placeholder="Search Agora..."
                className="px-4 py-1.5 border border-neutral-300 rounded-lg text-sm bg-neutral-50 focus:bg-white focus:border-primary-400 focus:ring-2 focus:ring-primary-200 transition-all duration-200"
                disabled
              />
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
// ~80 LoC