import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { signup as signupApi } from '../services/api';
import { motion, AnimatePresence } from 'framer-motion';
import { UserPlus, Mail, Lock, User, ShieldCheck, ArrowRight, Loader2, HeartPulse, CheckCircle2 } from 'lucide-react';

const Signup = () => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'Patient' });
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const { setUser } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');
        try {
            const { data } = await signupApi(formData);
            localStorage.setItem('user', JSON.stringify(data));
            setUser(data);
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed.');
            setStep(1);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex bg-background font-sans">
            <div className="hidden lg:flex w-1/3 bg-secondary relative items-center justify-center p-20 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-secondary to-[#0D9488] opacity-90" />
                
                <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative z-10 text-white"
                >
                    <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-xl border border-white/20 mb-8">
                        <HeartPulse size={32} strokeWidth={2.5} />
                    </div>
                    <h2 className="text-4xl font-black tracking-tight mb-6">Patient-First <br />Design.</h2>
                    <p className="text-teal-50/80 font-medium leading-relaxed mb-10">
                        Join 2,500+ healthcare institutions delivering precision medicine with CarePulse.
                    </p>
                    
                    <div className="space-y-6">
                        {[
                          'End-to-end Encryption',
                          'Real-time Analytics',
                          'Role-based Governance'
                        ].map(t => (
                          <div key={t} className="flex items-center gap-3 text-sm font-bold">
                            <div className="w-5 h-5 bg-teal-400/20 rounded-full flex items-center justify-center text-teal-400"><CheckCircle2 size={14} /></div>
                            {t}
                          </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            <div className="w-full lg:w-2/3 flex items-center justify-center p-8 sm:p-24 relative">
                <div className="w-full max-w-xl">
                    <div className="mb-12">
                        <div className="flex items-center gap-4 mb-4">
                            {[1, 2].map((i) => (
                                <div key={i} className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${step >= i ? 'bg-secondary' : 'bg-muted'}`} />
                            ))}
                        </div>
                        <h2 className="text-4xl font-black tracking-tight">Onboarding Wizard</h2>
                        <p className="text-muted-foreground font-medium mt-2">Initialize your credentials in the healthcare ecosystem.</p>
                    </div>

                    <AnimatePresence>
                        {error && (
                            <motion.div 
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="bg-destructive/10 text-destructive p-4 rounded-2xl mb-8 text-sm font-bold border border-destructive/20 flex items-start gap-3"
                            >
                                <div className="mt-0.5"><ShieldCheck size={18} /></div>
                                {error}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <AnimatePresence mode="wait">
                        <form onSubmit={handleSubmit}>
                            {step === 1 ? (
                                <motion.div 
                                    key="step1"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="space-y-8"
                                >
                                    <div className="grid grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-xs font-black text-muted-foreground uppercase tracking-widest ml-1">Full Legal Name</label>
                                            <div className="relative group">
                                                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-secondary" size={18} />
                                                <input
                                                    type="text"
                                                    required
                                                    className="w-full bg-muted/50 border border-input rounded-2xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:ring-4 focus:ring-secondary/10 focus:border-secondary transition-all font-medium"
                                                    placeholder="John Doe"
                                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-black text-muted-foreground uppercase tracking-widest ml-1">Professional Role</label>
                                            <div className="relative group">
                                                <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-secondary" size={18} />
                                                <select
                                                    className="w-full bg-muted/50 border border-input rounded-2xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:ring-4 focus:ring-secondary/10 focus:border-secondary transition-all font-medium appearance-none"
                                                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                                >
                                                    <option value="Patient">Patient</option>
                                                    <option value="Doctor">Doctor</option>
                                                    <option value="Admin">Administrator</option>
                                                    <option value="Nurse">Nurse</option>
                                                    <option value="Receptionist">Receptionist</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-muted-foreground uppercase tracking-widest ml-1">System Identifier (Email)</label>
                                        <div className="relative group">
                                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-secondary" size={18} />
                                            <input
                                                type="email"
                                                required
                                                className="w-full bg-muted/50 border border-input rounded-2xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:ring-4 focus:ring-secondary/10 focus:border-secondary transition-all font-medium"
                                                placeholder="j.doe@medical.com"
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    <button 
                                        type="button" 
                                        onClick={() => setStep(2)}
                                        className="w-full btn-enterprise bg-secondary hover:bg-secondary/90 text-white h-14 font-bold flex items-center justify-center gap-2 group"
                                    >
                                        Next Configuration <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                    </button>
                                </motion.div>
                            ) : (
                                <motion.div 
                                    key="step2"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="space-y-8"
                                >
                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-muted-foreground uppercase tracking-widest ml-1">Security Key (Password)</label>
                                        <div className="relative group">
                                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-secondary" size={18} />
                                            <input
                                                type="password"
                                                required
                                                className="w-full bg-muted/50 border border-input rounded-2xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:ring-4 focus:ring-secondary/10 focus:border-secondary transition-all font-medium"
                                                placeholder="Minimum 8 characters"
                                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    <div className="p-6 bg-muted/30 rounded-[2rem] border border-dashed">
                                        <div className="flex items-center gap-3 mb-3">
                                            <div className="w-8 h-8 bg-secondary/10 text-secondary rounded-full flex items-center justify-center"><ShieldCheck size={16} /></div>
                                            <h4 className="text-sm font-black uppercase tracking-widest">Governance Consent</h4>
                                        </div>
                                        <div className="flex items-start gap-3">
                                          <input type="checkbox" required className="mt-1.5 w-4 h-4 rounded accent-secondary" id="terms" />
                                          <label htmlFor="terms" className="text-xs font-semibold text-muted-foreground leading-relaxed">
                                              I acknowledge that I am authorized to use this healthcare operating system and agree to comply with HIPAA regulations and internal clinical governance protocols.
                                          </label>
                                        </div>
                                    </div>

                                    <div className="flex gap-4">
                                        <button 
                                            type="button" 
                                            onClick={() => setStep(1)}
                                            className="w-1/3 btn-enterprise border border-input bg-background hover:bg-muted text-foreground h-14 font-bold"
                                        >
                                            Back
                                        </button>
                                        <button 
                                            type="submit" 
                                            disabled={isLoading}
                                            className="w-2/3 btn-enterprise bg-secondary hover:bg-secondary/90 text-white h-14 font-bold flex items-center justify-center gap-2 group"
                                        >
                                            {isLoading ? <Loader2 className="animate-spin" /> : <>Initialize OS <UserPlus size={20} className="group-hover:scale-110 transition-transform" /></>}
                                        </button>
                                    </div>
                                </motion.div>
                            )}
                        </form>
                    </AnimatePresence>

                    <p className="text-center mt-12 text-muted-foreground font-bold text-sm uppercase tracking-widest">
                        Already Credentialed? <Link to="/login" className="text-secondary hover:underline underline-offset-8 decoration-2">Resume Session</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Signup;
