import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaUserAlt, FaLock } from 'react-icons/fa';

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      const response = await fetch('http://127.0.0.1:8000/api/users/login/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrorMsg(data.detail || 'Login failed');
        setLoading(false);
        return;
      }

      if (data.user && data.user.id) {
        localStorage.setItem("userId", data.user?.id || data.id);
      } else if (data.id) {
        localStorage.setItem('userId', data.id);
      }

      alert(`Welcome, ${data.username || username}!`);
      setLoading(false);

      if (data.role === 'admin') {
        navigate('/admin/dashboard');
      } else if (data.role === 'owner') {
        navigate('/owner/dashboard');
      } else if (data.role === 'customer') {
        navigate('/customer/dashboard');
      } else {
        navigate('/');
      }

    } catch (error) {
      setErrorMsg('Network error, please try again later');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 px-4">
      <div className="bg-white rounded-3xl shadow-lg max-w-sm w-full p-8">
        <h2 className="text-2xl font-bold text-center text-blue-600 mb-6">Welcome Back</h2>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label htmlFor="username" className="block text-sm font-medium mb-1 text-blue-700">
              Username
            </label>
            <div className="relative">
              <FaUserAlt className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-600" size={16} />
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                placeholder="Enter your username"
                className="w-full pl-9 pr-3 py-2.5 rounded-full border border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 text-sm transition"
              />
            </div>
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium mb-1 text-blue-700">
              Password
            </label>
            <div className="relative">
              <FaLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-600" size={16} />
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Enter your password"
                className="w-full pl-9 pr-3 py-2.5 rounded-full border border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 text-sm transition"
              />
            </div>
          </div>

          {errorMsg && (
            <p className="text-red-600 text-sm text-center">{errorMsg}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className={`w-full bg-blue-600 text-white font-semibold py-2.5 rounded-full shadow-md hover:bg-blue-700 transition text-sm ${
              loading ? 'opacity-60 cursor-not-allowed' : ''
            }`}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className="mt-6 text-center text-blue-700 text-sm">
          Don't have an account?{' '}
          <Link to="/register" className="font-semibold hover:underline text-blue-600">
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
