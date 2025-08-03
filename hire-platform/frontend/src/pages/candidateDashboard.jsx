import React, { useState } from 'react';
import ResumeUploadForm from '../components/ResumeUploadForm';
import ThemeToggle from '../components/ThemeToggle';
import Navbar from '../components/Navbar';

function CandidateDashboard() {
  const [successMessage, setSuccessMessage] = useState('');

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800">
      <Navbar role="candidate" />
      <div className="p-6 max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">Candidate Dashboard</h1>
        <ThemeToggle />
        <ResumeUploadForm setSuccessMessage={setSuccessMessage} />
        {successMessage && (
          <p className="mt-4 text-green-600 font-medium">{successMessage}</p>
        )}
      </div>
    </div>
  );
}

export default CandidateDashboard;
