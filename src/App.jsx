import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Home } from 'lucide-react';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import TouristDashboard from './pages/TouristDashboard';
import HostDashboard from './pages/HostDashboard';
import AdminDashboard from './pages/AdminDashboard';
import GuideDashboard from './pages/GuideDashboard';
import HomestayList from './pages/HomestayList';
import HomestayDetails from './pages/HomestayDetails';
import Attractions from './pages/Attractions';
import { homestays } from './data/homestays';
import { attractions } from './data/attractions';

export default function App() {
  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState([]);

  // Mock initial bookings for demonstration
  useEffect(() => {
    const mockBookings = [
      {
        id: 1,
        userId: 4, // tourist@staylocal.com
        userName: 'John Tourist',
        homestayId: 1,
        homestayName: 'Mountain View Retreat',
        homestayImage: 'https://picsum.photos/seed/cabin1/800/600',
        location: 'Asheville, NC',
        startDate: '2024-03-15',
        endDate: '2024-03-18',
        guests: 2,
        totalPrice: 360,
        status: 'confirmed'
      }
    ];
    setBookings(mockBookings);
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
  };

  const handleBook = (bookingData) => {
    setBookings(prev => [...prev, bookingData]);
  };

  const ProtectedRoute = ({ children, allowedRoles }) => {
    if (!user) return <Navigate to="/login" />;
    if (allowedRoles && !allowedRoles.includes(user.role)) {
      return <Navigate to="/" />;
    }
    return children;
  };

  return (
    <Router>
      <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900">
        <Navbar user={user} onLogout={handleLogout} />
        
        <main className="pb-20">
          <Routes>
            <Route path="/" element={<HomestayList />} />
            <Route path="/homestays" element={<HomestayList />} />
            <Route path="/homestays/:id" element={<HomestayDetails user={user} onBook={handleBook} />} />
            <Route path="/attractions" element={<Attractions />} />
            
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="/register" element={<Register onLogin={handleLogin} />} />
            
            <Route 
              path="/tourist-dashboard" 
              element={
                <ProtectedRoute allowedRoles={['tourist']}>
                  <TouristDashboard user={user} bookings={bookings} />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/host-dashboard" 
              element={
                <ProtectedRoute allowedRoles={['host']}>
                  <HostDashboard user={user} homestays={homestays} bookings={bookings} />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/admin-dashboard" 
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminDashboard user={user} homestays={homestays} attractions={attractions} />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/guide-dashboard" 
              element={
                <ProtectedRoute allowedRoles={['guide']}>
                  <GuideDashboard user={user} attractions={attractions} />
                </ProtectedRoute>
              } 
            />

            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>

        <footer className="bg-white border-t border-zinc-200 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="col-span-1 md:col-span-2">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                    <Home className="text-white w-5 h-5" />
                  </div>
                  <span className="text-xl font-bold text-zinc-900 tracking-tight">StayLocal</span>
                </div>
                <p className="text-zinc-500 max-w-sm">
                  Connecting travelers with authentic local experiences and comfortable homestays worldwide.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-zinc-900 mb-4">Platform</h4>
                <ul className="space-y-2 text-zinc-500 text-sm">
                  <li><a href="#" className="hover:text-emerald-600">Homestays</a></li>
                  <li><a href="#" className="hover:text-emerald-600">Attractions</a></li>
                  <li><a href="#" className="hover:text-emerald-600">Local Guides</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-zinc-900 mb-4">Support</h4>
                <ul className="space-y-2 text-zinc-500 text-sm">
                  <li><a href="#" className="hover:text-emerald-600">Help Center</a></li>
                  <li><a href="#" className="hover:text-emerald-600">Safety Information</a></li>
                  <li><a href="#" className="hover:text-emerald-600">Cancellation Options</a></li>
                </ul>
              </div>
            </div>
            <div className="mt-12 pt-8 border-t border-zinc-100 flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-zinc-400 text-xs">© 2024 StayLocal Inc. All rights reserved.</p>
              <div className="flex gap-6 text-xs text-zinc-400">
                <a href="#" className="hover:text-zinc-600">Privacy Policy</a>
                <a href="#" className="hover:text-zinc-600">Terms of Service</a>
                <a href="#" className="hover:text-zinc-600">Cookie Policy</a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}
