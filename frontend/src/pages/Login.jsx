import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { login as loginApi } from '../services/api';
import { motion, AnimatePresence } from 'framer-motion';
import { LogIn, Mail, Lock, ShieldCheck, ArrowRight, Loader2, CheckCircle2 } from 'lucide-react';

const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const { setUser } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');
        try {
            const { data } = await loginApi(formData);
            localStorage.setItem('user', JSON.stringify(data));
            setUser(data);
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.message || 'Authentication failed. Please verify your credentials.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex bg-background selection:bg-primary/30 font-sans">
            <div className="hidden lg:flex w-1/2 bg-primary relative items-center justify-center overflow-hidden p-20">
                <div className="absolute inset-0 bg-gradient-to-br from-primary to-[#1E3A8A] opacity-90" />
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.05]" />
                
                <motion.div 
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="relative z-10 text-white max-w-lg"
                >
                    <div className="w-20 h-20 bg-white/10 rounded-[2rem] flex items-center justify-center backdrop-blur-xl border border-white/20 mb-12 shadow-2xl">
                        <ShieldCheck size={40} strokeWidth={2.5} />
                    </div>
                    <h1 className="text-6xl font-black tracking-tight leading-[1.1] mb-8">
                        The Operating System for <span className="text-secondary italic">Modern</span> Healthcare.
                    </h1>
                    <p className="text-xl text-blue-100/80 font-medium leading-relaxed mb-12">
                        CarePulse is an enterprise-grade OS designed to streamline clinical workflows, protect patient data, and deliver precision analytics.
                    </p>
                    
                    <div className="grid grid-cols-2 gap-8">
                        <div className="space-y-2">
                            <CheckCircle2 className="text-secondary" size={24} />
                            <h4 className="font-bold">HIPAA Compliant</h4>
                            <p className="text-sm text-blue-100/60">Advanced security protocols and encryption.</p>
                        </div>
                        <div className="space-y-2">
                            <CheckCircle2 className="text-secondary" size={24} />
                            <h4 className="font-bold">Interoperable</h4>
                            <p className="text-sm text-blue-100/60">Seamless integration with medical standards.</p>
                        </div>
                    </div>
                </motion.div>

                {/* Animated Circles */}
                <motion.div 
                    animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
                    transition={{ duration: 8, repeat: Infinity }}
                    className="absolute -top-20 -right-20 w-[500px] h-[500px] bg-blue-400/20 rounded-full blur-[100px]"
                />
            </div>

            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-20 relative overflow-hidden">
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-full max-w-md"
                >
                    <div className="text-center mb-12">
                        <div className="lg:hidden w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-white mx-auto mb-6 shadow-xl shadow-primary/20">
                            <ShieldCheck size={32} />
                        </div>
                        <h2 className="text-4xl font-black tracking-tight mb-3">System Login</h2>
                        <p className="text-muted-foreground font-medium">Enter your credentials to access the OS.</p>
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

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-xs font-black text-muted-foreground uppercase tracking-widest ml-1">Email Address</label>
                            <div className="relative group">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" size={18} />
                                <input
                                    type="email"
                                    required
                                    className="w-full bg-muted/50 border border-input rounded-2xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all font-medium"
                                    placeholder="Enter your work email"
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between items-center px-1">
                                <label className="text-xs font-black text-muted-foreground uppercase tracking-widest">Security Password</label>
                                <button type="button" className="text-xs font-bold text-primary hover:underline">Forgot Access Key?</button>
                            </div>
                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" size={18} />
                                <input
                                    type="password"
                                    required
                                    className="w-full bg-muted/50 border border-input rounded-2xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all font-medium"
                                    placeholder="••••••••"
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="flex items-center gap-2 px-1">
                            <input type="checkbox" id="remember" className="w-4 h-4 rounded border-input accent-primary" />
                            <label htmlFor="remember" className="text-sm font-semibold text-muted-foreground cursor-pointer">Remember this workstation</label>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full btn-enterprise bg-primary hover:bg-primary/90 text-white h-14 text-base tracking-tight group"
                        >
                            {isLoading ? (
                                <Loader2 className="animate-spin" size={20} />
                            ) : (
                                <span className="flex items-center gap-2">
                                    Authenticate Session
                                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                </span>
                            )}
                        </button>
                    </form>

                    <p className="text-center mt-12 text-muted-foreground font-bold text-sm uppercase tracking-widest">
                        New Personnel? <Link to="/signup" className="text-primary hover:underline underline-offset-8 decoration-2">Request Account</Link>
                    </p>
                </motion.div>

                <div className="absolute bottom-8 left-0 right-0 text-center">
                    <p className="text-[10px] text-muted-foreground font-black uppercase tracking-[4px]">Powered by CarePulse Healthcare Engine</p>
                </div>
            </div>
        </div>
    );
};

export default Login;
