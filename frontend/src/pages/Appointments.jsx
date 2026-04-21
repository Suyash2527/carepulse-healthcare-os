import { useEffect, useState } from 'react';
import { fetchAppointments, createAppointment, cancelAppointment, fetchPatients, fetchDoctors } from '../services/api';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  X, 
  CalendarDays, 
  Clock, 
  CheckCircle, 
  Clock3, 
  Trash2, 
  Search,
  Filter,
  ShieldCheck,
  ChevronRight,
  User,
  Stethoscope,
  MoreVertical
} from 'lucide-react';

const Appointments = () => {
    const [appointments, setAppointments] = useState([]);
    const [patients, setPatients] = useState([]);
    const [doctors, setDoctors] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({ patientId: '', doctorId: '', date: '', time: '', status: 'Pending' });

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        const [appRes, patRes, docRes] = await Promise.all([
            fetchAppointments(),
            fetchPatients(),
            fetchDoctors()
        ]);
        setAppointments(appRes.data);
        setPatients(patRes.data);
        setDoctors(docRes.data);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        await createAppointment(formData);
        setShowModal(false);
        setFormData({ patientId: '', doctorId: '', date: '', time: '', status: 'Pending' });
        loadData();
    };

    const handleDelete = async (id) => {
        if (window.confirm('Cancel this medical consultation protocol?')) {
            await cancelAppointment(id);
            loadData();
        }
    };

    return (
        <div className="space-y-8 pb-10">
            <header className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-black tracking-tight">Consultation Scheduler</h1>
                    <p className="text-muted-foreground font-medium mt-1 uppercase tracking-[1px] text-[10px]">Real-time clinical slot synchronization</p>
                </div>
                <button 
                    onClick={() => setShowModal(true)}
                    className="bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-xl flex items-center gap-2 font-bold transition-all shadow-lg shadow-primary/20"
                >
                    <Plus size={18} /> Book Consultation
                </button>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-3 card-glass rounded-2xl items-center">
              <div className="relative flex-1 lg:col-span-2">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                  <input type="text" placeholder="Search scheduler..." className="w-full bg-muted/30 border-none rounded-xl py-2 pl-12 text-sm font-medium focus:ring-2 focus:ring-primary/20" />
              </div>
              <div className="flex items-center gap-2 px-4 border-l border-r h-8">
                <span className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Active Slots:</span>
                <span className="text-xs font-black">{appointments.length}</span>
              </div>
              <button className="bg-muted px-4 py-2 rounded-xl text-xs font-bold border flex items-center justify-center gap-2">
                <CalendarDays size={14} /> Full Calendar
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4">
                <AnimatePresence>
                    {appointments.map((app, i) => (
                        <motion.div
                            key={app._id}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.05 }}
                            className="card-glass p-6 rounded-3xl border border-border/50 group hover:border-primary/20 transition-all flex flex-col lg:flex-row items-center gap-8 relative overflow-hidden"
                        >
                            <div className="flex items-center gap-6 flex-1 w-full lg:w-auto">
                                <div className="w-14 h-14 bg-muted/50 rounded-2xl flex items-center justify-center text-muted-foreground shrink-0 group-hover:bg-primary group-hover:text-white transition-all">
                                    <CalendarDays size={24} />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <div className="flex items-center gap-2 mb-1.5">
                                        <p className="text-[10px] text-primary font-black uppercase tracking-widest">Ref: {app._id.slice(-6).toUpperCase()}</p>
                                        <div className={`w-1.5 h-1.5 rounded-full ${app.status === 'Confirmed' ? 'bg-success' : 'bg-warning'} animate-pulse`} />
                                    </div>
                                    <div className="flex items-center gap-4 flex-wrap">
                                        <div className="flex items-center gap-3 bg-muted/30 px-3 py-1.5 rounded-xl border">
                                            <User size={14} className="text-muted-foreground" />
                                            <p className="font-bold text-sm truncate">{app.patientId?.name}</p>
                                        </div>
                                        <ChevronRight size={14} className="text-muted-foreground/30" />
                                        <div className="flex items-center gap-3 bg-primary/5 px-3 py-1.5 rounded-xl border border-primary/10">
                                            <Stethoscope size={14} className="text-primary" />
                                            <p className="font-bold text-primary text-sm">Dr. {app.doctorId?.name}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="h-10 w-px bg-border hidden lg:block" />

                            <div className="flex items-center gap-10 w-full lg:w-auto shrink-0">
                                <div className="space-y-1">
                                    <div className="flex items-center gap-2 text-sm font-black">
                                        <CalendarDays size={14} className="text-primary" />
                                        {new Date(app.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                    </div>
                                    <div className="flex items-center gap-2 text-[10px] font-black text-muted-foreground uppercase tracking-widest">
                                        <Clock size={14} className="text-muted-foreground/50" />
                                        {app.time}
                                    </div>
                                </div>

                                <div className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 border ${app.status === 'Confirmed' ? 'bg-success/10 text-success border-success/20' : 'bg-warning/10 text-warning border-warning/20'}`}>
                                    {app.status === 'Confirmed' ? <CheckCircle size={14} /> : <Clock3 size={14} />}
                                    {app.status}
                                </div>

                                <div className="flex gap-2">
                                    <button onClick={() => handleDelete(app._id)} className="p-2.5 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-xl transition-all border border-transparent hover:border-destructive/20">
                                        <Trash2 size={18} />
                                    </button>
                                    <button className="p-2.5 text-muted-foreground bg-muted/50 rounded-xl border hover:bg-muted transition-colors">
                                        <MoreVertical size={18} />
                                    </button>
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
                            className="w-full max-w-2xl bg-card border rounded-[2.5rem] p-12 z-[110] relative shadow-2xl"
                        >
                            <div className="flex items-center justify-between mb-10">
                                <div className="flex items-center gap-4">
                                    <div className="w-14 h-14 bg-primary/10 text-primary rounded-3xl flex items-center justify-center border border-primary/10">
                                        <ShieldCheck size={32} />
                                    </div>
                                    <div>
                                        <h2 className="text-3xl font-black tracking-tight">Booking Hub</h2>
                                        <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-[2px] mt-1">Medical Consultation Scheduling</p>
                                    </div>
                                </div>
                                <button onClick={() => setShowModal(false)} className="w-10 h-10 flex items-center justify-center bg-muted rounded-xl hover:bg-muted-foreground/10 transition-colors"><X size={20} /></button>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-8">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest ml-1">Select Patient Registry</label>
                                    <select required className="w-full bg-muted/50 border border-input rounded-2xl py-4 px-6 text-sm font-semibold focus:ring-4 focus:ring-primary/10 appearance-none" onChange={(e) => setFormData({ ...formData, patientId: e.target.value })}>
                                        <option value="">Search patient database...</option>
                                        {patients.map(p => <option key={p._id} value={p._id}>{p.name}</option>)}
                                    </select>
                                </div>

                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest ml-1">Assign Clinical Specialist</label>
                                    <select required className="w-full bg-muted/50 border border-input rounded-2xl py-4 px-6 text-sm font-semibold focus:ring-4 focus:ring-primary/10 appearance-none" onChange={(e) => setFormData({ ...formData, doctorId: e.target.value })}>
                                        <option value="">Select doctor for consultation...</option>
                                        {doctors.map(d => <option key={d._id} value={d._id}>Dr. {d.name} — {d.specialization}</option>)}
                                    </select>
                                </div>

                                <div className="grid grid-cols-2 gap-8">
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest ml-1">Preferred Date</label>
                                        <input type="date" required className="w-full bg-muted/50 border border-input rounded-2xl py-4 px-6 text-sm font-semibold focus:ring-4 focus:ring-primary/10" onChange={(e) => setFormData({ ...formData, date: e.target.value })} />
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest ml-1">Time Slot</label>
                                        <input type="time" required className="w-full bg-muted/50 border border-input rounded-2xl py-4 px-6 text-sm font-semibold focus:ring-4 focus:ring-primary/10" onChange={(e) => setFormData({ ...formData, time: e.target.value })} />
                                    </div>
                                </div>

                                <button type="submit" className="w-full btn-enterprise bg-primary hover:bg-primary/90 text-white h-16 text-sm font-bold shadow-xl shadow-primary/20">
                                    Confirm Consultation Protocol
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Appointments;
