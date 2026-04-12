import React from 'react';
import { ChefHat, TrendingUp, CheckCircle, Smartphone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-indigo-900 text-white font-sans overflow-hidden">
      {/* Dynamic Glassmorphism Nav */}
      <nav className="fixed w-full z-50 bg-white/10 backdrop-blur-md border-b border-white/10 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <ChefHat className="text-pink-400 w-8 h-8" />
          <span className="text-xl font-bold tracking-tight">ImageFlow POS</span>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => navigate('/login')}
            className="px-4 py-2 rounded-full font-semibold hover:bg-white/10 transition-all border border-transparent hover:border-white/20"
          >
            Login
          </button>
          <button 
            onClick={() => navigate('/register')}
            className="px-5 py-2 bg-pink-500 hover:bg-pink-600 rounded-full font-bold shadow-[0_0_15px_rgba(236,72,153,0.5)] transition-all"
          >
            Start 10-Day Trial
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="pt-40 px-6 max-w-7xl mx-auto flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 mb-8 animate-pulse">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
          </span>
          SaaS Restaurant Architecture v1.0
        </div>
        
        <h1 className="text-6xl md:text-8xl font-black mb-6 leading-tight tracking-tighter">
          Master Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-indigo-400">Restaurant.</span>
        </h1>
        
        <p className="text-xl text-slate-300 mb-12 max-w-2xl font-light leading-relaxed">
          The ultimate multi-tenant platform featuring natively isolated analytics, bKash payments, and a dynamic Kitchen Display System seamlessly synced in real-time.
        </p>

        <div className="flex flex-wrap gap-4 justify-center">
          <button className="px-8 py-4 bg-white text-slate-900 rounded-full font-black text-lg hover:scale-105 transition-transform shadow-xl">
            Claim Free Trial
          </button>
          <button className="px-8 py-4 bg-white/5 border border-white/10 rounded-full font-black text-lg hover:bg-white/10 transition-colors backdrop-blur-sm flex items-center gap-2">
            <Smartphone className="w-5 h-5" /> Live Demo
          </button>
        </div>
      </div>

      {/* Feature Grids */}
      <div className="max-w-7xl mx-auto px-6 py-32 grid md:grid-cols-3 gap-8">
        {[
          { icon: <TrendingUp />, title: "Real-Time KDS", desc: "No more paper tickets. Live status tracking seamlessly routing from table to kitchen instantly." },
          { icon: <CheckCircle className="text-green-400" />, title: "bKash & COD Payments", desc: "Natively resolve split payments seamlessly mapping organic PostgreSQL architectures dynamically." },
          { icon: <ChefHat className="text-indigo-400" />, title: "Absolute Tenant Isolation", desc: "Strict subdomain routing natively safeguarding physical sales data effortlessly over SaaS boundaries." }
        ].map((feature, i) => (
          <div key={i} className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl hover:-translate-y-2 transition-transform duration-300 hover:shadow-[0_0_30px_rgba(99,102,241,0.2)]">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-pink-500/20 flex items-center justify-center mb-6 text-white border border-white/10">
              {feature.icon}
            </div>
            <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
            <p className="text-slate-400 leading-relaxed">{feature.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LandingPage;
