import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useState } from 'react';

// Components
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import ProfileModal from '@/components/ProfileModal';

// Pages
import Auth from '@/pages/Auth';
import Home from '@/pages/Home';
import DataList from '@/pages/DataList';
import Quiz from '@/pages/Quiz';
import RowBuilder from '@/pages/RowBuilder';
import FAQ from '@/pages/FAQ';

const ProtectedRoute = () => {
  const { user, loading } = useAuth();
  const [isProfileOpen, setProfileOpen] = useState(false);

  if (loading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  if (!user) return <Navigate to="/login" replace />;

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="ml-64 flex-1 flex flex-col h-screen overflow-hidden">
        <Header toggleProfile={() => setProfileOpen(true)} />
        <main className="flex-1 overflow-auto p-8">
          <Outlet />
        </main>
      </div>
      <ProfileModal isOpen={isProfileOpen} onClose={() => setProfileOpen(false)} />
    </div>
  );
};

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Auth />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<Home />} />
        <Route path="/data" element={<DataList />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/builder" element={<RowBuilder />} />
        <Route path="/faq" element={<FAQ />} />
      </Route>
    </Routes>
  );
}