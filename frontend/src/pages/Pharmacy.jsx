import { useEffect, useState } from 'react';
import { fetchPharmacy, addMedicine, updateMedicine, deleteMedicine } from '../services/api';
import { Pill, Search, Plus, Filter, AlertCircle, CheckCircle2, X, IndianRupee, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Pharmacy = () => {
    const [medicines, setMedicines] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({ name: '', category: '', stock: '', price: '', status: 'In Stock' });
    const [editingId, setEditingId] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const { data } = await fetchPharmacy();
            setMedicines(data);
        } catch (err) {
            setError('Failed to load pharmacy data.');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            if (editingId) {
                await updateMedicine(editingId, formData);
            } else {
                await addMedicine(formData);
            }
            setShowModal(false);
            setEditingId(null);
            setFormData({ name: '', category: '', stock: '', price: '', status: 'In Stock' });
            loadData();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to save medication record.');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Remove this pharmaceutical record?')) {
            await deleteMedicine(id);
            loadData();
        }
    };

    return (
        <div className="space-y-8 pb-10">
            <header className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-black tracking-tight">Pharmacy Inventory</h1>
                    <p className="text-muted-foreground font-medium mt-1 uppercase tracking-[1px] text-[10px]">Pharmaceutical Stock & Dispensing Control</p>
                </div>
                <button 
                    onClick={() => { setEditingId(null); setFormData({ name: '', category: '', stock: '', price: '', status: 'In Stock' }); setShowModal(true); }}
                    className="bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-xl flex items-center gap-2 font-bold transition-all shadow-lg shadow-primary/20"
                >
                    <Plus size={18} /> Add Medication
                </button>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <AnimatePresence>
                    {medicines.map((item, i) => (
                        <motion.div
                            key={item._id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="card-glass p-6 rounded-3xl relative overflow-hidden group"
                        >
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-10 h-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
                                    <Pill size={20} />
                                </div>
                                <div className="flex gap-2">
                                    <button onClick={() => { setEditingId(item._id); setFormData({...item}); setShowModal(true); }} className="p-1.5 hover:text-primary transition-colors"><Plus size={14} /></button>
                                    <button onClick={() => handleDelete(item._id)} className="p-1.5 hover:text-destructive transition-colors"><Trash2 size={14} /></button>
                                </div>
                            </div>
                            <h3 className="font-bold text-lg leading-tight mb-1">{item.name}</h3>
                            <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-6">{item.category}</p>
                            
                            <div className="flex items-end justify-between">
                                <div>
                                    <p className="text-[9px] font-black text-muted-foreground uppercase mb-1">Unit Price</p>
                                    <p className="text-xl font-black">₹{item.price}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-[9px] font-black text-muted-foreground uppercase mb-1">Available</p>
                                    <p className={`text-xl font-black ${item.stock < 50 ? 'text-warning' : ''}`}>{item.stock}</p>
                                </div>
                            </div>

                            {item.stock < 50 && (
                                <div className="mt-6 flex items-center gap-2 text-warning bg-warning/5 p-3 rounded-xl border border-warning/10">
                                    <AlertCircle size={14} />
                                    <span className="text-[10px] font-bold uppercase tracking-wider">Restock Protocol Required</span>
                                </div>
                            )}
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
                                <h2 className="text-2xl font-black tracking-tight">{editingId ? 'Modify Medication' : 'Register Medication'}</h2>
                                <button onClick={() => setShowModal(false)} className="w-10 h-10 flex items-center justify-center bg-muted rounded-xl hover:bg-muted-foreground/10 transition-colors"><X size={20} /></button>
                            </div>

                            {error && (
                                <div className="bg-destructive/10 text-destructive p-4 rounded-2xl mb-8 text-xs font-bold border border-destructive/20 flex items-start gap-3">
                                    <div className="mt-0.5"><AlertCircle size={14} /></div>
                                    {error}
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest ml-1">Medication Name</label>
                                    <input type="text" required className="w-full bg-muted/50 border border-input rounded-2xl py-3 px-5 text-sm font-semibold" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                                </div>
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest ml-1">Category</label>
                                        <input type="text" required className="w-full bg-muted/50 border border-input rounded-2xl py-3 px-5 text-sm font-semibold" value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest ml-1">Unit Price (INR)</label>
                                        <input type="number" required className="w-full bg-muted/50 border border-input rounded-2xl py-3 px-5 text-sm font-semibold" value={formData.price} onChange={(e) => setFormData({ ...formData, price: e.target.value })} />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest ml-1">Initial Stock</label>
                                        <input type="number" required className="w-full bg-muted/50 border border-input rounded-2xl py-3 px-5 text-sm font-semibold" value={formData.stock} onChange={(e) => setFormData({ ...formData, stock: e.target.value })} />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest ml-1">Status</label>
                                        <select className="w-full bg-muted/50 border border-input rounded-2xl py-3 px-5 text-sm font-semibold appearance-none" value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })}>
                                            <option value="In Stock">In Stock</option>
                                            <option value="Low Stock">Low Stock</option>
                                            <option value="Out of Stock">Out of Stock</option>
                                        </select>
                                    </div>
                                </div>
                                <button type="submit" className="w-full btn-enterprise bg-primary hover:bg-primary/90 text-white h-14 text-sm font-bold shadow-xl shadow-primary/20 mt-4">
                                    {editingId ? 'Update Pharmaceutical Record' : 'Authorize Stock Entry'}
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Pharmacy;
