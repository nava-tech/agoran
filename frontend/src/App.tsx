// frontend/src/App.tsx
import React, { useEffect, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import PrivateRoute from './components/common/PrivateRoute';
import { useAuth } from './context/AuthContext';

// Page imports
import HomePage from './pages/HomePage';
import ProfilePage from './pages/ProfilePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import PostDetailPage from './pages/PostDetailPage';
import SettingsPage from './pages/SettingsPage';
import NotFoundPage from './pages/NotFoundPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import MessagesPage from './pages/MessagesPage';
import CommunityRulesPage from './pages/CommunityRulesPage';


const App: React.FC = () => {
  const { isAuthenticated, user, loading } = useAuth();
  
  // State for complex UI logic (AI target for simplification)
  const [showWelcomeBanner, setShowWelcomeBanner] = useState(true);

  useEffect(() => {
    // Simulate complex check for showing a banner on first load (LoC padding)
    const hasSeenBanner = localStorage.getItem('agora_banner_seen');
    if (hasSeenBanner) {
      setShowWelcomeBanner(false);
    } else if (isAuthenticated) {
        localStorage.setItem('agora_banner_seen', 'true');
        setShowWelcomeBanner(true); // Always show for new authenticated sessions (bug for AI to find)
    }
  }, [isAuthenticated]);
  
  if (loading) {
    // Simple global loading state (AI target for better component)
    return <div className="p-8 text-center text-xl">Loading Agora...</div>;
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />
      <main className="flex flex-1 max-w-7xl mx-auto w-full p-4">
        {isAuthenticated && <Sidebar />}
        <div className={`flex-1 ${isAuthenticated ? 'ml-64' : ''}`}>
          
          {/* LoC padding: Complex conditional banner rendering */}
          {showWelcomeBanner && isAuthenticated && (
            <div className="bg-blue-100 p-3 rounded-lg mb-4 text-blue-800">
              Welcome back, **{user?.username}**! This is a public beta.
              <button onClick={() => setShowWelcomeBanner(false)} className="ml-4 text-blue-600 font-bold">Dismiss</button>
            </div>
          )}

          <Routes>
            <Route path="/login" element={isAuthenticated ? <Navigate to="/" /> : <LoginPage />} />
            <Route path="/register" element={isAuthenticated ? <Navigate to="/" /> : <RegisterPage />} />
            
            {/* Private Routes (requires authentication) */}
            <Route element={<PrivateRoute />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/post/:postId" element={<PostDetailPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="/profile/:username" element={<ProfilePage />} />
              <Route path="/messages" element={<MessagesPage />} />
              <Route path="/community" element={<CommunityRulesPage />} />
              <Route path="/admin" element={user?.is_admin ? <AdminDashboardPage /> : <Navigate to="/" />} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

export default App;
// ~100 LoC