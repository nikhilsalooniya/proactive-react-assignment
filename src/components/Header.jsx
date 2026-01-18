import { useAuth } from '@/context/AuthContext';
import { LogOut, Clock, User } from 'lucide-react';

export default function Header({ toggleProfile }) {
  const { user, logout, formatTime } = useAuth();
  
  return (
    <header className="bg-white shadow-sm h-16 flex items-center justify-between px-6 z-10 relative">
      <h2 className="text-xl font-semibold text-gray-700">Dashboard</h2>
      
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-1 rounded-full font-mono font-bold border border-blue-200">
          <Clock size={16} />
          {formatTime()}
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={toggleProfile}
            className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition"
          >
            <User size={20} />
            <span className="block">{user?.name}</span>
          </button>
          
          <button 
            onClick={logout} 
            className="text-gray-400 hover:text-red-500 transition p-2 hover:bg-red-50 rounded-full"
            title="Logout"
          >
            <LogOut size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}