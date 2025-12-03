import React, { useState } from 'react';
import axios from 'axios';
import { FaGoogle, FaFacebookF, FaTwitter } from 'react-icons/fa';
import backendUrl from '../utils/backend.js';
import { toast } from 'react-toastify';

const Login = ({ setToken }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post(`${backendUrl}/api/user/admin`, { email, password });
      // console.log(response.data);

      if (response.data.success) {
        setToken(response.data.token);
        localStorage.setItem('adminToken', response.data.token);
        alert('✅ Admin Login Successfully');
      } else {
        alert('❌ Invalid credentials');
        toast.error(response.data.message || 'Invalid credentials');
      }
    } catch (error) {
      console.error('Login error:', error);
      alert('⚠️ Something went wrong. Please try again.');
        toast.error('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 px-4">
      <div className="bg-white/90 backdrop-blur-md shadow-2xl rounded-2xl px-8 py-10 max-w-md w-full border border-gray-100 transition-all duration-300 hover:shadow-indigo-200">
        <h1 className="text-3xl font-bold text-center mb-6 text-indigo-600 tracking-wide">
          ADMIN PANEL
        </h1>

        <form onSubmit={onSubmitHandler} className="space-y-5">
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none 
                         focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition-all"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none 
                         focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition-all"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full mt-4 py-2.5 rounded-lg font-semibold text-white shadow-md 
                       bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 
                       hover:shadow-lg hover:scale-[1.02] transition-all duration-300
                       ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className="flex items-center justify-center my-6">
          <span className="h-px w-16 bg-gray-300"></span>
          <span className="mx-3 text-sm text-gray-500">or continue with</span>
          <span className="h-px w-16 bg-gray-300"></span>
        </div>

        <div className="flex justify-center gap-5">
          <button className="p-3 bg-white rounded-full shadow-md hover:bg-gray-100 transition-all duration-300">
            <FaGoogle className="text-red-500 text-lg" />
          </button>
          <button className="p-3 bg-white rounded-full shadow-md hover:bg-gray-100 transition-all duration-300">
            <FaFacebookF className="text-blue-600 text-lg" />
          </button>
          <button className="p-3 bg-white rounded-full shadow-md hover:bg-gray-100 transition-all duration-300">
            <FaTwitter className="text-sky-500 text-lg" />
          </button>
        </div>

        <p className="text-xs text-gray-500 mt-6 text-center">
          © 2025 Admin Dashboard. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default Login;
