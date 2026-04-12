import React, { useState } from 'react';
import { ChefHat, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { api } from '../utils/api';

const Login = () => {
  const navigate = useNavigate();
  const [subdomain, setSubdomain] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      // Configure dynamic tenant mappings implicitly over axios headers natively
      localStorage.setItem('tenant_subdomain', subdomain);
      const res = await api.post('/auth/login', { email, password });
      localStorage.setItem('token', res.data.accessToken);
      navigate('/dashboard/pos');
    } catch (err) {
      alert('Login failed. Please verify credentials and tenant isolation.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/50 to-pink-900/50" />
      
      <form onSubmit={handleLogin} className="relative bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-3xl w-full max-w-md shadow-2xl">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-tr from-pink-500 to-indigo-500 rounded-2xl flex items-center justify-center mb-4 shadow-lg">
            <ChefHat className="text-white w-8 h-8" />
          </div>
          <h2 className="text-3xl font-black text-white">Employee Portal</h2>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-slate-300 text-sm font-semibold mb-1 block">Restaurant Subdomain</label>
            <input 
              type="text" 
              value={subdomain}
              onChange={(e) => setSubdomain(e.target.value)}
              required
              className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-pink-500 outline-none transition-all"
              placeholder="e.g. mcdonalds"
            />
          </div>
          <div>
            <label className="text-slate-300 text-sm font-semibold mb-1 block">Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-pink-500 outline-none transition-all"
            />
          </div>
          <div>
            <label className="text-slate-300 text-sm font-semibold mb-1 block">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-pink-500 outline-none transition-all"
            />
          </div>

          <button 
            type="submit" 
            className="w-full mt-6 bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-lg"
          >
            <Lock className="w-5 h-5" /> Authenticate
          </button>
        </div>
      </form>
    </div>
  );
};

export default Login;
