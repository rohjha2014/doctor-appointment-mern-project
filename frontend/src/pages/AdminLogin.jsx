import React, { useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const AdminLogin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const response = await axios.post('http://localhost:5000/api/admin/login', { username, password });
      login(response.data.token); // Save token to context & localStorage
      navigate('/admin'); // Redirect straight to the active dashboard
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid administrative credentials.');
    }
  };

  return (
    <div className="max-w-md mx-auto my-20 p-8 bg-white rounded-3xl shadow-lg border border-gray-100">
      <h2 className="text-3xl font-black text-gray-800 text-center mb-2">Admin Portal</h2>
      <p className="text-gray-500 text-sm text-center mb-6">Secure portal access for verified clinic personnel.</p>
      
      {error && <div className="p-3 bg-red-50 text-red-700 text-sm font-semibold rounded-xl mb-4 border border-red-200">{error}</div>}
      
      <form onSubmit={handleLoginSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Terminal Username</label>
          <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} required className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Security Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500" />
        </div>
        <button type="submit" className="w-full bg-gray-900 text-white font-bold py-3 rounded-xl hover:bg-gray-800 transition shadow">
          Authenticate Session
        </button>
      </form>
    </div>
  );
};

export default AdminLogin;