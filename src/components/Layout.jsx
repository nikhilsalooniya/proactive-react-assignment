import { Outlet, NavLink } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Home, Database, FileQuestion, PlusSquare, HelpCircle, User, LogOut } from 'lucide-react';

export default function DashboardLayout() {
  const { logout, formatTime, user } = useAuth();

  const navItems = [
    { name: 'Home', path: '/', icon: <Home size={20} /> },
    { name: 'Data', path: '/data', icon: <Database size={20} /> },
    { name: 'Quiz', path: '/quiz', icon: <FileQuestion size={20} /> },
    { name: 'Dynamic Form', path: '/builder', icon: <PlusSquare size={20} /> },
    { name: 'Q&A', path: '/faq', icon: <HelpCircle size={20} /> },
  ];

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col">
        <div className="p-6 text-2xl font-bold border-b border-slate-700">DevPanel</div>
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 p-3 rounded transition-colors ${
                  isActive ? 'bg-blue-600' : 'hover:bg-slate-800'
                }`
              }
            >
              {item.icon} {item.name}
            </NavLink>
          ))}
        </nav>
        <div className="p-4 border-t border-slate-700">
          <NavLink to="/profile" className="flex items-center gap-3 p-3 hover:bg-slate-800 rounded">
            <User size={20} /> Profile
          </NavLink>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white shadow px-6 py-4 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-800">Welcome, {user?.name}</h2>
          <div className="flex items-center gap-6">
            <div className="bg-red-50 text-red-600 px-4 py-2 rounded-full font-mono font-bold border border-red-200">
              Session: {formatTime()}
            </div>
            <button onClick={logout} className="text-gray-500 hover:text-red-600">
              <LogOut size={20} />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}