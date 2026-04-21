import { useEffect, useState } from 'react';
import { fetchBills, generateBill, deleteBill, fetchPatients } from '../services/api';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  X, 
  ReceiptText, 
  IndianRupee, 
  Trash2, 
  CheckCircle2, 
  Clock, 
  Download,
  CreditCard,
  TrendingUp,
  FileText,
  Search,
  Filter
} from 'lucide-react';

const Billing = () => {
    const [bills, setBills] = useState([]);
    const [patients, setPatients] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({ patientId: '', amount: '', paymentStatus: 'Pending' });

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        const [billRes, patRes] = await Promise.all([fetchBills(), fetchPatients()]);
        setBills(billRes.data);
        setPatients(patRes.data);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        await generateBill(formData);
        setShowModal(false);
        setFormData({ patientId: '', amount: '', paymentStatus: 'Pending' });
        loadData();
    };

    const handleDelete = async (id) => {
        if (window.confirm('Void this financial reconciliation record?')) {
            await deleteBill(id);
            loadData();
        }
    };

    const totalRevenue = bills.reduce((acc, b) => acc + (b.paymentStatus === 'Paid' ? b.amount : 0), 0);
    const pendingRevenue = bills.reduce((acc, b) => acc + (b.paymentStatus !== 'Paid' ? b.amount : 0), 0);

    return (
        <div className="space-y-8 pb-10">
            <header className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-black tracking-tight">Financial Operations</h1>
                    <p className="text-muted-foreground font-medium mt-1 uppercase tracking-[1px] text-[10px]">Medical Billing & Revenue Management</p>
                </div>
                <button 
                    onClick={() => setShowModal(true)}
                    className="bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-xl flex items-center gap-2 font-bold transition-all shadow-lg shadow-primary/20"
                >
                    <Plus size={18} /> Issue Invoice
                </button>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="card-glass p-8 rounded-[2.5rem] bg-primary/[0.03] border-primary/10">
                    <div className="flex items-center justify-between mb-6">
                        <div className="w-12 h-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center">
                            <IndianRupee size={24} strokeWidth={2.5} />
                        </div>
                        <TrendingUp size={16} className="text-success" />
                    </div>
                    <p className="text-muted-foreground text-[10px] font-black uppercase tracking-widest">Total Settled Revenue</p>
                    <h3 className="text-4xl font-black mt-2">₹{totalRevenue.toLocaleString()}</h3>
                </div>
                <div className="card-glass p-8 rounded-[2.5rem] bg-warning/[0.03] border-warning/10">
                    <div className="flex items-center justify-between mb-6">
                        <div className="w-12 h-12 bg-warning/10 text-warning rounded-2xl flex items-center justify-center">
                            <Clock size={24} strokeWidth={2.5} />
                        </div>
                        <span className="text-[10px] font-black text-muted-foreground">Pending</span>
                    </div>
                    <p className="text-muted-foreground text-[10px] font-black uppercase tracking-widest">Outstanding Claims</p>
                    <h3 className="text-4xl font-black mt-2">₹{pendingRevenue.toLocaleString()}</h3>
                </div>
                <div className="card-glass p-8 rounded-[2.5rem] border border-dashed flex flex-col justify-center items-center text-center">
                    <FileText size={32} className="text-muted-foreground/30 mb-4" />
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">Active Accounts</p>
                    <h3 className="text-2xl font-black">{bills.length} Invoices</h3>
                </div>
            </div>

            <div className="flex gap-4 p-3 card-glass rounded-2xl items-center">
                <div className="relative flex-1">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                    <input type="text" placeholder="Filter by patient name or invoice ID..." className="w-full bg-muted/30 border-none rounded-xl py-2 pl-12 text-sm font-medium focus:ring-2 focus:ring-primary/20" />
                </div>
                <button className="p-2 bg-muted rounded-xl border hover:bg-muted-foreground/10 transition-colors"><Filter size={20} /></button>
            </div>

            <div className="card-glass rounded-[2rem] overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-muted/30 text-muted-foreground text-[10px] font-black uppercase tracking-[2px]">
                                <th className="px-10 py-5">Invoice Reference</th>
                                <th className="px-10 py-5">Patient Name</th>
                                <th className="px-10 py-5">Amount (INR)</th>
                                <th className="px-10 py-5">Settlement Status</th>
                                <th className="px-10 py-5">Transaction Date</th>
                                <th className="px-10 py-5 text-right">Protocol</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {bills.map((bill) => (
                                <tr key={bill._id} className="hover:bg-accent/30 transition-colors group">
                                    <td className="px-10 py-7">
                                        <span className="font-mono text-xs font-bold text-muted-foreground bg-muted px-2 py-1 rounded-lg border">INV-{bill._id.slice(-6).toUpperCase()}</span>
                                    </td>
                                    <td className="px-10 py-7">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-muted border flex items-center justify-center text-[10px] font-black text-muted-foreground group-hover:bg-primary group-hover:text-white transition-all">
                                                {bill.patientId?.name.charAt(0)}
                                            </div>
                                            <p className="font-bold text-sm">{bill.patientId?.name}</p>
                                        </div>
                                    </td>
                                    <td className="px-10 py-7 font-black text-lg">₹{bill.amount.toLocaleString()}</td>
                                    <td className="px-10 py-7">
                                        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest w-fit border ${bill.paymentStatus === 'Paid' ? 'bg-success/10 text-success border-success/20' : 'bg-warning/10 text-warning border-warning/20'}`}>
                                            {bill.paymentStatus === 'Paid' ? <CheckCircle2 size={12} /> : <Clock size={12} />}
                                            {bill.paymentStatus}
                                        </div>
                                    </td>
                                    <td className="px-10 py-7 text-muted-foreground text-xs font-bold uppercase">{new Date(bill.createdAt).toLocaleDateString()}</td>
                                    <td className="px-10 py-7 text-right">
                                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button className="p-2 bg-muted hover:bg-primary/10 hover:text-primary rounded-lg border transition-all"><Download size={16} /></button>
                                            <button onClick={() => handleDelete(bill._id)} className="p-2 bg-muted hover:bg-destructive/10 hover:text-destructive rounded-lg border transition-all"><Trash2 size={16} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <AnimatePresence>
                {showModal && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowModal(false)} className="absolute inset-0 bg-background/60 backdrop-blur-sm" />
                        <motion.div 
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                            className="w-full max-w-xl bg-card border rounded-[2.5rem] p-12 z-[110] relative shadow-2xl"
                        >
                            <div className="flex items-center justify-between mb-10">
                                <div className="flex items-center gap-4">
                                    <div className="w-14 h-14 bg-primary/10 text-primary rounded-3xl flex items-center justify-center">
                                        <CreditCard size={32} />
                                    </div>
                                    <div>
                                        <h2 className="text-3xl font-black tracking-tight">Invoice Protocol</h2>
                                        <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-[2px] mt-1">Financial Reconciliation Hub</p>
                                    </div>
                                </div>
                                <button onClick={() => setShowModal(false)} className="w-10 h-10 flex items-center justify-center bg-muted rounded-xl hover:bg-muted-foreground/10 transition-colors"><X size={20} /></button>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-8">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest ml-1">Patient Subject</label>
                                    <select required className="w-full bg-muted/50 border border-input rounded-2xl py-4 px-6 text-sm font-semibold focus:ring-4 focus:ring-primary/10 appearance-none" onChange={(e) => setFormData({ ...formData, patientId: e.target.value })}>
                                        <option value="">Select recipient patient...</option>
                                        {patients.map(p => <option key={p._id} value={p._id}>{p.name}</option>)}
                                    </select>
                                </div>

                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest ml-1">Billing Quantum (INR)</label>
                                    <div className="relative">
                                        <IndianRupee className="absolute left-5 top-1/2 -translate-y-1/2 text-primary" size={20} strokeWidth={2.5} />
                                        <input type="number" required className="w-full bg-muted/50 border border-input rounded-2xl py-4 pl-14 pr-6 text-sm font-black focus:ring-4 focus:ring-primary/10" placeholder="0.00" value={formData.amount} onChange={(e) => setFormData({ ...formData, amount: e.target.value })} />
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest ml-1">Settlement Category</label>
                                    <select className="w-full bg-muted/50 border border-input rounded-2xl py-4 px-6 text-sm font-semibold focus:ring-4 focus:ring-primary/10 appearance-none" onChange={(e) => setFormData({ ...formData, paymentStatus: e.target.value })}>
                                        <option value="Pending">Pending / Active Claim</option>
                                        <option value="Paid">Paid / Settled Invoice</option>
                                        <option value="Unpaid">Unpaid / Delinquent</option>
                                    </select>
                                </div>

                                <button type="submit" className="w-full btn-enterprise bg-primary hover:bg-primary/90 text-white h-16 text-sm font-bold shadow-xl shadow-primary/20">
                                    Authorize Financial Document
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Billing;
