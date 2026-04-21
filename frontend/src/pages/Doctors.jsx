import { useEffect, useState } from 'react';
import { fetchDoctors, addDoctor, deleteDoctor, updateDoctor } from '../services/api';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Trash2, 
  Edit3, 
  X, 
  Stethoscope, 
  Briefcase, 
  Phone, 
  CheckCircle2, 
  AlertCircle,
  ShieldCheck,
  Star,
  Search,
  Filter,
  GraduationCap
} from 'lucide-react';

const Doctors = () => {
    const [doctors, setDoctors] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({ name: '', specialization: '', experience: '', phone: '', availability: true });
    const [editingId, setEditingId] = useState(null);

    useEffect(() => {
        loadDoctors();
    }, []);

    const loadDoctors = async () => {
        const { data } = await fetchDoctors();
        setDoctors(data);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (editingId) {
            await updateDoctor(editingId, formData);
        } else {
            await addDoctor(formData);
        }
        setShowModal(false);
        setEditingId(null);
        setFormData({ name: '', specialization: '', experience: '', phone: '', availability: true });
        loadDoctors();
    };

    return (
        <div className="space-y-8 pb-10">
            <header className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-black tracking-tight">Personnel Directory</h1>
                    <p className="text-muted-foreground font-medium mt-1 uppercase tracking-[1px] text-[10px]">Medical Staff & Surgical Specialists</p>
                </div>
                <button 
                    onClick={() => { setEditingId(null); setFormData({ name: '', specialization: '', experience: '', phone: '', availability: true }); setShowModal(true); }}
                    className="bg-secondary hover:bg-secondary/90 text-white px-6 py-2.5 rounded-xl flex items-center gap-2 font-bold transition-all shadow-lg shadow-secondary/20"
                >
                    <Plus size={18} /> Credential Staff
                </button>
            </header>

            <div className="flex gap-4 p-3 card-glass rounded-2xl items-center">
                <div className="relative flex-1">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                    <input type="text" placeholder="Search by name, specialization, or credentials..." className="w-full bg-muted/30 border-none rounded-xl py-2.5 pl-12 pr-4 text-sm font-medium focus:ring-2 focus:ring-secondary/20" />
                </div>
                <button className="p-2.5 bg-muted rounded-xl text-muted-foreground hover:bg-secondary/10 hover:text-secondary transition-colors border"><Filter size={20} /></button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                <AnimatePresence>
                    {doctors.map((doctor, i) => (
                        <motion.div
                            key={doctor._id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.05 }}
                            className="card-glass p-8 rounded-[2.5rem] relative group border border-border/50"
                        >
                            <div className="flex items-start justify-between mb-8">
                                <div className="w-16 h-16 bg-secondary/10 text-secondary rounded-2xl flex items-center justify-center border border-secondary/10">
                                    <Stethoscope size={32} strokeWidth={2} />
                                </div>
                                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button onClick={() => handleSubmit(doctor)} className="p-2.5 bg-muted hover:bg-secondary/10 hover:text-secondary rounded-xl transition-all border"><Edit3 size={16} /></button>
                                    <button onClick={() => addDoctor(doctor._id)} className="p-2.5 bg-muted hover:bg-destructive/10 hover:text-destructive rounded-xl transition-all border"><Trash2 size={16} /></button>
                                </div>
                            </div>

                            <div>
                                <div className="flex items-center gap-2 mb-1">
                                    <h3 className="text-xl font-black tracking-tight group-hover:text-secondary transition-colors">Dr. {doctor.name}</h3>
                                    <CheckCircle2 size={16} className="text-secondary" />
                                </div>
                                <p className="text-xs font-black text-muted-foreground uppercase tracking-widest">{doctor.specialization}</p>
                            </div>

                            <div className="mt-8 grid grid-cols-2 gap-4">
                                <div className="bg-muted/50 rounded-2xl p-4 border flex flex-col items-center justify-center">
                                    <Briefcase size={16} className="text-muted-foreground mb-1" />
                                    <span className="text-xs font-black">{doctor.experience} Yrs Exp</span>
                                </div>
                                <div className="bg-muted/50 rounded-2xl p-4 border flex flex-col items-center justify-center">
                                    <Star size={16} className="text-warning mb-1" />
                                    <span className="text-xs font-black">4.9 / 5.0</span>
                                </div>
                            </div>

                            <div className="mt-8 pt-6 border-t flex items-center justify-between">
                                <div className="flex items-center gap-2 text-[10px] font-black text-muted-foreground uppercase tracking-[1px]">
                                    <Phone size={12} className="text-secondary" /> {doctor.phone}
                                </div>
                                <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5 ${doctor.availability ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'}`}>
                                    <div className={`w-1.5 h-1.5 rounded-full ${doctor.availability ? 'bg-success animate-pulse' : 'bg-warning'}`} />
                                    {doctor.availability ? 'On Duty' : 'Inactive'}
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
                            className="w-full max-w-2xl bg-card border rounded-[2.5rem] p-12 z-[110] relative"
                        >
                            <div className="flex items-center justify-between mb-10">
                                <div className="flex items-center gap-4">
                                    <div className="w-14 h-14 bg-secondary/10 text-secondary rounded-3xl flex items-center justify-center">
                                        <ShieldCheck size={32} />
                                    </div>
                                    <div>
                                        <h2 className="text-3xl font-black tracking-tight">{editingId ? 'Modify Credentials' : 'Staff Onboarding'}</h2>
                                        <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-[2px] mt-1">Medical Personnel Security Authorization</p>
                                    </div>
                                </div>
                                <button onClick={() => setShowModal(false)} className="w-10 h-10 flex items-center justify-center bg-muted rounded-xl hover:bg-muted-foreground/10 transition-colors"><X size={20} /></button>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-8">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest ml-1">Professional Identity</label>
                                    <input type="text" required className="w-full bg-muted/50 border border-input rounded-2xl py-4 px-6 text-sm font-semibold focus:ring-4 focus:ring-secondary/10 focus:border-secondary transition-all" placeholder="e.g. Dr. Alexander Wright" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                                </div>

                                <div className="grid grid-cols-2 gap-8">
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest ml-1">Clinical Domain</label>
                                        <input type="text" required className="w-full bg-muted/50 border border-input rounded-2xl py-4 px-6 text-sm font-semibold focus:ring-4 focus:ring-secondary/10 focus:border-secondary transition-all" placeholder="Neurosurgeon" value={formData.specialization} onChange={(e) => setFormData({ ...formData, specialization: e.target.value })} />
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest ml-1">Practice Tenure (Years)</label>
                                        <input type="number" required className="w-full bg-muted/50 border border-input rounded-2xl py-4 px-6 text-sm font-semibold focus:ring-4 focus:ring-secondary/10 focus:border-secondary transition-all" placeholder="e.g. 15" value={formData.experience} onChange={(e) => setFormData({ ...formData, experience: e.target.value })} />
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest ml-1">Secure Personnel Extension</label>
                                    <input type="text" required className="w-full bg-muted/50 border border-input rounded-2xl py-4 px-6 text-sm font-semibold focus:ring-4 focus:ring-secondary/10 focus:border-secondary transition-all" placeholder="+1-XXX-XXX-XXXX" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
                                </div>

                                <div className="flex items-center gap-4 bg-muted/50 p-6 rounded-3xl border border-dashed">
                                    <input type="checkbox" id="avail" className="w-6 h-6 accent-secondary rounded-lg cursor-pointer" checked={formData.availability} onChange={(e) => setFormData({ ...formData, availability: e.target.checked })} />
                                    <div className="flex flex-col">
                                        <label htmlFor="avail" className="text-sm font-black cursor-pointer">Active Duty Authorization</label>
                                        <p className="text-[10px] text-muted-foreground font-bold uppercase mt-1">Toggle current hospital station status</p>
                                    </div>
                                </div>

                                <button type="submit" className="w-full btn-enterprise bg-secondary hover:bg-secondary/90 text-white h-16 text-sm font-bold shadow-xl shadow-secondary/20">
                                    {editingId ? 'Modify Staff Credentials' : 'Authorize Medical Professional'}
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Doctors;
