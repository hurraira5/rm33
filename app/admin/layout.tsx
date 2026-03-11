'use client';

import React, { useEffect, useState } from 'react';
import { LayoutDashboard, Store, Users, Settings, LogOut, TrendingUp, DollarSign, ShoppingBag } from 'lucide-react';
import { parseCookies, destroyCookie } from 'nookies';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<any>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const cookies = parseCookies();
    const session = cookies.admin_session;
    
    if (!session && window.location.pathname !== '/admin/login') {
      window.location.href = '/admin/login';
    } else if (session) {
      setUser(JSON.parse(session));
    }
    setIsReady(true);
  }, []);

  const handleLogout = () => {
    destroyCookie(null, 'admin_session', { path: '/' });
    window.location.href = '/admin/login';
  };

  if (!isReady) return null;
  if (!user && window.location.pathname !== '/admin/login') return null;

  // If we are on login page, just render children (the login form)
  if (window.location.pathname === '/admin/login') {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r p-6 flex flex-col gap-8 sticky top-0 h-screen">
        <div className="text-2xl font-black text-primary italic">FUSE ADMIN</div>
        
        <nav className="flex-1 space-y-2">
          <NavItem icon={LayoutDashboard} label="Dashboard" active={window.location.pathname === '/admin'} />
          <NavItem icon={Store} label="Branches" />
          <NavItem icon={ShoppingBag} label="Orders" />
          <NavItem icon={Users} label="Managers" />
          <NavItem icon={Settings} label="Settings" />
        </nav>

        <button 
          onClick={handleLogout}
          className="flex items-center gap-3 text-gray-400 hover:text-red-500 transition-colors px-4 py-2"
        >
          <LogOut size={20} />
          <span className="font-bold">Logout</span>
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Welcome Back, {user?.email?.split('@')[0]}</h1>
            <p className="text-gray-400">Here's what's happening today.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="font-bold">{user?.role?.replace('_', ' ')}</div>
              <div className="text-xs text-gray-400">{user?.role === 'SUPER_ADMIN' ? 'Master Mode' : 'Branch Access'}</div>
            </div>
            <div className="w-12 h-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center font-bold">
              {user?.email?.[0].toUpperCase()}
            </div>
          </div>
        </header>

        {children}
      </main>
    </div>
  );
}

function NavItem({ icon: Icon, label, active = false }: { icon: any, label: string, active?: boolean }) {
  return (
    <button className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all ${active ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-gray-400 hover:bg-gray-50'}`}>
      <Icon size={20} />
      <span className="font-bold">{label}</span>
    </button>
  );
}
