import React, { useState } from 'react';
import JDUploadForm from '../components/JDUploadForm';
import ThemeToggle from '../components/ThemeToggle';
import Navbar from '../components/Navbar';

function RequestorDashboard() {
  const [jdSubmitted, setJdSubmitted] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <Navbar role="requestor" />
      <div className="p-6 max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">Requestor Dashboard</h1>
        <ThemeToggle />
        <JDUploadForm setJdSubmitted={setJdSubmitted} />
        {jdSubmitted && (
          <p className="mt-4 text-green-600 font-semibold">JD uploaded successfully!</p>
        )}
      </div>
    </div>
  );
}

export default RequestorDashboard;
