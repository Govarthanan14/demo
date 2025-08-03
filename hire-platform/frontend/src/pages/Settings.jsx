import React from 'react';
import ThemeToggle from '../components/ThemeToggle';
import Navbar from '../components/Navbar';

function Settings() {
  const role = localStorage.getItem('role') || 'candidate';

  return (
    <div className="min-h-screen bg-gray-100 text-black">
      <Navbar role={role} />
      <div className="p-6 max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">Settings</h1>
        <ThemeToggle />
      </div>
    </div>
  );
}

export default Settings;
