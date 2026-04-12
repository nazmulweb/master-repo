import React, { useState, useEffect } from 'react';
import { Flame, CheckCircle, Clock } from 'lucide-react';
import { api } from '../utils/api';

const KDS = () => {
  const [tickets, setTickets] = useState([]);

  // Mocking Live WS connection organically over raw active items natively by polling REST
  useEffect(() => {
     const fetchTickets = async () => {
       try {
         const res = await api.get('/kitchen/tickets');
         // Map incoming Order shapes identically aligning UI formatting cleanly
         const formattedTickets = res.data.map(order => ({
            id: order.id,
            table: order.table ? `Table ${order.table.number}` : 'Takeaway',
            waiter: order.waiter ? order.waiter.name : 'Web',
            status: order.status,
            time: new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            items: order.items.map(i => ({ name: i.menuItem.name, qty: i.quantity }))
         }));
         setTickets(formattedTickets);
       } catch (err) {
         console.error('Kitchen sync failed constraint', err);
       }
     };
     
     fetchTickets();
     const interval = setInterval(fetchTickets, 10000); 
     return () => clearInterval(interval);
  }, []);

  const handleMarkReady = async (id) => {
    try {
      await api.patch(`/kitchen/tickets/${id}/status`, { status: 'READY' });
      // Optimistically rip off page
      setTickets(tickets.filter(t => t.id !== id));
    } catch (err) {
      alert('Updating sequence failed securely!');
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-900 text-white p-6 overflow-hidden">
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-700">
        <h1 className="text-3xl font-black flex items-center gap-3">
          <Flame className="text-orange-500 w-8 h-8 animate-pulse" /> 
          Active Kitchen Tickets
        </h1>
        <div className="flex gap-4">
          <span className="px-4 py-1 rounded-full bg-orange-500/20 text-orange-400 font-bold border border-orange-500/30">
            {tickets.filter(t => t.status === 'PREPARING').length} Preparing
          </span>
          <span className="px-4 py-1 rounded-full bg-blue-500/20 text-blue-400 font-bold border border-blue-500/30">
             {tickets.filter(t => t.status === 'PENDING').length} Pending
          </span>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 overflow-y-auto pb-8">
        {tickets.map(ticket => (
          <div key={ticket.id} className="bg-slate-800 rounded-3xl border border-slate-600 shadow-2xl flex flex-col h-96 overflow-hidden hover:border-slate-500 transition-colors">
            {/* Header */}
            <div className={`p-4 flex justify-between items-start ${ticket.status === 'PREPARING' ? 'bg-gradient-to-r from-orange-600 to-red-600' : 'bg-gradient-to-r from-blue-600 to-indigo-600'}`}>
               <div>
                  <h3 className="font-black text-2xl">{ticket.table}</h3>
                  <span className="text-white/80 font-medium text-sm">{ticket.waiter}</span>
               </div>
               <div className="flex items-center gap-1 font-bold bg-black/20 px-2 py-1 rounded-lg">
                 <Clock className="w-4 h-4" /> {ticket.time}
               </div>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
              {ticket.items.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center text-lg pb-3 border-b border-slate-700 last:border-0 pl-2">
                   <div className="flex items-center gap-4">
                      <span className="font-black text-2xl text-slate-400">{item.qty}x</span>
                      <span className="font-semibold">{item.name}</span>
                   </div>
                </div>
              ))}
            </div>

            {/* Action */}
            <div className="p-4 border-t border-slate-700 bg-slate-800/50">
               <button onClick={() => handleMarkReady(ticket.id)} className="w-full py-4 rounded-xl font-black text-lg flex items-center justify-center gap-2 bg-green-500 hover:bg-green-400 text-slate-900 transition-all shadow-[0_0_15px_rgba(34,197,94,0.3)]">
                 <CheckCircle className="w-6 h-6" /> Mark as Ready
               </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default KDS;
