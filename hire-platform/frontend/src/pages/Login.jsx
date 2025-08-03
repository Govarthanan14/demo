import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from '../utils/api';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('candidate');
  const [companyId, setCompanyId] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        email,
        password,
        role,
        ...(role === 'recruiter' ? { company_id: companyId } : {})
      };

      const res = await axios.post('/auth/login', payload);
      const { token } = res.data;
      localStorage.setItem('token', token);
      localStorage.setItem('role', role);

      if (role === 'candidate') navigate('/candidate');
      if (role === 'requestor') navigate('/requestor');
      if (role === 'recruiter') navigate('/recruiter');
    } catch (err) {
      alert('Login failed. Please check your credentials.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form className="bg-white p-8 rounded shadow-md w-full max-w-md" onSubmit={handleLogin}>
        <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
        <label className="block mb-2">Email:</label>
        <input
          type="email"
          className="w-full p-2 border mb-4"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <label className="block mb-2">Password:</label>
        <input
          type="password"
          className="w-full p-2 border mb-4"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <label className="block mb-2">Role:</label>
        <select
          className="w-full p-2 border mb-4"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="candidate">Candidate</option>
          <option value="requestor">Requestor</option>
          <option value="recruiter">Recruiter</option>
        </select>

        {role === 'recruiter' && (
          <>
            <label className="block mb-2">Company ID:</label>
            <input
              type="text"
              className="w-full p-2 border mb-4"
              value={companyId}
              onChange={(e) => setCompanyId(e.target.value)}
              required
            />
          </>
        )}

        <button className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
          Login
        </button>

        <p className="text-sm text-center mt-4">
          Don't have an account? <a className="text-blue-500" href="/register">Register</a>
        </p>
      </form>
    </div>
  );
}

export default Login;
