import { useEffect, useState } from 'react';
import { fetchLabReports, createLabReport, updateLabReport, deleteLabReport, fetchPatients } from '../services/api';
import { FlaskConical, Search, Download, FileText, CheckCircle2, Clock, Plus, X, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const LabReports = () => {
    const [reports, setReports] = useState([]);
    const [patients, setPatients] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({ patientId: '', testName: '', status: 'Pending', result: '' });
    const [editingId, setEditingId] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const [repRes, patRes] = await Promise.all([fetchLabReports(), fetchPatients()]);
            setReports(repRes.data);
            setPatients(patRes.data);
        } catch (err) {
            setError('Failed to synchronize laboratory records.');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            if (editingId) {
                await updateLabReport(editingId, formData);
            } else {
                await createLabReport(formData);
            }
            setShowModal(false);
            setEditingId(null);
            setFormData({ patientId: '', testName: '', status: 'Pending', result: '' });
            loadData();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to authorize diagnostic record.');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Void this diagnostic report?')) {
            await deleteLabReport(id);
            loadData();
        }
    };

    return (
        <div className="space-y-8 pb-10">
            <header className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-black tracking-tight">Diagnostic Reports</h1>
                    <p className="text-muted-foreground font-medium mt-1 uppercase tracking-[1px] text-[10px]">Laboratory Information Management System (LIMS)</p>
                </div>
                <button 
                    onClick={() => { setEditingId(null); setFormData({ patientId: '', testName: '', status: 'Pending', result: '' }); setShowModal(true); }}
                    className="bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-xl flex items-center gap-2 font-bold transition-all shadow-lg shadow-primary/20"
                >
                    <FlaskConical size={18} /> Request Diagnostic
                </button>
            </header>

            <div className="grid grid-cols-1 gap-4">
                <AnimatePresence>
                    {reports.map((report, i) => (
                        <motion.div
                            key={report._id}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="card-glass p-6 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 group"
                        >
                            <div className="flex items-center gap-5 flex-1">
                                <div className="w-14 h-14 bg-muted/50 rounded-2xl flex items-center justify-center text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary transition-all">
                                    <FileText size={24} />
                                </div>
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <h3 className="font-bold text-lg">{report.testName}</h3>
                                        <span className="text-[10px] font-black bg-muted px-2 py-0.5 rounded border text-muted-foreground">LAB-{report._id.slice(-4).toUpperCase()}</span>
                                    </div>
                                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2">
                                        Subject: <span className="text-foreground">{report.patientId?.name}</span>
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-8 w-full md:w-auto border-t md:border-t-0 pt-4 md:pt-0">
                                <div className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 border ${report.status === 'Verified' ? 'bg-success/10 text-success border-success/20' : 'bg-warning/10 text-warning border-warning/20'}`}>
                                    {report.status === 'Verified' ? <CheckCircle2 size={14} /> : <Clock size={14} />}
                                    {report.status}
                                </div>
                                <div className="flex gap-2">
                                    <button onClick={() => { setEditingId(report._id); setFormData({...report, patientId: report.patientId?._id}); setShowModal(true); }} className="p-2.5 bg-muted hover:bg-primary/10 hover:text-primary rounded-xl border transition-all">
                                        <Download size={20} />
                                    </button>
                                    <button onClick={() => handleDelete(report._id)} className="p-2.5 bg-muted hover:bg-destructive/10 hover:text-destructive rounded-xl border transition-all">
                                        <Trash2 size={20} />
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
                            className="w-full max-w-xl bg-card border rounded-[2.5rem] p-10 z-[110] relative shadow-2xl"
                        >
                            <div className="flex items-center justify-between mb-10">
                                <h2 className="text-2xl font-black tracking-tight">{editingId ? 'Modify Report' : 'New Lab Request'}</h2>
                                <button onClick={() => setShowModal(false)} className="w-10 h-10 flex items-center justify-center bg-muted rounded-xl hover:bg-muted-foreground/10 transition-colors"><X size={20} /></button>
                            </div>

                            {error && (
                                <div className="bg-destructive/10 text-destructive p-4 rounded-2xl mb-8 text-xs font-bold border border-destructive/20 flex items-start gap-3">
                                    <div className="mt-0.5"><Clock size={14} /></div>
                                    {error}
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest ml-1">Patient Identifier</label>
                                    <select required className="w-full bg-muted/50 border border-input rounded-2xl py-3 px-5 text-sm font-semibold appearance-none" value={formData.patientId} onChange={(e) => setFormData({ ...formData, patientId: e.target.value })}>
                                        <option value="">Select patient record...</option>
                                        {patients.map(p => <option key={p._id} value={p._id}>{p.name}</option>)}
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest ml-1">Test Designation</label>
                                    <input type="text" required className="w-full bg-muted/50 border border-input rounded-2xl py-3 px-5 text-sm font-semibold" value={formData.testName} onChange={(e) => setFormData({ ...formData, testName: e.target.value })} />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest ml-1">Current Status</label>
                                    <select className="w-full bg-muted/50 border border-input rounded-2xl py-3 px-5 text-sm font-semibold appearance-none" value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })}>
                                        <option value="Pending">Pending</option>
                                        <option value="In Progress">In Progress</option>
                                        <option value="Verified">Verified</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest ml-1">Diagnostic Results / Findings</label>
                                    <textarea className="w-full bg-muted/50 border border-input rounded-2xl py-3 px-5 text-sm font-semibold min-h-[100px]" value={formData.result} onChange={(e) => setFormData({ ...formData, result: e.target.value })} />
                                </div>
                                <button type="submit" className="w-full btn-enterprise bg-primary hover:bg-primary/90 text-white h-14 text-sm font-bold mt-4 shadow-xl shadow-primary/20">
                                    {editingId ? 'Authorize Result Update' : 'Generate Diagnostic Protocol'}
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default LabReports;
