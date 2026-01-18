import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Database, FileQuestion, ListPlus, MessageCircleQuestion } from 'lucide-react';

export default function Sidebar() {
  const links = [
    { name: 'Home', path: '/', icon: <LayoutDashboard size={20} /> },
    { name: 'Data List', path: '/data', icon: <Database size={20} /> },
    { name: 'Quiz', path: '/quiz', icon: <FileQuestion size={20} /> },
    { name: 'Row Builder', path: '/builder', icon: <ListPlus size={20} /> },
    { name: 'Q&A', path: '/faq', icon: <MessageCircleQuestion size={20} /> },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col h-screen fixed left-0 top-0">
      <div className="h-16 flex items-center justify-center border-b border-slate-800">
        <h1 className="text-2xl font-bold text-white tracking-wider">TECH<span className="text-blue-500">CORP</span></h1>
      </div>
      
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50' 
                  : 'hover:bg-slate-800 hover:text-white'
              }`
            }
          >
            {link.icon}
            <span className="font-medium">{link.name}</span>
          </NavLink>
        ))}
      </nav>
      
      <div className="p-4 border-t border-slate-800 text-xs text-center text-slate-500">
        © 2026 TechCorp Inc.
      </div>
    </aside>
  );
}