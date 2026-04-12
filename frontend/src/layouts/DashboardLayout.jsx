import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Utensils, ChefHat, LogOut, Store } from 'lucide-react';

const DashboardLayout = () => {
  const navigate = useNavigate();
  const subdomain = localStorage.getItem('tenant_subdomain') || 'Workspace';

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('tenant_subdomain');
    navigate('/login');
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans">
      {/* Sidebar Architecture natively routing BOH operations */}
      <div className="w-72 bg-slate-900 text-slate-300 p-6 flex flex-col shadow-2xl z-20">
        
        {/* Workspace Brand */}
        <div className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
             <Store className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-black text-white leading-tight tracking-tight uppercase">{subdomain}</h2>
            <span className="text-xs font-bold text-indigo-400">Premium SaaS Core</span>
          </div>
        </div>

        {/* Navigation Core */}
        <nav className="flex flex-col gap-2">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 ml-2">Main Navigation</div>
          
          <NavLink to="/dashboard/pos" className={({ isActive }) => `flex items-center gap-3 p-3 rounded-xl font-bold cursor-pointer transition-all ${isActive ? 'bg-indigo-500 text-white shadow-md' : 'hover:bg-slate-800 text-slate-400 hover:text-white'}`}>
            <LayoutDashboard className="w-5 h-5" /> Terminal
          </NavLink>
          
          <NavLink to="/dashboard/kds" className={({ isActive }) => `flex items-center gap-3 p-3 rounded-xl font-bold cursor-pointer transition-all ${isActive ? 'bg-indigo-500 text-white shadow-md' : 'hover:bg-slate-800 text-slate-400 hover:text-white'}`}>
            <ChefHat className="w-5 h-5" /> Kitchen (KDS)
          </NavLink>
          
          <NavLink to="/dashboard/menu" className={({ isActive }) => `flex items-center gap-3 p-3 rounded-xl font-bold cursor-pointer transition-all ${isActive ? 'bg-indigo-500 text-white shadow-md' : 'hover:bg-slate-800 text-slate-400 hover:text-white'}`}>
            <Utensils className="w-5 h-5" /> Menu Manager
          </NavLink>
        </nav>

        {/* Bottom Profile / Logout Shell */}
        <div className="mt-auto pt-6 border-t border-slate-800">
           <button onClick={handleLogout} className="w-full flex items-center gap-3 p-3 rounded-xl font-bold text-pink-400 hover:bg-pink-500/10 transition-colors">
              <LogOut className="w-5 h-5" /> Log Out Securely
           </button>
        </div>
      </div>
      
      {/* Main Outlet Wrapper avoiding inherent overflow clashes */}
      <div className="flex-1 overflow-auto bg-slate-50/50">
        <Outlet />
      </div>
    </div>
  );
};

export default DashboardLayout;
