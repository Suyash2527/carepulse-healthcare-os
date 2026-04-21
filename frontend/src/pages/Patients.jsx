import { useEffect, useState } from 'react';
import { fetchPatients, createPatient, deletePatient, updatePatient } from '../services/api';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Trash2, 
  Edit3, 
  X, 
  UserPlus, 
  Phone, 
  MapPin, 
  Activity, 
  Search,
  Filter,
  CheckCircle2,
  FileText,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
  ShieldAlert
} from 'lucide-react';

const Patients = () => {
    const [patients, setPatients] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({ name: '', age: '', gender: 'Male', phone: '', address: '', disease: '' });
    const [editingId, setEditingId] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        loadPatients();
    }, []);

    const loadPatients = async () => {
        setIsLoading(true);
        try {
            const { data } = await fetchPatients();
            setPatients(data);
        } catch (err) {
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (editingId) {
            await updatePatient(editingId, formData);
        } else {
            await createPatient(formData);
        }
        setShowModal(false);
        setEditingId(null);
        setFormData({ name: '', age: '', gender: 'Male', phone: '', address: '', disease: '' });
        loadPatients();
    };

    const handleEdit = (patient) => {
        setEditingId(patient._id);
        setFormData({ ...patient });
        setShowModal(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Confirm deletion of patient electronic health record?')) {
            await deletePatient(id);
            loadPatients();
        }
    };

    const filteredPatients = patients.filter(p => 
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        p.disease.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-8 pb-10">
            <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-black tracking-tight">Patient Registry</h1>
                    <p className="text-muted-foreground font-medium mt-1 uppercase tracking-[1px] text-[10px]">Secure Electronic Health Records (EHR)</p>
                </div>
                <div className="flex gap-3">
                  <button className="bg-muted px-5 py-2.5 rounded-xl text-sm font-bold border hover:bg-accent transition-all flex items-center gap-2">
                    <FileText size={18} /> Export CSV
                  </button>
                  <button 
                      onClick={() => { setEditingId(null); setFormData({ name: '', age: '', gender: 'Male', phone: '', address: '', disease: '' }); setShowModal(true); }}
                      className="bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-xl flex items-center gap-2 font-bold transition-all shadow-lg shadow-primary/20"
                  >
                      <UserPlus size={18} /> Add Patient
                  </button>
                </div>
            </header>

            <div className="flex flex-col md:flex-row gap-4 items-center justify-between card-glass p-3 rounded-2xl">
                <div className="relative flex-1 w-full">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                    <input 
                        type="text" 
                        placeholder="Filter registry by name or diagnosis..." 
                        className="w-full bg-muted/30 border border-transparent rounded-xl py-2.5 pl-12 pr-4 text-sm focus:outline-none focus:bg-background focus:border-primary/30 transition-all font-medium"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex gap-2">
                    <button className="p-2.5 bg-muted/50 text-muted-foreground hover:text-foreground rounded-xl border border-transparent transition-all">
                        <Filter size={20} />
                    </button>
                    <div className="h-10 w-px bg-border mx-2" />
                    <div className="flex items-center gap-2 px-3">
                        <span className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Showing:</span>
                        <span className="text-xs font-black text-primary bg-primary/10 px-2.5 py-1 rounded-lg">{filteredPatients.length} Records</span>
                    </div>
                </div>
            </div>

            <div className="card-glass rounded-[2rem] overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-muted/30 text-muted-foreground text-[10px] font-black uppercase tracking-[2px]">
                                <th className="px-8 py-5">Full Name & ID</th>
                                <th className="px-8 py-5">Diagnosis & Demographics</th>
                                <th className="px-8 py-5">Communication</th>
                                <th className="px-8 py-5">System Status</th>
                                <th className="px-8 py-5 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {isLoading ? (
                                [1, 2, 3, 4, 5].map(i => (
                                    <tr key={i} className="animate-pulse">
                                        <td colSpan="5" className="px-8 py-8 h-20 bg-muted/10"></td>
                                    </tr>
                                ))
                            ) : (
                                <AnimatePresence>
                                    {filteredPatients.map((patient, i) => (
                                        <motion.tr 
                                            key={patient._id}
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ delay: i * 0.03 }}
                                            className="hover:bg-accent/30 transition-colors group"
                                        >
                                            <td className="px-8 py-6">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-12 h-12 rounded-2xl bg-muted border flex items-center justify-center text-muted-foreground font-black text-sm group-hover:bg-primary group-hover:text-white transition-all">
                                                        {patient.name.charAt(0)}
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-sm leading-none">{patient.name}</p>
                                                        <p className="text-[10px] text-muted-foreground font-bold mt-1.5 uppercase tracking-wider">#{patient._id.slice(-6)}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6">
                                                <div className="flex flex-col gap-1.5">
                                                    <div className="flex items-center gap-2 text-xs font-bold text-foreground">
                                                        <Activity size={12} className="text-primary" />
                                                        {patient.disease}
                                                    </div>
                                                    <div className="text-[10px] text-muted-foreground font-black uppercase tracking-widest">
                                                        {patient.gender} • {patient.age} Yrs
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6">
                                                <div className="space-y-1.5">
                                                    <div className="flex items-center gap-2 text-xs text-muted-foreground font-bold">
                                                        <Phone size={12} className="text-muted-foreground/50" />
                                                        {patient.phone}
                                                    </div>
                                                    <div className="flex items-center gap-2 text-[10px] text-muted-foreground font-bold uppercase tracking-wider">
                                                        <MapPin size={12} className="text-muted-foreground/50" />
                                                        {patient.address}
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6">
                                                <div className="flex items-center gap-2 px-3 py-1.5 bg-success/10 text-success rounded-xl w-fit text-[10px] font-black uppercase tracking-widest border border-success/20">
                                                    <CheckCircle2 size={12} />
                                                    Active Admit
                                                </div>
                                            </td>
                                            <td className="px-8 py-6 text-right">
                                                <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <button onClick={() => handleEdit(patient)} className="p-2 bg-muted hover:bg-primary/10 hover:text-primary rounded-lg transition-all border border-transparent hover:border-primary/20"><Edit3 size={16} /></button>
                                                    <button onClick={() => handleDelete(patient._id)} className="p-2 bg-muted hover:bg-destructive/10 hover:text-destructive rounded-lg transition-all border border-transparent hover:border-destructive/20"><Trash2 size={16} /></button>
                                                    <button className="p-2 bg-muted rounded-lg text-muted-foreground"><MoreHorizontal size={16} /></button>
                                                </div>
                                            </td>
                                        </motion.tr>
                                    ))}
                                </AnimatePresence>
                            )}
                        </tbody>
                    </table>
                </div>

                {!isLoading && filteredPatients.length === 0 && (
                    <div className="p-32 text-center">
                        <div className="w-16 h-16 bg-muted/50 rounded-3xl flex items-center justify-center mx-auto mb-6 text-muted-foreground">
                            <Search size={32} />
                        </div>
                        <p className="text-muted-foreground font-black uppercase tracking-widest text-xs italic">Zero matching EHR records found.</p>
                    </div>
                )}

                <div className="bg-muted/30 px-8 py-4 border-t flex items-center justify-between">
                    <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Registry Version 4.2.0-LTS</p>
                    <div className="flex items-center gap-2">
                        <button className="p-2 bg-background border rounded-lg text-muted-foreground hover:text-foreground disabled:opacity-50" disabled><ChevronLeft size={16} /></button>
                        <span className="text-xs font-black px-4">Page 01 of 01</span>
                        <button className="p-2 bg-background border rounded-lg text-muted-foreground hover:text-foreground disabled:opacity-50" disabled><ChevronRight size={16} /></button>
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {showModal && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowModal(false)} className="absolute inset-0 bg-background/60 backdrop-blur-sm" />
                        <motion.div 
                            initial={{ scale: 0.95, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.95, opacity: 0, y: 20 }}
                            className="w-full max-w-2xl bg-card border rounded-[2.5rem] p-10 z-[110] relative shadow-2xl"
                        >
                            <div className="flex items-center justify-between mb-10">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center">
                                        <Activity size={24} strokeWidth={2.5} />
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-black tracking-tight">{editingId ? 'Modify EHR' : 'New Admission'}</h2>
                                        <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-[2px] mt-1">Registry Authorization required</p>
                                    </div>
                                </div>
                                <button onClick={() => setShowModal(false)} className="w-10 h-10 flex items-center justify-center bg-muted rounded-xl hover:bg-muted-foreground/10 transition-colors"><X size={20} /></button>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest ml-1">Full Legal Name</label>
                                        <input type="text" required className="w-full bg-muted/50 border border-input rounded-2xl py-3 px-5 text-sm focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all font-semibold" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest ml-1">Date of Birth / Age</label>
                                        <input type="number" required className="w-full bg-muted/50 border border-input rounded-2xl py-3 px-5 text-sm focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all font-semibold" value={formData.age} onChange={(e) => setFormData({ ...formData, age: e.target.value })} />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest ml-1">Biological Gender</label>
                                        <select className="w-full bg-muted/50 border border-input rounded-2xl py-3 px-5 text-sm focus:outline-none appearance-none font-semibold" value={formData.gender} onChange={(e) => setFormData({ ...formData, gender: e.target.value })}>
                                            <option value="Male">Male</option>
                                            <option value="Female">Female</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest ml-1">Secure Extension</label>
                                        <input type="text" required className="w-full bg-muted/50 border border-input rounded-2xl py-3 px-5 text-sm focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all font-semibold" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest ml-1">Residential Coordinates (Address)</label>
                                    <input type="text" required className="w-full bg-muted/50 border border-input rounded-2xl py-3 px-5 text-sm focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all font-semibold" value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest ml-1">EHR Primary Diagnosis</label>
                                    <div className="relative">
                                        <ShieldAlert className="absolute left-4 top-1/2 -translate-y-1/2 text-primary" size={16} />
                                        <input type="text" required className="w-full bg-muted/50 border border-input rounded-2xl py-3 pl-12 pr-5 text-sm focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all font-semibold" placeholder="e.g. Chronic Lymphocytic Leukemia" value={formData.disease} onChange={(e) => setFormData({ ...formData, disease: e.target.value })} />
                                    </div>
                                </div>

                                <button type="submit" className="w-full btn-enterprise bg-primary hover:bg-primary/90 text-white h-14 text-sm font-bold mt-4 shadow-xl shadow-primary/20">
                                    {editingId ? 'Modify EHR Record' : 'Authorize Admission'}
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Patients;
