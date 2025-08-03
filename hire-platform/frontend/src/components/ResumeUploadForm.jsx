import React, { useState } from 'react';
import axios from '../utils/api';

function ResumeUploadForm({ setSuccessMessage }) {
  const [resume, setResume] = useState(null);
  const [domain, setDomain] = useState('');
  const [percentage, setPercentage] = useState('');

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!resume || !domain || !percentage) {
      alert('All fields required.');
      return;
    }

    const formData = new FormData();
    formData.append('resume', resume);
    formData.append('domain', domain);
    formData.append('percentage', percentage);

    try {
      await axios.post('/candidate/upload', formData);
      setSuccessMessage('Resume uploaded and eligibility check complete!');
    } catch (err) {
      alert('Upload failed. Please try again.');
    }
  };

  return (
    <form onSubmit={handleUpload} className="bg-white p-4 rounded shadow">
      <label className="block mb-2">Upload Resume (PDF only):</label>
      <input type="file" onChange={(e) => setResume(e.target.files[0])} accept="application/pdf" required className="mb-4"/>

      <label className="block mb-2">Your Degree/Domain:</label>
      <input type="text" className="w-full p-2 border mb-4" onChange={(e) => setDomain(e.target.value)} required />

      <label className="block mb-2">Your Percentage:</label>
      <input type="number" className="w-full p-2 border mb-4" onChange={(e) => setPercentage(e.target.value)} required />

      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
        Submit Application
      </button>
    </form>
  );
}

export default ResumeUploadForm;
