import React, { useEffect, useState } from 'react';
import axios from '../utils/api';
import Navbar from '../components/Navbar';
import MessageBox from '../components/MessageBox';
import ThemeToggle from '../components/ThemeToggle';

function RecruiterDashboard() {
  const [ranking, setRanking] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mailStatus, setMailStatus] = useState('');

  useEffect(() => {
    const fetchRanking = async () => {
      try {
        const res = await axios.get('/recruiter/rank');
        setRanking(res.data.ranked_candidates);
        setLoading(false);
      } catch (err) {
        setLoading(false);
        console.error(err);
      }
    };

    fetchRanking();
  }, []);

  const handleSendMails = async () => {
    try {
      const res = await axios.post('/recruiter/send-mails');
      setMailStatus('Emails sent successfully.');
    } catch (err) {
      setMailStatus('Failed to send emails.');
    }
  };

  return (
    <div className="min-h-screen bg-white text-black">
      <Navbar role="recruiter" />
      <div className="p-6 max-w-5xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">Recruiter Dashboard</h1>
        <ThemeToggle />

        {loading ? (
          <p>Loading candidates...</p>
        ) : (
          <table className="table-auto w-full mt-4 border">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-2 border">#</th>
                <th className="p-2 border">Name</th>
                <th className="p-2 border">Email</th>
                <th className="p-2 border">Score (%)</th>
              </tr>
            </thead>
            <tbody>
              {ranking.map((c, i) => (
                <tr key={i}>
                  <td className="p-2 border">{i + 1}</td>
                  <td className="p-2 border">{c.name}</td>
                  <td className="p-2 border">{c.email}</td>
                  <td className="p-2 border">{c.score}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <button
          onClick={handleSendMails}
          className="mt-6 bg-blue-600 text-white px-4 py-2 rounded"
        >
          Send Emails to Top 3
        </button>
        {mailStatus && <p className="mt-3 font-medium">{mailStatus}</p>}

        <MessageBox />
      </div>
    </div>
  );
}

export default RecruiterDashboard;
