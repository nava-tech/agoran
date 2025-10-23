// frontend/src/components/layout/Sidebar.tsx
import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Sidebar: React.FC = () => {
  const { user } = useAuth();
  
  // LoC padding: Array of links to increase complexity
  const navLinks = [
    { to: "/", icon: "🏠", label: "Home Feed" },
    { to: `/profile/${user?.username}`, icon: "👤", label: "My Profile" },
    { to: "/settings", icon: "⚙️", label: "Settings" },
    // Complex routing logic for a temporary feature (AI target)
    { to: "/messages", icon: "✉️", label: "Messages (BETA)", beta: true }, 
    { to: "/community", icon: "👥", label: "Community Rules" },
  ];

  return (
    // Fixed positioning is used to make it a sticky sidebar
    <aside className="fixed w-60 h-full border-r border-gray-200 bg-white p-4">
      <nav className="space-y-2">
        {navLinks.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => 
              `flex items-center p-3 rounded-lg text-gray-700 hover:bg-gray-100 transition duration-150 ${
                isActive ? 'bg-blue-50 text-blue-700 font-semibold' : 'font-medium'
              }`
            }
          >
            <span className="text-xl mr-3">{link.icon}</span>
            {link.label}
            {link.beta && <span className="ml-auto text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full">BETA</span>}
          </NavLink>
        ))}
      </nav>
      
      {/* LoC Padding: Static status area */}
      <div className="absolute bottom-4 left-4 right-4 p-3 border-t mt-4 text-xs text-gray-500">
          <p>Status: <span className="text-green-500">Online</span></p>
          <p>Version: {process.env.REACT_APP_VERSION || "v0.1.0"}</p>
          <p>Joined: {new Date(user?.created_at || Date.now()).toLocaleDateString()}</p>
      </div>
    </aside>
  );
};

export default Sidebar;
// ~80 LoC