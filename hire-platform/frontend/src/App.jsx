// App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import CandidateDashboard from './pages/candidateDashboard';
import RequestorDashboard from './pages/RequestorDashboard';
import RecruiterDashboard from './pages/RecruiterDashboard';
import Settings from './pages/Settings';
import Navbar from './components/Navbar';
import ChatBot from './components/ChatBot';

const App = () => {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow p-4">
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/candidate" element={<CandidateDashboard />} />
            <Route path="/requestor" element={<RequestorDashboard />} />
            <Route path="/recruiter" element={<RecruiterDashboard />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
        <ChatBot />
      </div>
    </Router>
  );
};

export default App;
