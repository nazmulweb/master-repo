import React, { useState, useEffect } from 'react';
import { Shield, Activity, Users, Settings } from 'lucide-react';
import { api } from '../utils/api';
import { useNavigate } from 'react-router-dom';

const SaaSAdmin = () => {
   const [tenants, setTenants] = useState([]);
   const [loading, setLoading] = useState(true);
   const navigate = useNavigate();

   useEffect(() => {
     const checkAuthAndFetch = async () => {
         try {
           const res = await api.get('/tenants'); // Strictly demands SUPER_ADMIN jwt
           setTenants(res.data);
         } catch (err) {
           if (err.response?.status === 401) {
              alert('Unauthorized. Global SaaS Admins only!');
              navigate('/login');
           }
         } finally {
            setLoading(false);
         }
     };
     checkAuthAndFetch();
   }, [navigate]);

   if (loading) {
      return <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white"><Activity className="animate-spin w-10 h-10" /></div>;
   }

   return (
      <div className="min-h-screen bg-slate-900 text-white p-10 flex flex-col items-center">
         <div className="max-w-6xl w-full">
            <div className="flex justify-between items-center mb-12">
               <h1 className="text-4xl font-black flex items-center gap-4">
                  <Shield className="text-pink-500 w-10 h-10" /> 
                  Platform Control Center
               </h1>
               <div className="flex gap-4">
                  <div className="px-6 py-2 rounded-xl bg-slate-800 border border-slate-700">
                     <span className="text-sm font-bold text-slate-400">Total Deployments</span>
                     <p className="text-2xl font-black text-white">{tenants.length}</p>
                  </div>
               </div>
            </div>

            <div className="bg-slate-800 rounded-3xl border border-slate-700 overflow-hidden shadow-2xl">
               <div className="p-6 border-b border-slate-700 font-bold grid grid-cols-5 text-slate-400">
                  <div className="col-span-2">Workspace Name</div>
                  <div>Subdomain Routing</div>
                  <div>Current Tier</div>
                  <div className="text-right">Actions</div>
               </div>
               
               <div className="divide-y divide-slate-700">
                 {tenants.map(t => (
                    <div key={t.id} className="p-6 grid grid-cols-5 items-center hover:bg-slate-700/50 transition-colors">
                       <div className="col-span-2 flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center font-bold">{t.name.charAt(0)}</div>
                          <div>
                            <h3 className="font-bold text-lg">{t.name}</h3>
                            <span className="text-xs text-green-400">System Healthy</span>
                          </div>
                       </div>
                       <div className="font-mono text-slate-300 bg-slate-900 px-3 py-1 rounded inline-block w-fit opacity-80 border border-slate-800">
                          {t.subdomain}.ourpos.com
                       </div>
                       <div>
                          <span className="px-3 py-1 rounded-full text-xs font-bold border border-pink-500/50 text-pink-400 bg-pink-500/10">
                            {t.plan}
                          </span>
                       </div>
                       <div className="text-right flex justify-end gap-3">
                          <button className="p-2 hover:bg-slate-600 rounded-lg text-slate-400 hover:text-white transition-colors">
                             <Settings className="w-5 h-5" />
                          </button>
                       </div>
                    </div>
                 ))}
               </div>
            </div>
         </div>
      </div>
   );
};

export default SaaSAdmin;
