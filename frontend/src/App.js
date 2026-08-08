// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Booking from './pages/Booking';
import AdminLogin from './pages/AdminLogin';      
import AdminDashboard from './pages/AdminDashboard';  

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50 flex flex-col justify-between">
          
          {/* RESPONSIVE NAVIGATION BAR */}
          {/* flex-col on mobile makes things stack; sm:flex-row snaps them horizontal on larger screens */}
          <nav className="bg-blue-600 text-white p-4 shadow-md flex flex-col sm:flex-row justify-between items-center gap-4">
            <h1 className="text-xl font-bold tracking-wide">MediClinic</h1>
            
            {/* flex-wrap allows links to wrap to a second line safely on old/tiny smartphone screens */}
            <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 font-medium text-sm sm:text-base">
              <Link to="/" className="hover:text-blue-200 transition">Home</Link>
              <Link to="/about" className="hover:text-blue-200 transition">About</Link>
              <Link to="/contact" className="hover:text-blue-200 transition">Contact</Link>
              <Link to="/admin" className="text-blue-100 hover:text-white transition">Admin Portal</Link>
              <Link to="/book" className="bg-white text-blue-600 px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg hover:bg-blue-50 transition shadow font-bold">Book Now</Link>
            </div>
          </nav>

          {/* Dynamic Page Router Routing Viewport */}
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/book" element={<Booking />} />
              <Route path="/admin-login" element={<AdminLogin />} />   
              <Route path="/admin" element={<AdminDashboard />} />       
            </Routes>
          </main>

          {/* Global Footer */}
          <footer className="bg-gray-800 text-gray-400 text-center p-4 text-sm">
            &copy; 2026 MediClinic Management System. All rights reserved.
          </footer>

        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;