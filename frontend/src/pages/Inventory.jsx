import { useEffect, useState } from 'react';
import { fetchInventory, addInventoryItem, updateInventoryItem, deleteInventoryItem } from '../services/api';
import { Box, Search, Plus, Filter, ShieldCheck, AlertTriangle, X, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Inventory = () => {
    const [items, setItems] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({ itemName: '', category: '', stock: '', location: '', status: 'Optimal' });
    const [editingId, setEditingId] = useState(null);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        const { data } = await fetchInventory();
        setItems(data);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (editingId) {
            await updateInventoryItem(editingId, formData);
        } else {
            await addInventoryItem(formData);
        }
        setShowModal(false);
        setEditingId(null);
        setFormData({ itemName: '', category: '', stock: '', location: '', status: 'Optimal' });
        loadData();
    };

    const handleDelete = async (id) => {
        if (window.confirm('Remove this supply record?')) {
            await deleteInventoryItem(id);
            loadData();
        }
    };

    return (
        <div className="space-y-8 pb-10">
            <header className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-black tracking-tight">Hospital Inventory</h1>
                    <p className="text-muted-foreground font-medium mt-1 uppercase tracking-[1px] text-[10px]">Clinical Supplies & Equipment Logistics</p>
                </div>
                <button 
                    onClick={() => { setEditingId(null); setFormData({ itemName: '', category: '', stock: '', location: '', status: 'Optimal' }); setShowModal(true); }}
                    className="bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-xl flex items-center gap-2 font-bold transition-all shadow-lg shadow-primary/20"
                >
                    <Plus size={18} /> Log Supply
                </button>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <AnimatePresence>
                    {items.map((item, i) => (
                        <motion.div
                            key={item._id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="card-glass p-6 rounded-3xl relative overflow-hidden group"
                        >
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-10 h-10 bg-muted rounded-xl flex items-center justify-center text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary transition-all">
                                    <Box size={20} />
                                </div>
                                <div className="flex gap-2">
                                    <button onClick={() => { setEditingId(item._id); setFormData({...item}); setShowModal(true); }} className="p-1.5 hover:text-primary transition-colors"><Plus size={14} /></button>
                                    <button onClick={() => handleDelete(item._id)} className="p-1.5 hover:text-destructive transition-colors"><Trash2 size={14} /></button>
                                </div>
                            </div>
                            <h3 className="font-bold text-lg leading-tight mb-1">{item.itemName}</h3>
                            <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-6">{item.category}</p>
                            
                            <div className="space-y-3">
                                <div className="flex justify-between items-center text-xs font-bold">
                                    <span className="text-muted-foreground">Available Units</span>
                                    <span className={item.stock < 100 ? 'text-destructive' : ''}>{item.stock}</span>
                                </div>
                                <div className="w-full bg-muted h-1.5 rounded-full overflow-hidden">
                                    <div 
                                        className={`h-full rounded-full ${item.stock < 100 ? 'bg-destructive' : item.stock < 500 ? 'bg-warning' : 'bg-success'}`} 
                                        style={{ width: `${Math.min((item.stock / 1500) * 100, 100)}%` }} 
                                    />
                                </div>
                                <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-widest text-muted-foreground pt-2">
                                    <span>Location: {item.location}</span>
                                    <span>{item.status}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            <AnimatePresence>
                {showModal && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowModal(false)} className="absolute inset-0 bg-background/60 backdrop-blur-sm" />
                        <motion.div 
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                            className="w-full max-w-xl bg-card border rounded-[2.5rem] p-10 z-[110] relative shadow-2xl"
                        >
                            <div className="flex items-center justify-between mb-10">
                                <h2 className="text-2xl font-black tracking-tight">{editingId ? 'Modify Supply' : 'Log New Supply'}</h2>
                                <button onClick={() => setShowModal(false)} className="w-10 h-10 flex items-center justify-center bg-muted rounded-xl hover:bg-muted-foreground/10 transition-colors"><X size={20} /></button>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest ml-1">Item Designation</label>
                                    <input type="text" required className="w-full bg-muted/50 border border-input rounded-2xl py-3 px-5 text-sm font-semibold" value={formData.itemName} onChange={(e) => setFormData({ ...formData, itemName: e.target.value })} />
                                </div>
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest ml-1">Supply Category</label>
                                        <input type="text" required className="w-full bg-muted/50 border border-input rounded-2xl py-3 px-5 text-sm font-semibold" value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest ml-1">Storage Location</label>
                                        <input type="text" required className="w-full bg-muted/50 border border-input rounded-2xl py-3 px-5 text-sm font-semibold" value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest ml-1">Current Stock Level</label>
                                        <input type="number" required className="w-full bg-muted/50 border border-input rounded-2xl py-3 px-5 text-sm font-semibold" value={formData.stock} onChange={(e) => setFormData({ ...formData, stock: e.target.value })} />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest ml-1">Integrity Status</label>
                                        <select className="w-full bg-muted/50 border border-input rounded-2xl py-3 px-5 text-sm font-semibold appearance-none" value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })}>
                                            <option value="Optimal">Optimal</option>
                                            <option value="Warning">Warning</option>
                                            <option value="Critical">Critical</option>
                                        </select>
                                    </div>
                                </div>
                                <button type="submit" className="w-full btn-enterprise bg-primary hover:bg-primary/90 text-white h-14 text-sm font-bold shadow-xl shadow-primary/20 mt-4">
                                    {editingId ? 'Authorize Update' : 'Initialize Supply Protocol'}
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Inventory;
