import React, { useState } from 'react';
import axios from '../utils/api';

function JDUploadForm({ setJdSubmitted }) {
  const [jd, setJd] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!jd) {
      alert('Upload required.');
      return;
    }

    const formData = new FormData();
    formData.append('jd', jd);

    try {
      await axios.post('/requestor/upload-jd', formData);
      setJdSubmitted(true);
    } catch (err) {
      alert('JD upload failed.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow">
      <label className="block mb-2">Upload Job Description (PDF):</label>
      <input type="file" onChange={(e) => setJd(e.target.files[0])} accept="application/pdf" required className="mb-4"/>
      <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
        Submit JD
      </button>
    </form>
  );
}

export default JDUploadForm;
