import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { api } from '../utils/api';

const MenuManager = () => {
  const [items, setItems] = useState([]);

  // Integrate strictly dynamically relying over Subdomain protections 
  const fetchMenu = async () => {
    try {
      const res = await api.get('/menu/items');
      setItems(res.data);
    } catch (err) {
      console.error('Failed to fetch strictly protected menu items', err);
    }
  };

  useEffect(() => {
    fetchMenu();
  }, []);

  const [showModal, setShowModal] = useState(false);
  const [newItem, setNewItem] = useState({ name: '', category: '', price: '' });

  const handleAddItemSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/menu/items', {
        name: newItem.name,
        category: newItem.category,
        price: parseFloat(newItem.price),
        description: 'New menu item',
        isAvailable: true
      });
      fetchMenu(); // Re-sync local UI instantly resolving blank arrays
      setShowModal(false);
      setNewItem({ name: '', category: '', price: '' });
    } catch (err) {
      alert('Failed adding item: ' + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div className="p-8 max-w-6xl mx-auto h-full overflow-y-auto relative">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-black text-slate-800">Menu Catalog</h1>
          <p className="text-slate-500 font-medium">Manage generic components isolating dynamically across POS streams.</p>
        </div>
        <button onClick={() => setShowModal(true)} className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-6 py-3 rounded-xl flex items-center gap-2 transition-transform active:scale-95 shadow-md">
          <Plus className="w-5 h-5" /> Add New Item
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold">
            <tr>
              <th className="p-4 pl-6">Item Name</th>
              <th className="p-4">Category</th>
              <th className="p-4">Price</th>
              <th className="p-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {items.map(item => (
              <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="p-4 pl-6 font-bold text-slate-700">{item.name}</td>
                <td className="p-4 text-slate-500 font-medium">
                  <span className="bg-indigo-50 text-indigo-600 px-3 py-1 rounded-lg text-sm">{item.category?.name || 'Uncategorized'}</span>
                </td>
                <td className="p-4 font-black">${Number(item.price).toFixed(2)}</td>
                <td className="p-4">
                  <div className="flex justify-center gap-3">
                    <button className="p-2 text-slate-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"><Edit2 className="w-4 h-4" /></button>
                    <button className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
               <tr>
                 <td colSpan="4" className="p-8 text-center text-slate-400 font-medium">No menu items strictly mapped yet.</td>
               </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Premium Glassmorphism Add Item Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b border-slate-100 bg-slate-50">
              <h2 className="text-2xl font-black text-slate-800">New Item</h2>
              <p className="text-slate-500 text-sm font-medium">Instantly distribute updates natively.</p>
            </div>
            <form onSubmit={handleAddItemSubmit} className="p-6 space-y-4">
              <div>
                <label className="text-sm font-bold text-slate-700 mb-1 block">Item Name</label>
                <input required type="text" value={newItem.name} onChange={e => setNewItem({...newItem, name: e.target.value})} className="w-full border border-slate-200 bg-slate-50 rounded-xl px-4 py-3 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all font-medium text-slate-800" placeholder="Double Cheeseburger" />
              </div>
              <div>
                <label className="text-sm font-bold text-slate-700 mb-1 block">Category</label>
                <input required type="text" value={newItem.category} onChange={e => setNewItem({...newItem, category: e.target.value})} className="w-full border border-slate-200 bg-slate-50 rounded-xl px-4 py-3 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all font-medium text-slate-800" placeholder="Burgers" />
              </div>
              <div>
                <label className="text-sm font-bold text-slate-700 mb-1 block">Price ($)</label>
                <input required type="number" step="0.01" value={newItem.price} onChange={e => setNewItem({...newItem, price: e.target.value})} className="w-full border border-slate-200 bg-slate-50 rounded-xl px-4 py-3 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all font-bold text-slate-800" placeholder="12.99" />
              </div>
              <div className="pt-4 flex gap-3">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 px-4 py-3 rounded-xl font-bold text-slate-500 hover:bg-slate-100 transition-colors">Cancel</button>
                <button type="submit" className="flex-1 px-4 py-3 rounded-xl font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-md transition-all active:scale-95">Save Item</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MenuManager;
