import React, { useState, useEffect } from 'react';
import { ShoppingCart, Plus, Minus, Trash2 } from 'lucide-react';
import { api } from '../utils/api';

const PosTerminal = () => {
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState(null);
  const [items, setItems] = useState([]);
  const [cart, setCart] = useState([]);

  // Fetch organically straight natively leveraging standard Interceptors securely
  useEffect(() => {
    const fetchPosEntities = async () => {
      try {
        const res = await api.get('/menu/items');
        setItems(res.data);
      } catch (error) {
        console.error('POS Sync Failed:', error);
      }
    };
    fetchPosEntities();
  }, []);

  const handleDispatch = async () => {
    try {
      if (cart.length === 0) return;
      await api.post('/orders', {
        type: 'DINE_IN',
        paymentMethod: 'COD',
        items: cart.map(c => ({ menuItemId: c.menuItemId, quantity: c.quantity }))
      });
      alert('Order securely dispatched cleanly over DB constraints!');
      setCart([]);
    } catch (err) {
      alert('Failed dispatching. Validation constrained!');
    }
  };

  const addToCart = (item) => {
    const existing = cart.find(c => c.menuItemId === item.id);
    if (existing) {
      setCart(cart.map(c => c.menuItemId === item.id ? { ...c, quantity: c.quantity + 1 } : c));
    } else {
      setCart([...cart, { menuItemId: item.id, name: item.name, price: item.price, quantity: 1 }]);
    }
  };

  const total = cart.reduce((acc, c) => acc + (Number(c.price) * c.quantity), 0);

  return (
    <div className="flex h-full bg-slate-50 gap-6 p-6">
      {/* Menu Grid */}
      <div className="flex-1 flex flex-col">
        <div className="flex gap-3 mb-6 overflow-x-auto pb-2">
           <button className="px-6 py-2 rounded-full bg-indigo-600 text-white font-bold shadow-md">All Items</button>
           <button className="px-6 py-2 rounded-full bg-white text-slate-600 font-bold border border-slate-200">Burgers</button>
           <button className="px-6 py-2 rounded-full bg-white text-slate-600 font-bold border border-slate-200">Drinks</button>
        </div>
        
        <div className="grid grid-cols-3 xl:grid-cols-4 gap-4">
          {items.map((item) => (
            <div 
              key={item.id} 
              onClick={() => addToCart(item)}
              className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-indigo-300 transition-all cursor-pointer flex flex-col justify-between aspect-square"
            >
              <div className="w-12 h-12 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-500 font-black mb-4">
                {item.name.charAt(0)}
              </div>
              <div>
                <h3 className="font-bold text-slate-800 leading-tight mb-1">{item.name}</h3>
                <span className="text-pink-500 font-black">${Number(item.price).toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cart Panel via Glassmorphism structural layout */}
      <div className="w-96 flex flex-col bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
        <div className="p-6 bg-slate-800 text-white flex items-center gap-3">
          <ShoppingCart className="text-pink-400" />
          <h2 className="text-xl font-black">Current Order</h2>
        </div>

        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
          {cart.length === 0 ? (
             <div className="text-center text-slate-400 mt-10 font-medium">Cart is empty. Select items to begin.</div>
          ) : cart.map((c, i) => (
            <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
               <div>
                 <h4 className="font-bold text-slate-700">{c.name}</h4>
                 <div className="text-slate-400 text-sm font-medium">${Number(c.price).toFixed(2)}</div>
               </div>
               <div className="flex items-center gap-3 bg-white px-2 py-1 rounded-lg border border-slate-200 shadow-sm">
                 <button className="text-slate-400 hover:text-indigo-500"><Minus className="w-4 h-4" /></button>
                 <span className="font-bold w-4 text-center">{c.quantity}</span>
                 <button className="text-slate-400 hover:text-indigo-500"><Plus className="w-4 h-4" /></button>
               </div>
            </div>
          ))}
        </div>

        <div className="p-6 bg-slate-50 border-t border-slate-200">
           <div className="flex justify-between items-center mb-6">
             <span className="text-lg font-bold text-slate-500">Total</span>
             <span className="text-3xl font-black text-slate-800">${total.toFixed(2)}</span>
           </div>
           <button onClick={handleDispatch} className="w-full py-4 rounded-2xl bg-indigo-500 hover:bg-indigo-600 text-white font-black text-lg shadow-lg flex justify-center items-center gap-2 transition-transform active:scale-95">
             <ShoppingCart /> Dispatch to Kitchen
           </button>
        </div>
      </div>
    </div>
  );
};

export default PosTerminal;
