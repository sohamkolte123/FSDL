import { NavLink, Outlet } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { FiHome, FiPieChart, FiUser, FiLogOut } from 'react-icons/fi';

const Sidebar = () => {
  const { user, logout } = useContext(AuthContext);

  const menuItems = [
    { name: 'Dashboard', icon: <FiHome />, path: '/dashboard' },
    { name: 'Analytics', icon: <FiPieChart />, path: '/dashboard/analytics' },
    { name: 'Profile', icon: <FiUser />, path: '/dashboard/profile' },
  ];

  return (
    <aside className="w-64 bg-white/80 backdrop-blur-md border-r border-gray-200 hidden md:flex flex-col">
      <div className="h-16 flex items-center px-6 border-b border-gray-200">
        <h2 className="text-2xl font-bold text-primary flex items-center gap-2">
          <FiPieChart /> SmartTracker
        </h2>
      </div>

      <div className="flex-1 py-6 px-4 space-y-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            end={item.path === '/dashboard'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-semibold ${
                isActive
                  ? 'bg-gradient-to-r from-primary to-indigo-500 text-white shadow-lg shadow-indigo-200 translate-x-1'
                  : 'text-gray-600 hover:bg-indigo-50 hover:text-primary'
              }`
            }
          >
            <span className="text-xl">{item.icon}</span>
            <span className="font-medium">{item.name}</span>
          </NavLink>
        ))}
      </div>

      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center gap-3 px-4 py-3 mb-2 rounded-xl bg-gray-50">
          <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-primary font-bold">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-semibold text-gray-800 truncate">{user?.name}</p>
            <p className="text-xs text-gray-500 truncate">{user?.email}</p>
          </div>
        </div>
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 transition-all font-medium"
        >
          <FiLogOut /> Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
