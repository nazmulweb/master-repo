import React, { useState } from 'react';
import { ChefHat, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { api } from '../utils/api';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    subdomain: '',
    adminEmail: '',
    adminPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // 1. Create the physical Tenant
      const tenantRes = await api.post('/tenants', {
        name: formData.name,
        subdomain: formData.subdomain.toLowerCase()
      });
      const tenantId = tenantRes.data.id;

      // 2. Register standard Admin user associated with this new Tenant
      await api.post('/auth/register-admin', {
        firstName: 'Workspace',
        lastName: 'Admin',
        email: formData.adminEmail,
        password: formData.adminPassword,
        tenantId: tenantId
      });

      setSuccess(true);
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      alert(`Registration Failed: ${err.response?.data?.message || err.message}`);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
     return (
       <div className="min-h-screen bg-slate-900 flex items-center justify-center">
         <div className="bg-white/10 backdrop-blur-xl p-10 rounded-3xl text-center border border-white/20">
            <CheckCircle className="w-20 h-20 text-green-400 mx-auto mb-6" />
            <h2 className="text-3xl font-black text-white mb-2">Workspace Created!</h2>
            <p className="text-slate-300">Your 10-day Free Trial is active. Redirecting to login...</p>
         </div>
       </div>
     );
  }

  return (
    <div className="min-h-screen bg-slate-900 flex lg:flex-row flex-col">
       {/* Left Info Panel */}
       <div className="lg:w-1/2 p-12 lg:p-20 flex flex-col justify-center relative overflow-hidden bg-gradient-to-br from-indigo-900 to-slate-900 border-r border-white/10">
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-10">
              <ChefHat className="text-pink-400 w-10 h-10" />
              <span className="text-2xl font-bold text-white tracking-tight">ImageFlow POS</span>
            </div>
            <h1 className="text-5xl font-black text-white leading-tight mb-6">
              Start your 10-Day <br/><span className="text-pink-400">Free Trial.</span>
            </h1>
            <ul className="text-lg text-slate-300 space-y-4">
              <li className="flex items-center gap-3"><CheckCircle className="text-green-400 w-6 h-6"/> Full multi-tenant isolation</li>
              <li className="flex items-center gap-3"><CheckCircle className="text-green-400 w-6 h-6"/> bKash & COD Payments</li>
              <li className="flex items-center gap-3"><CheckCircle className="text-green-400 w-6 h-6"/> Unlimited KDS Screens</li>
            </ul>
          </div>
       </div>

       {/* Right Form Panel */}
       <div className="lg:w-1/2 p-12 lg:p-20 flex items-center justify-center bg-slate-900">
          <form onSubmit={handleSubmit} className="w-full max-w-md space-y-5">
             <h2 className="text-3xl font-bold text-white mb-8">Setup Workspace</h2>
             
             <div>
               <label className="text-slate-400 text-sm font-semibold mb-1 block">Restaurant Name</label>
               <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500" placeholder="Central Perk" />
             </div>
             
             <div>
               <label className="text-slate-400 text-sm font-semibold mb-1 block">Workspace Subdomain</label>
               <div className="flex bg-slate-800 border border-slate-700 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-indigo-500 transition-all">
                 <input required type="text" value={formData.subdomain} onChange={e => setFormData({...formData, subdomain: e.target.value})} className="w-full bg-transparent px-4 py-3 text-white outline-none font-medium" placeholder="centralperk" />
                 <span className="flex items-center px-4 bg-slate-800/50 text-slate-500 border-l border-slate-700">.ourpos.com</span>
               </div>
             </div>

             <div>
               <label className="text-slate-400 text-sm font-semibold mb-1 block">Admin Email</label>
               <input required type="email" value={formData.adminEmail} onChange={e => setFormData({...formData, adminEmail: e.target.value})} className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500" placeholder="admin@restaurant.com" />
             </div>

             <div>
               <label className="text-slate-400 text-sm font-semibold mb-1 block">Admin Password</label>
               <input required type="password" value={formData.adminPassword} onChange={e => setFormData({...formData, adminPassword: e.target.value})} className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500" placeholder="••••••••" />
             </div>

             <button disabled={loading} type="submit" className="w-full mt-8 bg-pink-500 hover:bg-pink-600 disabled:opacity-50 text-white font-bold py-4 rounded-xl transition-colors shadow-lg">
               {loading ? 'Creating Workspace...' : 'Launch Free Trial'}
             </button>
             
             <p className="text-center text-slate-500 mt-6 text-sm">
               Already have a workspace? <button type="button" onClick={() => navigate('/login')} className="text-indigo-400 hover:underline">Sign In</button>
             </p>
          </form>
       </div>
    </div>
  );
};

export default Register;
