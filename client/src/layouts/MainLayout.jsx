import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';

const MainLayout = () => {
  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-100 via-purple-50 to-indigo-100 overflow-hidden font-sans">
      <Sidebar />
      <div className="flex-1 overflow-y-auto w-full relative">
        <div className="p-4 md:p-8 max-w-7xl mx-auto min-h-full">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default MainLayout;
